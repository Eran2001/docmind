import type { ReactNode } from "react";

interface IconProps {
  size?: number;
}

const Stroke = ({ size = 24, children }: IconProps & { children: ReactNode }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" className="icon">
    {children}
  </svg>
);

export const CheckIcon = ({ size }: IconProps) => (
  <Stroke size={size}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Stroke>
);

export const FileIcon = ({ size }: IconProps) => (
  <Stroke size={size}>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4M9 12h6M9 16h6" />
  </Stroke>
);

export const UploadIcon = ({ size }: IconProps) => (
  <Stroke size={size}>
    <path d="M12 16V5M7 10l5-5 5 5M5 19h14" />
  </Stroke>
);

export const PlusIcon = ({ size }: IconProps) => (
  <Stroke size={size}>
    <path d="M12 5v14M5 12h14" />
  </Stroke>
);
