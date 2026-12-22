import { createContext } from "react";

/** True while the open page is still waiting for its records. Charts wait for it before drawing. */
export const PageLoadingContext = createContext(false);
