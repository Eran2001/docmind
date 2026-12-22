import { ApiError } from "@/lib/api/errors";

const FALLBACK = "Something went wrong. Please try again.";

/* Only messages written for people are shown. A fault in the browser reads as code to the person using the app. */
export const friendlyMessage = (error: Error) => (error instanceof ApiError || error?.constructor === Error ? error.message : FALLBACK);
