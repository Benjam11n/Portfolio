import type { ReactNode } from "react";

const BOLD = /\*\*([\s\S]*?)\*\*/g;
const LINK = /\[([^\]]+)\]\(([^)]+)\)/g;
const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

const renderBold = (text: string) => {
  const nodes: ReactNode[] = [];
  let offset = 0;
  for (const match of text.matchAll(BOLD)) {
    nodes.push(
      text.slice(offset, match.index),
      <strong className="font-bold text-foreground/90" key={match.index}>
        {match[1]}
      </strong>
    );
    offset = match.index + match[0].length;
  }
  nodes.push(text.slice(offset));
  return nodes;
};

export const LightweightMarkdown = ({
  children,
  className,
}: {
  children: string;
  className?: string;
}) => {
  const nodes: ReactNode[] = [];
  let offset = 0;
  for (const match of children.matchAll(LINK)) {
    const [source, label, href] = match;
    nodes.push(renderBold(children.slice(offset, match.index)));
    const url = URL.parse(href);
    const content = renderBold(label);
    nodes.push(
      url && SAFE_PROTOCOLS.has(url.protocol) ? (
        <a
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          href={href.trim()}
          key={match.index}
          rel="noopener noreferrer"
          target="_blank"
        >
          {content}
        </a>
      ) : (
        content
      )
    );
    offset = match.index + source.length;
  }
  nodes.push(renderBold(children.slice(offset)));
  return <span className={className}>{nodes}</span>;
};
