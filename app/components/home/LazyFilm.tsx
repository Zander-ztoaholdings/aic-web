"use client";

import { useEffect, useRef, useState } from "react";
import AmbientVideo from "../AmbientVideo";

/** A background film that downloads and plays only near the window, and stays a still for visitors who ask for less motion. */
export default function LazyFilm({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "50% 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="film">
      {near ? <AmbientVideo src={src} poster={poster} /> : <img src={poster} alt="" loading="lazy" />}
    </div>
  );
}
