import { ErrorPage } from "@/components/shared/error-page";

/** Shown when a screen breaks while drawing, or its code fails to load. Only a reload fetches the code afresh. */
export const CrashPage = () => {
  const handleRetry = () => window.location.reload();

  return <ErrorPage heading="Something went wrong" description="Please try again." actionLabel="Try again" onAction={handleRetry} />;
};
