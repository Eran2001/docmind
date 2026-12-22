import type { LucideIcon } from "lucide-react";

import type { DocTypeLabel } from "@/utils/documents";
import { FileCode, File, FileText, FileType, Globe } from "lucide-react";

const ICONS: Record<DocTypeLabel, LucideIcon> = {
  PDF: FileText,
  DOC: FileType,
  DOCX: FileType,
  TXT: File,
  MD: FileCode,
  URL: Globe,
};

export const DocIcon = ({ type, size = 15 }: { type: DocTypeLabel; size?: number }) => {
  const Glyph = ICONS[type];
  return <Glyph size={size} aria-hidden />;
};
