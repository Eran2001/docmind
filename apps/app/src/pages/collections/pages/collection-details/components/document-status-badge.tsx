import { Tooltip } from "@cloudflare/kumo";

import type { DocumentStatus } from "@/types";

import * as Icon from "@/components/icons";

import { STATUS_LABELS, STATUS_TONES } from "@/constant/collection-details-data";

interface DocumentStatusBadgeProps {
  status: DocumentStatus;
  /** Why it failed, shown on hover. */
  error: string | null;
}

export const DocumentStatusBadge = ({ status, error }: DocumentStatusBadgeProps) => {
  const badge = (
    <span className={`badge ${STATUS_TONES[status]} ${status === "processing" ? "" : "badge-dot"}`}>
      {status === "processing" && <Icon.LoaderCircle size={16} className="animate-spin" aria-hidden />}
      {STATUS_LABELS[status]}
    </span>
  );
  if (status !== "failed" || !error) return badge;

  return (
    <Tooltip content={error} render={<button type="button" className="person-button" aria-label={`Processing failed: ${error}`} />}>
      {badge}
    </Tooltip>
  );
};
