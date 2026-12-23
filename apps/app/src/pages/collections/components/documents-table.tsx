import type { DocumentDto } from "@/types";

import * as Icon from "@/components/icons";
import { RowMenu } from "@/components/shared/row-menu";

import { formatBytes } from "@/utils/format-bytes";

interface DocumentsTableProps {
  documents: DocumentDto[];
  onReprocess: (document: DocumentDto) => void;
  onDelete: (document: DocumentDto) => void;
}

const StatusCell = ({ document }: { document: DocumentDto }) => {
  if (document.status === "ready") {
    return (
      <span className="status status-ok">
        <Icon.Check size={16} />
        Ready
      </span>
    );
  }
  if (document.status === "failed") {
    return (
      <span className="status status-bad">
        <Icon.TriangleAlert size={16} />
        {document.errorMessage || "Failed"}
      </span>
    );
  }
  return (
    <span className="status">
      <span className="progress" aria-hidden>
        <i />
      </span>
      {document.status === "queued" ? "Queued" : "Reading"}
    </span>
  );
};

export const DocumentsTable = ({ documents, onReprocess, onDelete }: DocumentsTableProps) => (
  <div className="table-scroll" data-lenis-prevent-horizontal>
    <table className="data-table docs-table">
      <thead>
        <tr>
          <th scope="col">Document</th>
          <th scope="col">Size</th>
          <th scope="col">Status</th>
          <th scope="col" className="cell-end">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {documents.map((document) => {
          const isBusy = document.status === "queued" || document.status === "processing";
          return (
            <tr key={document.resourceId}>
              <th scope="row">
                <span className="doc-name">
                  {document.sourceType === "url" ? <Icon.Globe size={20} /> : <Icon.FileText size={20} />}
                  <span className="truncate">{document.title}</span>
                </span>
              </th>
              <td>{document.sizeBytes ? formatBytes(document.sizeBytes) : "—"}</td>
              <td>
                <StatusCell document={document} />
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
