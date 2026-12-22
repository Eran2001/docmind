import { getInitials } from "@/utils/get-initials";

interface AvatarProps {
  name: string;
  /** The person's picture, when they have one. */
  src?: string | null;
  large?: boolean;
}

export const Avatar = ({ name, src, large = false }: AvatarProps) => (
  <span aria-hidden="true" className={large ? "avatar avatar-large" : "avatar"}>
    {src ? <img src={src} alt="" /> : name ? getInitials(name) : "?"}
  </span>
);
