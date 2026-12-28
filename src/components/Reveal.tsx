/** Rise-in on scroll. Pure CSS (a view timeline, see globals.css), so content
    is in the page and visible without JavaScript, and a browser without scroll
    timelines simply shows it. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  /** 0 to 1. Later items finish rising a little later in the scroll. */
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  return (
    <Tag className={`reveal ${className}`} style={{ "--reveal-delay": delay } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
