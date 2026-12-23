import { useEffect, useRef, useState } from "react";

import type { Message } from "@/types";

import { useAutoScroll } from "@/hooks/use-auto-scroll";
import { useConversation, useConversations, useSendMessage } from "@/queries/chat-queries";
import { useCollection } from "@/queries/collections-queries";
import { useDocuments } from "@/queries/documents-queries";
import { useChatStore } from "@/stores/chat-store";
import { useCitationStore } from "@/stores/citation-store";

const NO_MESSAGES: Message[] = [];

export const useCollectionChat = (collectionId: string, conversationId?: string) => {
  const rootRef = useRef<HTMLDivElement>(null);

  const collection = useCollection(collectionId);
  const documents = useDocuments(collectionId);
  const conversations = useConversations(collectionId);
  const conversation = useConversation(conversationId);
  const send = useSendMessage(collectionId);

  const streaming = useChatStore((state) => state.streaming);
  const stopped = useChatStore((state) => state.stopped);
  const stop = useChatStore((state) => state.stop);
  const selected = useCitationStore((state) => state.selected);
  const panelPreference = useCitationStore((state) => state.panelOpen);
  const [isListOpen, setListOpen] = useState(false);

  // Beside the thread the source is always there; on a narrow screen it slides over it once a citation is opened.
  const isPaneOpen = panelPreference === true;
  const messages = conversation.data?.messages ?? NO_MESSAGES;
  const showPending = !!streaming && (!conversationId || streaming.conversationId === conversationId || streaming.conversationId === "");

  const scroll = useAutoScroll<HTMLDivElement>([messages.length, showPending ? streaming?.text : null, showPending ? streaming?.phase : null]);

  useEffect(() => {
    scroll.scrollToBottom(true);
    const timer = window.setTimeout(() => scroll.scrollToBottom(true), 80);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [conversationId, conversation.data?.id]);

  // Keeps the source panel pointing at a message from the open conversation.
  useEffect(() => {
    const { selected: current } = useCitationStore.getState();
    if (!conversationId) {
      if (current) useCitationStore.getState().reset();
      return;
    }
    if (!conversation.data || (current && messages.some((message) => message.id === current.messageId))) return;
    const first = messages.find((message) => message.role === "assistant" && message.citations.length > 0);
    useCitationStore.setState({ selected: first?.citations[0] ? { messageId: first.id, marker: first.citations[0].marker } : null });
  }, [conversationId, conversation.data, messages]);

  const handleCite = (messageId: string, marker: number) => {
    setListOpen(false);
    useCitationStore.getState().select(messageId, marker);
  };

  const handleSend = (text: string) => {
    scroll.scrollToBottom(true);
    void send(text, conversationId);
  };

  const selectedMessage = selected ? messages.find((message) => message.id === selected.messageId) : undefined;
  const readyDocuments = documents.data?.filter((document) => document.status === "ready").length ?? 0;

  return {
    rootRef,
    isPaneOpen,
    paneState: panelPreference === null ? "auto" : panelPreference ? "open" : "closed",
    isListOpen,
    setListOpen,
    collection: collection.data,
    conversations: conversations.data?.pages.flatMap((page) => page.items),
    conversationsQuery: conversations,
    conversation: conversation.data,
    messages,
    streaming,
    showPending,
    stopped,
    stop,
    selected,
    selectedMessage,
    selectedCitation: selectedMessage?.citations.find((citation) => citation.marker === selected?.marker) ?? null,
    readyDocuments,
    hasNoReadyDocuments: documents.isSuccess && readyDocuments === 0,
    isDocumentsLoading: documents.isPending,
    isThreadLoading: !!conversationId && conversation.isPending,
    isNotFound: !!conversationId && conversation.isError,
    isEmpty: !showPending && (conversationId ? conversation.isSuccess && messages.length === 0 : true),
    scroll,
    handleCite,
    handleSend,
  };
};
