import { forwardRef, useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";

import * as Icon from "@/components/icons";

interface FieldProps {
  label?: string;
  error?: string;
  className?: string;
}

export const FieldError = ({ id, message }: { id: string; message: string }) => (
  <p id={id} className="field-error" role="alert">
    <Icon.TriangleAlert size={16} aria-hidden />
    {message}
  </p>
);

/** A labelled text field. Without a label, pass `aria-label`. */
export const Input = forwardRef<HTMLInputElement, FieldProps & InputHTMLAttributes<HTMLInputElement>>(({ label, error, className, id, ...rest }, ref) => {
  const auto = useId();
  const fieldId = id ?? auto;
  return (
    <div className={`field ${className ?? ""}`}>
      {label && <label htmlFor={fieldId}>{label}</label>}
      <input ref={ref} id={fieldId} className="input" aria-invalid={error ? true : undefined} aria-describedby={error ? `${fieldId}-error` : undefined} {...rest} />
      {error && <FieldError id={`${fieldId}-error`} message={error} />}
    </div>
  );
});
Input.displayName = "Input";

export const InputArea = forwardRef<HTMLTextAreaElement, FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>>(({ label, error, className, id, ...rest }, ref) => {
  const auto = useId();
  const fieldId = id ?? auto;
  return (
    <div className={`field ${className ?? ""}`}>
      {label && <label htmlFor={fieldId}>{label}</label>}
      <textarea ref={ref} id={fieldId} className="input input-area" aria-invalid={error ? true : undefined} aria-describedby={error ? `${fieldId}-error` : undefined} {...rest} />
      {error && <FieldError id={`${fieldId}-error`} message={error} />}
    </div>
  );
});
InputArea.displayName = "InputArea";
