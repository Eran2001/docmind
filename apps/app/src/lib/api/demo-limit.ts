import { useDemoStore } from "@/stores/demo-store";

/** The API answers 403 DemoLimitReached when a demo visitor has no questions or uploads left: open the "create an account" dialog. */
export const reportDemoLimit = (error: { code?: string; message?: string }) => {
  if (error.code === "DemoLimitReached") useDemoStore.getState().showLimit(error.message ?? "You've reached the demo limit.");
};
