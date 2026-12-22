/**
 * A folder drawn in markup. With documents in it, two sheets show above the front flap; empty, it is closed.
 * Colours come from the --folder-* names in index.css, so it follows light and dark.
 */
export const FolderArt = ({ filled }: { filled: boolean }) => (
  <svg className="folder-art" viewBox="0 0 160 124" aria-hidden="true" focusable="false">
    <path className="folder-back" d="M12 22a10 10 0 0 1 10-10h36a10 10 0 0 1 7.1 3L72 22h66a10 10 0 0 1 10 10v80a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10Z" />
    {filled && (
      <>
        <g transform="rotate(-5 76 48)">
          <rect className="folder-sheet folder-sheet-back" x="30" y="20" width="86" height="64" rx="6" />
        </g>
        <g transform="rotate(4 92 44)">
          <rect className="folder-sheet" x="48" y="18" width="86" height="64" rx="6" />
          <rect className="folder-line" x="60" y="32" width="40" height="4" rx="2" />
          <rect className="folder-line" x="60" y="42" width="58" height="4" rx="2" />
          <rect className="folder-line" x="60" y="52" width="30" height="4" rx="2" />
        </g>
      </>
    )}
    <path className="folder-front" d="M12 56a10 10 0 0 1 10-10h30c8 0 10 7 18 7h68a10 10 0 0 1 10 10v49a10 10 0 0 1-10 10H22a10 10 0 0 1-10-10Z" />
  </svg>
);
