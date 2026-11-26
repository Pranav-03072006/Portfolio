"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// Single shared IntersectionObserver across the entire page (zero per-card observer overhead)
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
  }
  return sharedObserver;
}

function useRevealRef() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = getSharedObserver();
    if (!observer) {
      el.setAttribute("data-visible", "true");
      return;
    }
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  return ref;
}

export function CameraZoomIn({
  children,
  delay = 0,
  duration = 0.56,
  className = "",
  initialScale = 0.93,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  initialScale?: number;
}) {
  const ref = useRevealRef();
  const style = {
    "--rx": "0px",
    "--ry": "18px",
    "--rs": String(initialScale),
    "--rdur": `${Math.round(duration * 1000)}ms`,
    "--rdelay": `${Math.round(delay * 1000)}ms`,
  } as CSSProperties;

  return (
    <div ref={ref} style={style} className={`reveal-anim ${className}`}>
      {children}
    </div>
  );
}

export function FlyIn({
  children,
  direction = "up",
  delay = 0,
  distance = 34,
  duration = 0.56,
  className = "",
}: {
  children: ReactNode;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  distance?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRevealRef();
  const offset = {
    left: { x: -distance, y: 6 },
    right: { x: distance, y: 6 },
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
  }[direction];

  const style = {
    "--rx": `${offset.x}px`,
    "--ry": `${offset.y}px`,
    "--rs": "0.97",
    "--rdur": `${Math.round(duration * 1000)}ms`,
    "--rdelay": `${Math.round(delay * 1000)}ms`,
  } as CSSProperties;

  return (
    <div ref={ref} style={style} className={`reveal-anim ${className}`}>
      {children}
    </div>
  );
}

export function ScrollDollyContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className}>{children}</div>;
}

export function SectionHeader({
  eyebrow,
  titleFirst,
  titleItalic,
  subtitle,
}: {
  eyebrow: string;
  titleFirst: string;
  titleItalic: string;
  subtitle: string;
}) {
  return (
    <CameraZoomIn className="mx-auto mb-14 max-w-2xl text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D3C1AF] bg-[#FDFAF6] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#7C4D2B] uppercase shadow-xs">
        <span className="h-1.5 w-1.5 rounded-full bg-[#9E643A]" />
        <span className="font-mono">{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-extrabold tracking-tight text-[#1A110B] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {titleFirst}{" "}
        <span className="font-serif font-semibold italic bg-gradient-to-r from-[#59351C] via-[#8B5732] to-[#B57B4C] bg-clip-text text-transparent">
          {titleItalic}
        </span>
      </h2>
      <p className="mt-3.5 text-sm leading-relaxed text-[#5A4536] sm:text-base">
        {subtitle}
      </p>
    </CameraZoomIn>
  );
}
