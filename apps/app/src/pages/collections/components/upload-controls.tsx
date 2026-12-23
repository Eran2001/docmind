import { useState, type DragEvent, type FormEvent, type RefObject } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/field";

import * as Icon from "@/components/icons";

import { UPLOAD_ACCEPT } from "@/config/constants";

import type { UploadHandlers } from "../use-upload-handlers";

/** The hidden file box behind every Upload button. */
export const FileInput = ({ handlers, inputRef }: { handlers: UploadHandlers; inputRef: RefObject<HTMLInputElement | null> }) => (
  <input
    ref={inputRef}
    type="file"
    multiple
    accept={UPLOAD_ACCEPT}
    className="hidden"
    aria-label="Choose files to upload"
    onChange={(event) => {
      void handlers.uploadFiles(event.target.files);
      event.target.value = "";
    }}
  />
);

/** A collection with no documents: one big place to drop the first. */
export const EmptyDrop = ({ onBrowse, isUploading }: { onBrowse: () => void; isUploading: boolean }) => (
  <div className="docs-empty">
    <button type="button" className="drop-zone" onClick={onBrowse}>
      {isUploading ? <Icon.LoaderCircle size={32} className="animate-spin" /> : <Icon.Upload size={32} />}
      <span className="drop-title">Drop in your first document</span>
      <span className="t-sub">PDF, Word (DOCX and DOC), plain text, Markdown. Up to 20 MB per file.</span>
    </button>
  </div>
);

/** The same page can be a link: paste an address and DocMind reads it. */
export const AddUrlForm = ({ handlers }: { handlers: UploadHandlers }) => {
  const [url, setUrl] = useState("");
  const isDisabled = !url.trim() || handlers.isAddingUrl;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isDisabled) return;
    if (await handlers.submitUrl(url)) setUrl("");
  };

  return (
    <form onSubmit={handleSubmit} className="url-form">
      <Input aria-label="Add a web page" placeholder="Or paste a web page address, like https://docs.acme.com/benefits" value={url} onChange={(event) => setUrl(event.target.value)} />
      <Button type="submit" variant="secondary" icon={<Icon.Link size={16} />} loading={handlers.isAddingUrl} disabled={isDisabled}>
        Add page
      </Button>
    </form>
  );
};

/** Files dropped anywhere on the panel upload, and the panel says so while they hover. */
export const useDropTarget = (handlers: UploadHandlers) => {
  const [isOver, setOver] = useState(false);
  return {
    isOver,
    props: {
      onDragOver: (event: DragEvent) => {
        event.preventDefault();
        setOver(true);
      },
      onDragLeave: () => setOver(false),
      onDrop: (event: DragEvent) => {
        event.preventDefault();
        setOver(false);
        void handlers.uploadFiles(event.dataTransfer.files);
      },
    },
  };
};
