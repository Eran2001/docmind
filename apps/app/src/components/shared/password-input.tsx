import type { InputHTMLAttributes, Ref } from "react";
import { Button, Input } from "@cloudflare/kumo";

interface PasswordInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  id: string;
  /** The same words as the label above the box. */
  label: string;
  shown: boolean;
  onToggle: () => void;
  /** Shown under the box. Kumo only draws one for a box with its own label. */
  error?: string;
  ref?: Ref<HTMLInputElement>;
}

/** A password box with its own Show and Hide button. Give it a label with the same id. */
export const PasswordInput = ({ label, shown, onToggle, error, ...inputProps }: PasswordInputProps) => (
  <div className="grid gap-1">
    <div className="relative">
      <Input
        {...inputProps}
        aria-label={label}
        aria-invalid={!!error}
        variant={error ? "error" : "default"}
        type={shown ? "text" : "password"}
        className="w-full pr-16"
      />
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="absolute top-1 right-1"
        aria-pressed={shown}
        aria-label={shown ? "Hide password" : "Show password"}
        onClick={onToggle}
      >
        {shown ? "Hide" : "Show"}
      </Button>
    </div>
    {error && (
      <span role="alert" className="t-note t-danger">
        {error}
      </span>
    )}
  </div>
);
