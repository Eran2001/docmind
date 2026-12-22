import type { DocumentDto } from "@/types";

import * as Icon from "@/components/icons";
import { DocIcon } from "@/components/shared/doc-icon";
import { RowMenu } from "@/components/shared/row-menu";

import { documentTypeLabel } from "@/utils/documents";
import { formatAdded } from "@/utils/format-date";

import { DocumentStatusBadge } from "./document-status-badge";

interface DocumentsTableProps {
  documents: DocumentDto[];
  onReprocess: (document: DocumentDto) => void;
  onDelete: (document: DocumentDto) => void;
}

export const DocumentsTable = ({ documents, onReprocess, onDelete }: DocumentsTableProps) => (
  <div className="table-scroll" data-lenis-prevent-horizontal>
    <table className="data-table data-table-grid stagger-rows">
      <thead>
        <tr>
          <th>Title</th>
          <th>Type</th>
          <th>Status</th>
          <th className="cell-number">Chunks</th>
          <th className="cell-number">Pages</th>
          <th>Added</th>
          <th className="cell-end">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {documents.map((document) => {
          const type = documentTypeLabel(document);
          const isBusy = document.status === "queued" || document.status === "processing";
          return (
            <tr key={document.resourceId}>
              <td>
                <span className="who">
                  <span className="kpi-icon">
                    <DocIcon type={type} />
                  </span>
                  <span className="who-name max-w-85 truncate">{document.title}</span>
                </span>
              </td>
              <td data-label="Type" className="t-code t-sub">
                {type}
              </td>
              <td data-label="Status">
                <DocumentStatusBadge status={document.status} error={document.errorMessage} />
              </td>
              <td data-label="Chunks" className="cell-number">
                {document.chunkCount ? document.chunkCount.toLocaleString() : "—"}
              </td>
              <td data-label="Pages" className="cell-number">
                {document.pageCount ?? "—"}
              </td>
              <td data-label="Added" className="t-sub">
                {formatAdded(document.createdAt)}
              </td>
              <td className="cell-end">
                <RowMenu
                  name={document.title}
                  actions={[
                    { label: "Reprocess", icon: Icon.RefreshCw, disabled: isBusy, onSelect: () => onReprocess(document) },
                    { label: "Delete", icon: Icon.Trash2, danger: true, onSelect: () => onDelete(document) },
                  ]}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
