"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * A heading with its text beside it, inside .terms. On a phone only the heading
 * shows until it is tapped, unless a link asked for this row by its id.
 */
export default function Row({
  title,
  id,
  level = 2,
  aside,
  children,
}: {
  title: string;
  id?: string;
  level?: 2 | 3;
  /** A few words under the heading that always show, such as a status. */
  aside?: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const Heading = `h${level}` as const;

  useEffect(() => {
    if (id && window.location.hash === `#${id}`) setOpen(true);
  }, [id]);

  return (
    <section id={id} className={open ? "open" : undefined}>
      <div className="head">
        <Heading>{title}</Heading>
        {aside}
        <button type="button" className="fold" aria-label={title} aria-expanded={open} onClick={() => setOpen(!open)} />
      </div>
      <div className="body">{children}</div>
    </section>
  );
}
