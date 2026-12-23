import { LinkButton } from "@/components/ui/button";

import * as Icon from "@/components/icons";

import { routes } from "@/config/routes";

interface ChatEmptyProps {
  collectionId: string;
  collectionName: string;
  readyDocuments: number;
}

/** What the page says before the first question. Suggestions sit above the box. */
export const ChatEmpty = ({ collectionId, collectionName, readyDocuments }: ChatEmptyProps) => {
  if (readyDocuments === 0) {
    return (
      <div className="chat-empty">
        <p className="chat-empty-title">Add a document to start asking.</p>
        <p className="t-sub">There are no processed documents in {collectionName} yet. Answers come from documents once they finish processing.</p>
        <LinkButton variant="primary" href={routes.collection(collectionId)} icon={<Icon.Upload size={20} />}>
          Go to documents
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="chat-empty">
      <p className="chat-empty-title">
        Ask your documents. <span className="hl hl-big">Check every answer.</span>
      </p>
    </div>
  );
};
