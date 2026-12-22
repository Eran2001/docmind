import type { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";

import { normalizeError } from "@/lib/api/errors";

/**
 * Puts the API's field messages (such as "email already registered") under their boxes.
 * Returns false when there were none, so the caller can show the message another way.
 */
export const showFieldErrors = <T extends FieldValues>(form: UseFormReturn<T>, error: Error): boolean => {
  const known = Object.keys(form.getValues());
  const fields = Object.entries(normalizeError(error).fieldErrors).filter(([name]) => known.includes(name));
  fields.forEach(([name, messages], index) => form.setError(name as FieldPath<T>, { message: messages[0] }, { shouldFocus: index === 0 }));
  return fields.length > 0;
};
