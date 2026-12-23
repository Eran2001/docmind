import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";

import { KumoRouterLink } from "@/lib/kumo-link";

type Variant = "primary" | "secondary" | "ghost" | "destructive" | "secondary-destructive";
type Size = "xs" | "sm" | "base" | "lg";

interface Look {
  variant?: Variant;
  size?: Size;
  shape?: "base" | "square";
  icon?: ReactNode;
  loading?: boolean;
  className?: string;
}

const classes = ({ variant = "secondary", size = "base", shape = "base", className }: Look) =>
  ["btn", `btn-${variant}`, size === "xs" || size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : "", shape === "square" ? "btn-square" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

const Content = ({ icon, loading, children }: Pick<Look, "icon" | "loading"> & { children?: ReactNode }) => (
  <>
    {loading ? <span className="spinner" aria-hidden /> : icon}
    {children}
  </>
);

type ButtonProps = Look & ButtonHTMLAttributes<HTMLButtonElement>;

/** The one button. Sizes follow the 44px touch height; `square` makes it an icon button. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ variant, size, shape, icon, loading, className, children, disabled, type = "button", ...rest }, ref) => (
  <button ref={ref} type={type} className={classes({ variant, size, shape, className })} disabled={disabled || loading} {...rest}>
    <Content icon={icon} loading={loading}>
      {children}
    </Content>
  </button>
));
Button.displayName = "Button";

type LinkButtonProps = Look & AnchorHTMLAttributes<HTMLAnchorElement>;

/** A link that looks like a button. Paths that start with a slash move through the router. */
export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(({ variant, size, shape, icon, loading, className, children, ...rest }, ref) => (
  <KumoRouterLink ref={ref} className={classes({ variant, size, shape, className })} {...rest}>
    <Content icon={icon} loading={loading}>
      {children}
    </Content>
  </KumoRouterLink>
));
LinkButton.displayName = "LinkButton";
