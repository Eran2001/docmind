import { useNavigate } from "@tanstack/react-router";

import { ErrorPage } from "@/components/shared/error-page";

import { routes } from "@/config/routes";

interface StatusPageProps {
  code: string;
  heading: string;
  description: string;
}

/** An error page whose way out is back to the collections. */
export const StatusPage = (props: StatusPageProps) => {
  const navigate = useNavigate();

  return <ErrorPage {...props} actionLabel="Go to collections" onAction={() => navigate({ to: routes.collections })} />;
};
