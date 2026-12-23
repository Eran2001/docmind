import { Link } from "@tanstack/react-router";
import { Button, LinkButton } from "@/components/ui/button";

import type { Conversation } from "@/types";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";
import { conversationGroup, formatShortAgo, type ConversationGroup } from "@/utils/format-date";

const ORDER: ConversationGroup[] = ["Today", "Previous 7 days", "Older"];

interface ConversationListProps {
  collectionId: string;
  conversations: Conversation[] | undefined;
  isLoading: boolean;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  onLoadMore?: () => void;
  activeId?: string;
}

export const ConversationList = ({ collectionId, conversations, isLoading, hasMore, isLoadingMore, onLoadMore, activeId }: ConversationListProps) => {
  const groups = ORDER.map((label) => ({
    label,
    items: (conversations ?? []).filter((conversation) => conversationGroup(conversation.updatedAt) === label),
  })).filter((group) => group.items.length > 0);

  return (
    <div className="conversation-list">
      <div className="p-3">
        <LinkButton variant="secondary" href={routes.chat(collectionId)} icon={<Icon.SquarePen size={16} />} className="w-full justify-center">
          New chat
        </LinkButton>
      </div>
      <div className="conversation-scroll" data-lenis-prevent>
        {isLoading && <p className="t-note px-3 py-2">Loading conversations…</p>}
        {!isLoading && groups.length === 0 && <p className="t-note px-3 py-2">No conversations yet.</p>}
        {groups.map((group) => (
          <div key={group.label}>
            <div className="t-small px-3 pt-3 pb-1.5">{group.label}</div>
            <div className="conversation-group">
              {group.items.map((conversation) => (
                <Link
                  key={conversation.id}
                  to={routes.chat(collectionId, conversation.id)}
                  aria-current={conversation.id === activeId ? "page" : undefined}
                  className="conversation-link"
                >
                  <span className="min-w-0 flex-1 truncate">{conversation.title}</span>
                  <span className="t-small">{formatShortAgo(conversation.updatedAt)}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
        {hasMore && (
          <div className="px-3 pt-3">
            <Button variant="secondary" size="sm" className="w-full justify-center" loading={isLoadingMore} onClick={onLoadMore}>
              Load more
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
