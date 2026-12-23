import * as Icon from "@/components/icons";
import { EmptyList } from "@/components/shared/empty-list";
import { LinkButton } from "@/components/ui/button";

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
      <EmptyList
        title="Add a document to start asking"
        description={`There are no processed documents in ${collectionName} yet. Answers come from documents once they finish processing.`}
        icon={<Icon.FileText size={20} />}
      >
        <LinkButton variant="primary" href={routes.collection(collectionId)} icon={<Icon.Upload size={16} />}>
          Go to documents
        </LinkButton>
      </EmptyList>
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
