import type { ReactNode } from "react";

/** The small label with a square mark, drawn by page.css. */
export default function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="tag">
      <i aria-hidden="true" />
      {children}
    </span>
  );
}
