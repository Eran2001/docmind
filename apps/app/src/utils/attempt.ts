import { Notification } from "@/components/ui/custom-toast";

import { friendlyMessage } from "@/utils/friendly-message";

/** Runs a save and shows why it failed, if it did. Nothing after a failed step runs. */
export const attempt = async (action: () => void | Promise<void>) => {
  try {
    await action();
  } catch (error) {
    Notification.error(friendlyMessage(error as Error));
  }
};
