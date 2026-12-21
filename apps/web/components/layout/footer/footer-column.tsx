import type { ReactNode } from "react";

interface FooterColumnProps {
  children: ReactNode;
  title: string;
}

export const FooterColumn = ({ children, title }: FooterColumnProps) => (
  <div className="flex flex-col gap-3 last:col-span-full sm:last:col-span-1">
    <h3 className="font-mono text-muted-foreground text-xs uppercase">
      {title}
    </h3>
    <div className="flex flex-col gap-2">{children}</div>
  </div>
);
