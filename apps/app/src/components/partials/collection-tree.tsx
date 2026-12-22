import { Link } from "@tanstack/react-router";

import type { Collection } from "@/types";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";
import { useConversations } from "@/queries/chat-queries";
import { formatShortAgo } from "@/utils/format-date";

/** How many chats hang under the open collection. The Chats tab lists them all. */
const BRANCH_LIMIT = 4;

/** The open collection's latest chats, hung under it with a line down the side. */
const ChatBranch = ({ collectionId }: { collectionId: string }) => {
  const { data } = useConversations(collectionId);
  const chats = (data?.pages[0]?.items ?? []).slice(0, BRANCH_LIMIT);
  if (chats.length === 0) return null;

  return (
    <ul className="tree-branch">
      {chats.map((chat) => (
        <li key={chat.id}>
          <Link to={routes.chat(collectionId, chat.id)} className="tree-row tree-row-chat">
            <Icon.MessageSquare size={16} aria-hidden />
            <span className="tree-name">{chat.title}</span>
            <span className="tree-ago">{formatShortAgo(chat.updatedAt)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

interface CollectionTreeProps {
  items: Collection[];
  activeId: string | undefined;
}

export const CollectionTree = ({ items, activeId }: CollectionTreeProps) => (
  <ul className="tree">
    {items.map((collection) => {
      const isActive = collection.resourceId === activeId;
      const Glyph = isActive ? Icon.FolderOpen : Icon.Folder;
      return (
        <li key={collection.resourceId}>
          <Link to={routes.collection(collection.resourceId)} className="tree-row" aria-current={isActive ? "page" : undefined}>
            <Glyph size={20} aria-hidden />
            <span className="tree-name">{collection.name}</span>
            <span className="tree-count">{collection.documentCount}</span>
          </Link>
          {isActive && <ChatBranch collectionId={collection.resourceId} />}
        </li>
      );
    })}
  </ul>
);
