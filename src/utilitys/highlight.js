// highlight.js
// Utility to add underline (or other) highlight effects to key text in React components
// Usage: <Highlight>important text</Highlight>
import React, { useEffect, useRef } from "react";
import "./highlight.css";

export default function Highlight({ children }) {
  const ref = useRef();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        el.classList.add("active");
      } else {
        el.classList.remove("active");
      }
    };
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <mark ref={ref} className="text-highlight">{children}</mark>
  );
}
