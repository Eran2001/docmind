import { useParams } from "@tanstack/react-router";
import { Button, LinkButton } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";
import { PageShell } from "@/components/shared/page-shell";

import { routes } from "@/config/routes";
import { useCitationStore } from "@/stores/citation-store";

import { AssistantMessage } from "./components/assistant-message";
import { ChatEmpty } from "./components/chat-empty";
import { CitationPanel } from "./components/citation-panel";
import { Composer } from "./components/composer";
import { ConversationList } from "./components/conversation-list";
import { ConversationsDialog } from "./components/conversations-dialog";
import { SourceDialog } from "./components/source-dialog";
import { UserMessage } from "./components/user-message";
import { useCollectionChat } from "./use-collection-chat";

const WIDE_ENOUGH_FOR_LABELS = 520;

const CollectionChat = () => {
  const { id, conversationId } = useParams({ strict: false }) as { id: string; conversationId?: string };
  const chat = useCollectionChat(id, conversationId);
  const name = chat.collection?.name ?? "this collection";
  const title = conversationId ? (chat.conversation?.title ?? "Chat") : "New chat";
  const list = chat.conversationsQuery;
  const closePanel = () => useCitationStore.getState().closePanel();

  const conversationList = (
    <ConversationList
      collectionId={id}
      conversations={chat.conversations}
      isLoading={list.isPending}
      hasMore={list.hasNextPage}
      isLoadingMore={list.isFetchingNextPage}
      onLoadMore={() => void list.fetchNextPage()}
      activeId={conversationId}
    />
  );

  const sourcePanel = (
    <CitationPanel
      collectionId={id}
      citation={chat.selectedCitation}
      citations={chat.selectedMessage?.citations ?? []}
      onSelect={(marker) => chat.selected && chat.handleCite(chat.selected.messageId, marker)}
      onClose={closePanel}
    />
  );

  return (
    <PageShell
      crumbs={[{ label: "Collections", to: routes.collections }, { label: chat.collection?.name ?? "…", to: routes.collection(id) }, { label: title }]}
      isLoading={false}
      fill
    >
      <div ref={chat.rootRef} className="chat">
        {chat.isListInline && (
          <aside aria-label="Conversations" className="chat-left">
            {conversationList}
          </aside>
        )}

        <section className="chat-thread">
          <div className="chat-bar">
            <h1 className="t-card truncate">{title}</h1>
            <div className="row flex-none">
              {!chat.isListInline && (
                <Button variant="ghost" shape="square" aria-label="Conversations" icon={<Icon.Clock size={16} />} onClick={() => chat.setListOpen(true)} />
              )}
              <Button
                variant="secondary"
                size="sm"
                aria-pressed={chat.isPanelOpen}
                icon={<Icon.PanelRight size={16} />}
                onClick={() => useCitationStore.getState().togglePanel(chat.isPanelOpen)}
              >
                {chat.width >= WIDE_ENOUGH_FOR_LABELS && "Sources"}
              </Button>
            </div>
          </div>

          <div ref={chat.scroll.ref} onScroll={chat.scroll.handleScroll} className="chat-scroll" data-lenis-prevent>
            {chat.isThreadLoading && <p className="t-sub py-12 text-center">Loading the conversation…</p>}

            {chat.isNotFound && (
              <div className="chat-empty">
                <span className="state-icon">
                  <Icon.MessageSquare size={20} />
                </span>
                <h2 className="t-page">Conversation not found</h2>
                <p className="state-text">It may have been deleted.</p>
                <LinkButton variant="primary" href={routes.chat(id)}>
                  Start a new chat
                </LinkButton>
              </div>
            )}

            {chat.isEmpty && !chat.isThreadLoading && !chat.isNotFound && (
              <ChatEmpty collectionId={id} collectionName={name} readyDocuments={chat.isDocumentsLoading ? 1 : chat.readyDocuments} onAsk={chat.handleSend} />
            )}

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
            placeholder={
              chat.hasNoReadyDocuments
                ? "Upload a document to start chatting"
                : chat.width >= WIDE_ENOUGH_FOR_LABELS
                  ? `Ask anything about ${name}…`
                  : "Ask about this collection…"
            }
            onSend={chat.handleSend}
            onStop={chat.stop}
          />
        </section>

        {chat.isPanelInline && chat.isPanelOpen && (
          <aside aria-label="Source" className="chat-right">
            {sourcePanel}
          </aside>
        )}
      </div>

      {!chat.isListInline && chat.isListOpen && (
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

      {!chat.isPanelInline && chat.isPanelOpen && (
        <SourceDialog
          collectionId={id}
          citation={chat.selectedCitation}
          citations={chat.selectedMessage?.citations ?? []}
          onSelect={(marker) => chat.selected && chat.handleCite(chat.selected.messageId, marker)}
          onClosed={closePanel}
        />
      )}
    </PageShell>
  );
};

export default CollectionChat;
