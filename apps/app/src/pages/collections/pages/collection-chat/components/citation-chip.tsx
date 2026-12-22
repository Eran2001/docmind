interface CitationChipProps {
  marker: number;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

/** The number after a claim. Marked in highlighter yellow, like the passage it points to. */
export const CitationChip = ({ marker, active, disabled, onClick }: CitationChipProps) => (
  <button type="button" className="cite-chip" data-active={active || undefined} onClick={onClick} disabled={disabled} aria-label={`Open source ${marker}`}>
    {marker}
  </button>
);
