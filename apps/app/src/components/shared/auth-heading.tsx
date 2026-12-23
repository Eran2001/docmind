interface AuthHeadingProps {
  title: string;
  description?: string;
}

export const AuthHeading = ({ title, description }: AuthHeadingProps) => (
  <>
    <h1 className="auth-title">{title}</h1>
    {description && <p className="t-sub auth-lede">{description}</p>}
  </>
);
