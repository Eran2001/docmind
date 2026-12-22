import axios, { type AxiosInstance } from "axios";

import type { ApiEnvelope } from "@/types";

import { env } from "@/config/env";

declare module "axios" {
  interface AxiosRequestConfig {
    /** Don't sign the person out or redirect when this request gets a 401 (used while checking a session). */
    skipAuthRedirect?: boolean;
    /** Set once a request has been retried after a silent refresh, so it is never retried twice. */
    _retried?: boolean;
    /** Keep the API envelope when a caller needs top-level metadata such as a created resourceId. */
    preserveEnvelope?: boolean;
  }
}

const isEnvelope = (body: ApiEnvelope<object> | string | null | undefined): body is ApiEnvelope<object> =>
  typeof body === "object" && body !== null && typeof body.code === "string" && typeof body.requestId === "string" && "data" in body;

/** Shared setup for both instances: base URL, cookies, and `{ code, data, ... }` unwrapping. */
export const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: env.VITE_API_URL,
    // Sends the httpOnly refresh cookie to the API.
    withCredentials: true,
  });

  // A success envelope hands callers just `data`: the object, or `{ result: [...] }` for lists.
  client.interceptors.response.use((response) => {
    if (isEnvelope(response.data) && !response.config.preserveEnvelope) response.data = response.data.data;
    return response;
  });
  return client;
};
