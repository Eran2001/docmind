interface CitationChipProps {
  marker: number;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

/** The number after a claim. Marked in highlighter yellow, like the passage it points to. The open one gets a ring and the thread starts from it. */
export const CitationChip = ({ marker, active, disabled, onClick }: CitationChipProps) => (
  <button
    type="button"
    className={active ? "chip chip-on" : "chip"}
    data-thread={active ? "from" : undefined}
    onClick={onClick}
    disabled={disabled}
    aria-label={active ? `Source ${marker}, open` : `Open source ${marker}`}
  >
    {marker}
  </button>
);
