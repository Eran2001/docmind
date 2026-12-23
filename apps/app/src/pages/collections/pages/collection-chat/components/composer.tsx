import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

import { Button } from "@/components/ui/button";

import * as Icon from "@/components/icons";

import { CHAT_MAX_CHARS } from "@/config/constants";

const MIN_HEIGHT_REM = 2.75;
const MAX_HEIGHT_REM = 10.5;

interface ComposerProps {
  streaming: boolean;
  disabled?: boolean;
  placeholder: string;
  /** Questions to try, shown as chips above the box. */
  suggestions: string[];
  onSend: (text: string) => void;
  onStop: () => void;
}

export const Composer = ({ streaming, disabled, placeholder, suggestions, onSend, onStop }: ComposerProps) => {
  const [value, setValue] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const canSend = !!value.trim() && !streaming && !disabled;

  const resize = () => {
    const element = textarea.current;
    if (!element) return;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    element.style.height = `${MIN_HEIGHT_REM}rem`;
    element.style.height = `${Math.min(MAX_HEIGHT_REM * rem, element.scrollHeight)}px`;
    element.style.overflowY = element.scrollHeight > MAX_HEIGHT_REM * rem ? "auto" : "hidden";
  };

  // Hand focus back once a stream finishes: the box is off while streaming.
  useEffect(() => {
    if (!streaming && !disabled) textarea.current?.focus();
  }, [streaming, disabled]);

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue("");
    requestAnimationFrame(resize);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    handleSend();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="cw">
      {suggestions.length > 0 && !streaming && !disabled && (
        <div className="sug">
          {suggestions.map((question) => (
            <button key={question} type="button" onClick={() => onSend(question)}>
              {question}
            </button>
          ))}
        </div>
      )}
      <form onSubmit={handleSubmit} className="comp">
        <textarea
          ref={textarea}
          rows={1}
          value={value}
          maxLength={CHAT_MAX_CHARS}
          disabled={streaming || disabled}
          aria-label="Ask a question"
          placeholder={placeholder}
          onChange={(event) => {
            setValue(event.target.value);
            resize();
          }}
          onKeyDown={handleKeyDown}
        />
        {streaming ? (
          <Button type="button" variant="secondary" onClick={onStop} icon={<Icon.Square size={16} fill="currentColor" />}>
            Stop
          </Button>
        ) : (
          <Button type="submit" variant="primary" shape="square" aria-label="Send" disabled={!canSend} icon={<Icon.ArrowUp size={20} />} />
        )}
      </form>
    </div>
  );
};
