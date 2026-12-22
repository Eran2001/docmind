import { Link } from "@tanstack/react-router";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";
import { useConversations } from "@/queries/chat-queries";
import { formatShortAgo } from "@/utils/format-date";

const ChatList = ({ collectionId }: { collectionId: string }) => {
  const { data, isPending } = useConversations(collectionId);
  const chats = data?.pages.flatMap((page) => page.items) ?? [];

  return (
    <>
      <Link to={routes.chat(collectionId)} className="tree-row tree-row-new">
        <Icon.SquarePen size={16} aria-hidden />
        <span className="tree-name">New chat</span>
      </Link>
      {isPending && <p className="panel-note">Loading chats…</p>}
      {!isPending && chats.length === 0 && <p className="panel-note">No chats yet.</p>}
      <ul className="tree">
        {chats.map((chat) => (
          <li key={chat.id}>
            <Link to={routes.chat(collectionId, chat.id)} className="tree-row">
              <Icon.MessageSquare size={16} aria-hidden />
              <span className="tree-name">{chat.title}</span>
              <span className="tree-ago">{formatShortAgo(chat.updatedAt)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
};

/** Every chat of the open collection, newest first. */
export const PanelChats = ({ collectionId }: { collectionId: string | undefined }) =>
  collectionId ? <ChatList collectionId={collectionId} /> : <p className="panel-note">Open a collection to see its chats.</p>;
