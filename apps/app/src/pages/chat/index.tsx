import { Navigate } from "@tanstack/react-router";
import { useState } from "react";

import * as Icon from "@/components/icons";
import { NewCollectionDialog } from "@/components/partials/new-collection-dialog";
import { EmptyList } from "@/components/shared/empty-list";
import { PageHeader, PageShell } from "@/components/shared/page-shell";
import { Button } from "@/components/ui/button";

import { routes } from "@/config/routes";
import { useDemo } from "@/queries/auth-queries";
import { useCollections } from "@/queries/collections-queries";

/** The chat belongs to a collection. This page is where "Chat" lands when there is none yet: it opens the first one, or says what to do. */
const ChatHome = () => {
  const collections = useCollections();
  const canChange = useDemo() === null;
  const [isCreating, setCreating] = useState(false);
  const first = collections.data?.[0]?.resourceId;

  if (first) return <Navigate to={routes.chat(first)} replace />;

  return (
    <PageShell isLoading={collections.isPending}>
      <PageHeader title="Chat" />
      <EmptyList title="Nothing to chat with yet" description="Chat answers from the documents in a collection. Create one and add a document first." icon={<Icon.MessageSquare size={20} />}>
        {canChange && (
          <Button variant="primary" icon={<Icon.Plus size={16} />} onClick={() => setCreating(true)}>
            New collection
          </Button>
        )}
      </EmptyList>
      {isCreating && <NewCollectionDialog onClose={() => setCreating(false)} />}
    </PageShell>
  );
};

export default ChatHome;
