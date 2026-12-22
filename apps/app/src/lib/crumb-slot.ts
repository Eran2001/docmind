import { createContext } from "react";

/** The spot in the header where the open page puts its breadcrumbs. */
export const CrumbSlotContext = createContext<HTMLElement | null>(null);
