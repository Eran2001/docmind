import { useCallback } from "react";
import { useInfiniteQuery, useMutation, useQuery, useQueryClient, type InfiniteData, type QueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import type { FeedbackInput } from "@/schemas";
import type { ConversationDetail, Message, User } from "@/types";

import { Notification } from "@/components/ui/custom-toast";

import { routes } from "@/config/routes";
import { queryKeys } from "@/config/query-keys";
import { ApiError, getErrorMessage } from "@/lib/api/errors";
import { streamChat } from "@/lib/sse";
import { chatService, type ConversationPage } from "@/services/chat-service";
import { useChatStore } from "@/stores/chat-store";
import { useDemoStore } from "@/stores/demo-store";

const DEMO_QUESTIONS_USED_MESSAGE = "You've used your demo questions. Create a free account to keep chatting.";

/** The collection's conversations, one page at a time ("Load more" asks for the next page). */
export const useConversations = (collectionId: string) => {
  return useInfiniteQuery({
    queryKey: queryKeys.conversations.list(collectionId),
    queryFn: ({ pageParam }) => chatService.listConversations(collectionId, pageParam),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  });
};

export const useConversation = (id: string | undefined) => {
  return useQuery({
    queryKey: queryKeys.conversations.detail(id ?? ""),
    queryFn: () => chatService.getConversation(id as string),
    enabled: !!id,
  });
};

export const useSendFeedback = (conversationId: string) => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ messageId, ...input }: FeedbackInput & { messageId: string }) => chatService.sendFeedback(messageId, input),
    onSuccess: (feedback, { messageId }) => {
      qc.setQueryData<ConversationDetail>(queryKeys.conversations.detail(conversationId), (old) =>
        old
          ? {
              ...old,
              messages: old.messages.map((m) => (m.id === messageId ? { ...m, feedback } : m)),
            }
          : old,
      );
    },
  });
};

const approxTokens = (text: string) => Math.max(0, Math.round(text.length / 4));

// Appends the finished exchange to the cached conversation so the thread doesn't flicker
// between the stream ending and the refetch landing.
const appendExchange = (
  qc: QueryClient,
  conversationId: string,
  question: string,
  ids: { userMessageId: string | null; assistantMessageId: string | null },
  assistant: Partial<Message> & { content: string },
): Message => {
  const createdAt = new Date().toISOString();
  const base = {
    conversationId,
    citations: [],
    status: "complete" as const,
    latencyMs: null,
    usage: null,
    feedback: null,
    createdAt,
  };
  const userMsg: Message = {
    ...base,
    id: ids.userMessageId ?? `local-u-${Date.now()}`,
    role: "user",
    content: question,
  };
  const assistantMsg: Message = {
    ...base,
    id: ids.assistantMessageId ?? `local-a-${Date.now()}`,
    role: "assistant",
    ...assistant,
  };
  qc.setQueryData<ConversationDetail>(queryKeys.conversations.detail(conversationId), (old) =>
    old ? { ...old, messages: [...old.messages, userMsg, assistantMsg] } : old,
  );
  return assistantMsg;
};

// Runs the SSE stream; state lives in chat.store so it survives the view remounting.
export const useSendMessage = (collectionId: string) => {
  const qc = useQueryClient();
  const navigate = useNavigate();

  return useCallback(
    async (content: string, conversationId?: string) => {
      const chat = useChatStore.getState();
      const question = content.trim();
      if (!question || chat.streaming) return;
      // A demo visitor with no questions left: say so right away instead of calling the API.
      if (qc.getQueryData<User>(queryKeys.auth.me)?.demo?.questionsLeft === 0) {
        useDemoStore.getState().showLimit(DEMO_QUESTIONS_USED_MESSAGE);
        return;
      }

      const controller = new AbortController();
      chat.start({
        conversationId: conversationId ?? "",
        question,
        controller,
      });
      let convId = conversationId;
      let finished = false;

      try {
        if (!convId) {
          const conv = await chatService.createConversation(collectionId);
          convId = conv.id;
          // The new chat goes to the top of the first page.
          qc.setQueryData<InfiniteData<ConversationPage, string | undefined>>(queryKeys.conversations.list(collectionId), (old) =>
            old
              ? {
                  ...old,
                  pages: old.pages.map((page, index) => (index === 0 ? { ...page, items: [conv, ...page.items] } : page)),
                }
              : old,
          );
          qc.setQueryData<ConversationDetail>(queryKeys.conversations.detail(conv.id), { ...conv, messages: [] });
          useChatStore.setState((s) => (s.streaming ? { streaming: { ...s.streaming, conversationId: conv.id } } : s));
          void navigate({ to: routes.chat(collectionId, conv.id), replace: true });
        }
        const activeId = convId;

        await streamChat({
          conversationId: activeId,
          content: question,
          signal: controller.signal,
          onEvent: (e) => {
            const s = useChatStore.getState();
            switch (e.event) {
              case "meta":
                s.setMeta(e.data.userMessageId, e.data.assistantMessageId);
                break;
              case "status":
                s.setPhase(e.data.stage);
                break;
              case "token":
                s.appendToken(e.data.text);
                break;
              case "done": {
                finished = true;
                const streaming = s.streaming;
                appendExchange(
                  qc,
                  activeId,
                  question,
                  streaming ?? {
                    userMessageId: null,
                    assistantMessageId: null,
                  },
                  {
                    content: streaming?.text ?? "",
                    citations: e.data.citations,
                    usage: e.data.usage,
                    latencyMs: e.data.latencyMs,
                    retrieval: e.data.retrieval ?? null,
                  },
                );
                s.clear();
                break;
              }
              case "error":
                finished = true;
                s.clear();
                Notification.error(e.data.message);
                break;
            }
          },
        });
      } catch (err) {
        // A demo limit already opened its own dialog; everything else is a toast.
        if (!controller.signal.aborted && !(err instanceof ApiError && err.code === "DemoLimitReached")) {
          finished = true;
          Notification.error(getErrorMessage(err as Error));
        } else if (!controller.signal.aborted) {
          finished = true;
        }
      }

      const streaming = useChatStore.getState().streaming;
      if (!finished && streaming && convId && streaming.assistantMessageId) {
        const msg = appendExchange(qc, convId, question, streaming, {
          content: streaming.text,
        });
        useChatStore.getState().markStopped(msg.id, approxTokens(streaming.text));
      }
      useChatStore.getState().clear();

      if (convId) {
        void qc.invalidateQueries({
          queryKey: queryKeys.conversations.detail(convId),
        });
        void qc.invalidateQueries({
          queryKey: queryKeys.conversations.list(collectionId),
        });
      }
      void qc.invalidateQueries({ queryKey: queryKeys.usage.all });
      void qc.invalidateQueries({ queryKey: queryKeys.auth.me }); // demo visitors: questions left
    },
    [collectionId, qc, navigate],
  );
};
