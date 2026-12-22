interface AuthHeadingProps {
  title: string;
  description: string;
  centred?: boolean;
}

export const AuthHeading = ({ title, description, centred = false }: AuthHeadingProps) => (
  <div className={centred ? "grid gap-1.5 text-center" : "grid gap-1.5"}>
    <h1 className="t-page">{title}</h1>
    <p className="t-sub">{description}</p>
  </div>
);
