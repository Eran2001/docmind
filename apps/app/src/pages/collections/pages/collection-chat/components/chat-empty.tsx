import { LinkButton } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";

import { CHAT_SUGGESTIONS } from "@/config/constants";
import { routes } from "@/config/routes";

interface ChatEmptyProps {
  collectionId: string;
  collectionName: string;
  readyDocuments: number;
  onAsk: (question: string) => void;
}

export const ChatEmpty = ({ collectionId, collectionName, readyDocuments, onAsk }: ChatEmptyProps) => {
  if (readyDocuments === 0) {
    return (
      <div className="chat-empty">
        <span className="state-icon">
          <Icon.FileText size={20} />
        </span>
        <h2 className="t-page">Upload a document to start chatting</h2>
        <p className="state-text">There are no processed documents in {collectionName} yet. Answers are drawn from documents once they finish processing.</p>
        <LinkButton variant="primary" href={routes.collection(collectionId)}>
          Go to documents
        </LinkButton>
      </div>
    );
  }

  return (
    <div className="chat-empty">
      <span className="state-icon">
        <Icon.MessageSquare size={20} />
      </span>
      <h2 className="t-page">Ask {collectionName}</h2>
      <p className="state-text">
        Answers are drawn from {readyDocuments} {readyDocuments === 1 ? "document" : "documents"} and cite the exact page they come from.
      </p>
      <div className="suggestions">
        {CHAT_SUGGESTIONS.map((question) => (
          <button key={question} type="button" className="suggestion" onClick={() => onAsk(question)}>
            <span>{question}</span>
            <Icon.ArrowUpRight size={16} aria-hidden />
          </button>
        ))}
      </div>
    </div>
  );
};
