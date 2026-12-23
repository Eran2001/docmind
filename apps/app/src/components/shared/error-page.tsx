import { useEffect } from "react";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  /** The error number, when there is one. */
  code?: string;
  heading: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}

export const ErrorPage = ({ code, heading, description, actionLabel, onAction }: ErrorPageProps) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = code ? `${code} | ${heading}` : heading;
    return () => {
      document.title = previousTitle;
    };
  }, [code, heading]);

  return (
    <main className="full-message">
      <div className="max-w-130">
        {code && <div className="full-message-code">{code}</div>}
        <h1 className="t-page">{heading}</h1>
        <p className="t-sub mt-1 mb-5">{description}</p>
        <div className="row justify-center">
          <Button variant="primary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      </div>
      <p className="t-small">© 2026 DocMind. All rights reserved.</p>
    </main>
  );
};
