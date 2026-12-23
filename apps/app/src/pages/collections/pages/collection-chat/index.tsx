import { useParams } from "@tanstack/react-router";

import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";
import { PageShell } from "@/components/shared/page-shell";
import { Button, LinkButton } from "@/components/ui/button";

import { CHAT_SUGGESTIONS } from "@/config/constants";
import { routes } from "@/config/routes";
import { useCitationStore } from "@/stores/citation-store";

import { AssistantMessage } from "./components/assistant-message";
import { ChatEmpty } from "./components/chat-empty";
import { CitationPanel } from "./components/citation-panel";
import { Composer } from "./components/composer";
import { ConversationsDialog } from "./components/conversations-dialog";
import { ThreadLine } from "./components/thread-line";
import { UserMessage } from "./components/user-message";
import { useCollectionChat } from "./use-collection-chat";

const CollectionChat = () => {
  const { id, conversationId } = useParams({ strict: false }) as { id: string; conversationId?: string };
  const chat = useCollectionChat(id, conversationId);
  const name = chat.collection?.name ?? "this collection";
  const list = chat.conversationsQuery;
  const closePanel = () => useCitationStore.getState().closePanel();
  const openPanel = () => useCitationStore.getState().openPanel();
  const asked = new Set(chat.messages.filter((message) => message.role === "user").map((message) => message.content));
  const suggestions = CHAT_SUGGESTIONS.filter((question) => !asked.has(question)).slice(0, 2);
  const threadKey = `${chat.selected ? `${chat.selected.messageId}:${chat.selected.marker}` : "none"}:${chat.paneState}`;

  return (
    <PageShell isLoading={false} fill>
      <div ref={chat.rootRef} className="chat" data-pane={chat.paneState}>
        <section className="conv" aria-label="Conversation">
          <div className="bar1">
            <h1>{name}</h1>
            <Button variant="ghost" shape="square" aria-label="Earlier chats" icon={<Icon.Clock size={20} />} onClick={() => chat.setListOpen(true)} />
            <Button variant="ghost" shape="square" className="src-toggle" aria-label="Show source" icon={<Icon.PanelRight size={20} />} onClick={openPanel} />
            <LinkButton variant="secondary" href={routes.chat(id)} icon={<Icon.Plus size={20} />}>
              New chat
            </LinkButton>
          </div>

          <div ref={chat.scroll.ref} onScroll={chat.scroll.handleScroll} className="log" data-lenis-prevent aria-live="polite">
            {chat.isThreadLoading && <p className="t-sub">Loading the conversation…</p>}

            {chat.isNotFound && (
              <EmptyList title="Conversation not found" description="It may have been deleted." icon={<Icon.MessageSquare size={20} />}>
                <LinkButton variant="primary" href={routes.chat(id)}>
                  Start a new chat
                </LinkButton>
              </EmptyList>
            )}

            {chat.isEmpty && !chat.isThreadLoading && !chat.isNotFound && <ChatEmpty collectionId={id} collectionName={name} readyDocuments={chat.isDocumentsLoading ? 1 : chat.readyDocuments} />}

            {(chat.messages.length > 0 || chat.showPending) && (
              <div className="thread">
                {chat.messages.map((message) =>
                  message.role === "user" ? (
                    <UserMessage key={message.id} text={message.content} />
                  ) : (
                    <AssistantMessage
                      key={message.id}
                      message={message}
                      conversationId={conversationId ?? message.conversationId}
                      activeMarker={chat.selected?.messageId === message.id ? chat.selected.marker : null}
                      stoppedTokens={chat.stopped[message.id]}
                      onCite={chat.handleCite}
                    />
                  ),
                )}
                {chat.showPending && chat.streaming && (
                  <>
                    <UserMessage text={chat.streaming.question} />
                    <AssistantMessage
                      message={{
                        id: chat.streaming.assistantMessageId ?? "pending",
                        conversationId: chat.streaming.conversationId,
                        role: "assistant",
                        content: chat.streaming.text,
                        citations: [],
                        status: "streaming",
                        latencyMs: null,
                        usage: null,
                        feedback: null,
                        createdAt: "",
                      }}
                      conversationId={chat.streaming.conversationId}
                      activeMarker={null}
                      live={{ phase: chat.streaming.phase }}
                      onCite={chat.handleCite}
                    />
                  </>
                )}
              </div>
            )}
          </div>

          <Composer
            streaming={!!chat.streaming}
            disabled={chat.hasNoReadyDocuments || chat.isThreadLoading || chat.isNotFound}
            placeholder={chat.hasNoReadyDocuments ? "Upload a document to start chatting" : `Ask anything about ${name}…`}
            suggestions={suggestions}
            onSend={chat.handleSend}
            onStop={chat.stop}
          />
        </section>

        <CitationPanel
          collectionId={id}
          citation={chat.selectedCitation}
          citations={chat.selectedMessage?.citations ?? []}
          isOpen={chat.isPaneOpen}
          onSelect={(marker) => chat.selected && chat.handleCite(chat.selected.messageId, marker)}
          onClose={closePanel}
        />
        <ThreadLine rootRef={chat.rootRef} watch={threadKey} />
      </div>

      {chat.isListOpen && (
        <ConversationsDialog
          collectionId={id}
          conversations={chat.conversations}
          isLoading={list.isPending}
          hasMore={list.hasNextPage}
          isLoadingMore={list.isFetchingNextPage}
          onLoadMore={() => void list.fetchNextPage()}
          activeId={conversationId}
          onClosed={() => chat.setListOpen(false)}
        />
      )}
    </PageShell>
  );
};

export default CollectionChat;
