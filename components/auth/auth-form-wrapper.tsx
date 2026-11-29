import type { ReactNode } from "react";

interface AuthFormWrapperProps {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
}

/** Shared heading and footer region for every authentication form. */
export function AuthFormWrapper({
  eyebrow,
  title,
  description,
  children,
  footer,
}: AuthFormWrapperProps) {
  return (
    <section className="space-y-5">
      <header className="space-y-1.5 text-center">
        <p className="text-xs font-medium text-primary">{eyebrow}</p>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </header>

      <div>{children}</div>

      {footer ? (
        <div className="border-t border-border/70 pt-4 text-center text-xs leading-relaxed text-muted-foreground">
          {footer}
        </div>
      ) : null}
    </section>
  );
}
