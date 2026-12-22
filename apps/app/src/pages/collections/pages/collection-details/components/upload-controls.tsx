import { useState, type DragEvent, type FormEvent, type RefObject } from "react";
import { Button, Input } from "@cloudflare/kumo";

import * as Icon from "@/components/icons";

import { UPLOAD_ACCEPT } from "@/config/constants";

import type { UploadHandlers } from "../use-upload-handlers";

interface DropzoneProps {
  handlers: UploadHandlers;
  inputRef: RefObject<HTMLInputElement | null>;
}

export const Dropzone = ({ handlers, inputRef }: DropzoneProps) => {
  const [isOver, setOver] = useState(false);

  const handleBrowse = () => inputRef.current?.click();
  const handleDragOver = (event: DragEvent) => {
    event.preventDefault();
    setOver(true);
  };
  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    void handlers.uploadFiles(event.dataTransfer.files);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      className="drop-zone"
      data-over={isOver}
      onClick={handleBrowse}
      onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && handleBrowse()}
      onDragOver={handleDragOver}
      onDragLeave={() => setOver(false)}
      onDrop={handleDrop}
    >
      <span className="state-icon">{handlers.isUploading ? <Icon.LoaderCircle size={20} className="animate-spin" /> : <Icon.Upload size={20} />}</span>
      <span className="t-medium">{isOver ? "Release to upload" : handlers.isUploading ? "Uploading…" : "Upload documents"}</span>
      <span className="t-note">
        Drop PDF, DOC, DOCX, TXT or MD, up to 20 MB each, or <span className="t-link">browse files</span>
      </span>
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
    </div>
  );
};

export const AddUrlForm = ({ handlers }: { handlers: UploadHandlers }) => {
  const [url, setUrl] = useState("");
  const isDisabled = !url.trim() || handlers.isAddingUrl;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isDisabled) return;
    if (await handlers.submitUrl(url)) setUrl("");
  };

  return (
    <form onSubmit={handleSubmit} className="row flex-nowrap">
      <div className="min-w-0 flex-1">
        <Input
          aria-label="Add a web page"
          className="w-full"
          placeholder="Or paste a web page address, like https://docs.acme.com/benefits"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
        />
      </div>
      <Button type="submit" variant="secondary" icon={<Icon.Link size={16} />} loading={handlers.isAddingUrl} disabled={isDisabled}>
        Add page
      </Button>
    </form>
  );
};
