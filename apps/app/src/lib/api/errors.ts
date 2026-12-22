import axios from "axios";

import type { ApiErrorBody, ApiErrorDetails } from "@/types";

/** The API's failure envelope, normalised so callers never touch AxiosError. */
export class ApiError extends Error {
  readonly code: string;
  readonly status: number;
  readonly details?: ApiErrorDetails;

  constructor(code: string, message: string, status = 0, details?: ApiErrorDetails) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.status = status;
    this.details = details;
  }

  /** Field messages from a ValidationFailed or EmailAlreadyRegistered response: `{ email: ["..."] }`. */
  get fieldErrors(): Record<string, string[]> {
    return this.details?.fieldErrors ?? {};
  }
}

export const normalizeError = (err: Error): ApiError => {
  if (err instanceof ApiError) return err;
  if (axios.isAxiosError<Partial<ApiErrorBody>>(err)) {
    const body = err.response?.data;
    const status = err.response?.status;
    if (body && typeof body.code === "string" && typeof body.message === "string") {
      return new ApiError(body.code, body.message, status, body.error?.details);
    }
    if (!err.response) return new ApiError("NetworkError", "Can't reach the server. Check your connection and try again.");
    return new ApiError("InternalError", "Something went wrong. Please try again.", status);
  }
  if (err.name === "AbortError") return new ApiError("Aborted", "Request cancelled.");
  return new ApiError("InternalError", err.message || "Something went wrong.");
};

export const getErrorMessage = (err: Error): string => normalizeError(err).message;
