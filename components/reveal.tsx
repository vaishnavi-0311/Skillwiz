"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Slides content into view the first time it is scrolled to.
export default function Reveal({
  children,
  from = "bottom",
  className = "",
}: {
  children: ReactNode;
  from?: "left" | "right" | "bottom";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hidden = {
    left: "-translate-x-16 opacity-0",
    right: "translate-x-16 opacity-0",
    bottom: "translate-y-10 opacity-0",
  }[from];

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        shown ? "translate-x-0 translate-y-0 opacity-100" : hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}
