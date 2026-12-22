import { useChatStore } from "@/stores/chat-store";
import { useCitationStore } from "@/stores/citation-store";

/**
 * Forgets everything that belongs to the signed-in person, so the next one on this browser starts clean:
 * the in-memory chat and citation state. (The TanStack Query cache is cleared by the caller, and the token cookie
 * by clearSession.) Theme and sidebar preferences are not user data and are left alone.
 */
export const clearUserData = () => {
  useChatStore.getState().reset();
  useCitationStore.getState().reset();
};
