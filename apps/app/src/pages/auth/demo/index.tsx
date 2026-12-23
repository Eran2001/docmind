import { useEffect, useRef } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

import * as Icon from "@/components/icons";
import { StatePanel } from "@/components/shared/state-panel";

import { routes } from "@/config/routes";
import { getErrorMessage } from "@/lib/api/errors";
import { useStartDemo } from "@/queries/auth-queries";

/** "Try the demo": makes a private sandbox with sample documents and opens it. */
const Demo = () => {
  const navigate = useNavigate();
  const { mutate, isError, error } = useStartDemo();
  const started = useRef(false);

  useEffect(() => {
    // Strict mode runs effects twice; one sandbox is enough.
    if (started.current) return;
    started.current = true;
    mutate(undefined, { onSuccess: () => navigate({ to: routes.collections, replace: true }) });
  }, [mutate, navigate]);

  if (isError) {
    return (
      <StatePanel title="The demo isn't available right now" description={getErrorMessage(error)} icon={<Icon.TriangleAlert size={20} />}>
        <div className="row justify-center">
          <Button variant="primary" onClick={() => window.location.reload()}>
            Try again
          </Button>
          <Link to={routes.register} className="t-link">
            Create an account instead
          </Link>
        </div>
      </StatePanel>
    );
  }

  return (
    <StatePanel
      title="Setting up your sandbox"
      description="A private copy of the sample documents is being made for you."
      icon={<Icon.LoaderCircle size={20} className="animate-spin" />}
    />
  );
};

export default Demo;
