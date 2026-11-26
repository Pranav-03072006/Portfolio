"use client";

import { useEffect } from "react";

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Playfair+Display:ital,wght@1,600&family=Plus+Jakarta+Sans:wght@500;700;800&display=swap";

export default function FontLoader() {
  useEffect(() => {
    if (document.querySelector(`link[href="${FONT_HREF}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_HREF;
    document.head.appendChild(link);
  }, []);

  return null;
}
