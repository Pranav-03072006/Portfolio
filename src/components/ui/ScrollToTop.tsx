"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      suppressHydrationWarning
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-[#B57B4C]/45 bg-[#1E130D] text-[#FAF4EC] shadow-[0_14px_30px_-8px_rgba(24,14,8,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#311F15] hover:border-[#C88D5D]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
