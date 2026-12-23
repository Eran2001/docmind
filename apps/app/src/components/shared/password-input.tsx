import type { InputHTMLAttributes, Ref } from "react";

import { Button } from "@/components/ui/button";
import { FieldError } from "@/components/ui/field";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  id: string;
  /** The words above the box. */
  label: string;
  shown: boolean;
  onToggle: () => void;
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

/** A password box with its own Show and Hide button. */
export const PasswordInput = ({ id, label, shown, onToggle, error, ref, ...inputProps }: PasswordInputProps) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <div className="input-wrap">
      <input {...inputProps} ref={ref} id={id} className="input" aria-invalid={error ? true : undefined} type={shown ? "text" : "password"} />
      <Button type="button" variant="ghost" size="sm" className="input-action" aria-pressed={shown} aria-label={shown ? "Hide password" : "Show password"} onClick={onToggle}>
        {shown ? "Hide" : "Show"}
      </Button>
    </div>
    {error && <FieldError id={`${id}-error`} message={error} />}
  </div>
);
