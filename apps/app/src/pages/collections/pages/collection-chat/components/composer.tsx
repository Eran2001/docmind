import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";

import { CHAT_MAX_CHARS } from "@/config/constants";

const MIN_HEIGHT_PX = 40;
const MAX_HEIGHT_PX = 168;

interface ComposerProps {
  streaming: boolean;
  disabled?: boolean;
  placeholder: string;
  onSend: (text: string) => void;
  onStop: () => void;
}

export const Composer = ({ streaming, disabled, placeholder, onSend, onStop }: ComposerProps) => {
  const [value, setValue] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const canSend = !!value.trim() && !streaming && !disabled;

  const resize = () => {
    const element = textarea.current;
    if (!element) return;
    element.style.height = `${MIN_HEIGHT_PX}px`;
    element.style.height = `${Math.min(MAX_HEIGHT_PX, element.scrollHeight)}px`;
    element.style.overflowY = element.scrollHeight > MAX_HEIGHT_PX ? "auto" : "hidden";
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
    <div className="composer">
      <form onSubmit={handleSubmit} className="composer-box">
        <textarea
          ref={textarea}
          rows={1}
          value={value}
          maxLength={CHAT_MAX_CHARS}
          disabled={streaming || disabled}
          aria-label="Message"
          placeholder={placeholder}
          onChange={(event) => {
            setValue(event.target.value);
            resize();
          }}
          onKeyDown={handleKeyDown}
          className="composer-input"
        />
        {streaming ? (
          <Button type="button" variant="secondary" onClick={onStop} icon={<Icon.Square size={12} fill="currentColor" />}>
            Stop
          </Button>
        ) : (
          <Button type="submit" variant="primary" shape="square" aria-label="Send" disabled={!canSend} icon={<Icon.ArrowUp size={18} />} />
        )}
      </form>
      <p className="t-small text-center">Answers can be wrong. Check the cited source before relying on it.</p>
    </div>
  );
};
