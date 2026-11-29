"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  CornerDownLeft,
  FileText,
  FolderGit2,
  Mail,
  Phone,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { profileData, projectsData } from "@/data/portfolioData";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

export default function CommandPalette() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      const t = setTimeout(() => inputRef.current?.focus(), 15);
      return () => clearTimeout(t);
    } else {
      setQuery("");
    }
  }, [open]);

  const copyToClipboard = (id: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const navigateToSection = (hash: string) => {
    setOpen(false);
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-projects",
        group: "Navigate",
        label: "Jump to Selected Work & Live Apps",
        hint: "#projects",
        icon: <FolderGit2 className="h-4 w-4 text-[#8B5732]" />,
        action: () => navigateToSection("#projects"),
      },
      {
        id: "nav-experience",
        group: "Navigate",
        label: "Jump to Work Experience (4 Internships & Training)",
        hint: "#experience",
        icon: <Briefcase className="h-4 w-4 text-[#8B5732]" />,
        action: () => navigateToSection("#experience"),
      },
      {
        id: "nav-arsenal",
        group: "Navigate",
        label: "Jump to Technical Arsenal & Terminal",
        hint: "#arsenal",
        icon: <Code2 className="h-4 w-4 text-[#8B5732]" />,
        action: () => navigateToSection("#arsenal"),
      },
      {
        id: "nav-credentials",
        group: "Navigate",
        label: "Jump to Hackathons, Certifications & Education",
        hint: "#credentials",
        icon: <Award className="h-4 w-4 text-[#8B5732]" />,
        action: () => navigateToSection("#credentials"),
      },
    ];

    const liveApps: CommandItem[] = projectsData
      .filter((p) => p.liveUrl)
      .map((p) => ({
        id: `live-${p.id}`,
        group: "Live Vercel Deployments",
        label: `Launch ${p.title}`,
        hint: "Live App ↗",
        icon: <Sparkles className="h-4 w-4 text-[#9E643A]" />,
        action: () => {
          setOpen(false);
          window.open(p.liveUrl, "_blank", "noopener,noreferrer");
        },
      }));

    const quickActions: CommandItem[] = [
      {
        id: "open-resume",
        group: "Profile & Contact",
        label: "Open Official Resume (PDF)",
        hint: "/resume.pdf",
        icon: <FileText className="h-4 w-4 text-[#7C4D2B]" />,
        action: () => {
          setOpen(false);
          window.open(profileData.resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-leetcode",
        group: "Profile & Contact",
        label: "LeetCode & CodeChef (300+ Questions Solved)",
        hint: "@pranavssharma ↗",
        icon: <ArrowUpRight className="h-4 w-4 text-[#7C4D2B]" />,
        action: () => {
          setOpen(false);
          window.open(profileData.leetcode, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-github",
        group: "Profile & Contact",
        label: "GitHub Repositories",
        hint: "@Pranav-03072006 ↗",
        icon: <ArrowUpRight className="h-4 w-4 text-[#7C4D2B]" />,
        action: () => {
          setOpen(false);
          window.open(profileData.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-linkedin",
        group: "Profile & Contact",
        label: "LinkedIn Profile",
        hint: "Connect ↗",
        icon: <ArrowUpRight className="h-4 w-4 text-[#7C4D2B]" />,
        action: () => {
          setOpen(false);
          window.open(profileData.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "copy-email",
        group: "Profile & Contact",
        label: `Copy Email (${profileData.email})`,
        hint: copiedId === "copy-email" ? "Copied!" : "Copy",
        icon:
          copiedId === "copy-email" ? (
            <Check className="h-4 w-4 text-emerald-700" />
          ) : (
            <Mail className="h-4 w-4 text-[#7C4D2B]" />
          ),
        action: () => copyToClipboard("copy-email", profileData.email),
      },
      {
        id: "copy-phone",
        group: "Profile & Contact",
        label: `Copy Mobile (${profileData.phone})`,
        hint: copiedId === "copy-phone" ? "Copied!" : "Copy",
        icon:
          copiedId === "copy-phone" ? (
            <Check className="h-4 w-4 text-emerald-700" />
          ) : (
            <Phone className="h-4 w-4 text-[#7C4D2B]" />
          ),
        action: () => copyToClipboard("copy-phone", profileData.phone),
      },
    ];

    return [...navItems, ...liveApps, ...quickActions];
  }, [copiedId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  const handleModalKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.action();
    }
  };

  return (
    <>
      {/* Sleek Hero Trigger Bar (Zero inline dropdown collision) */}
      <div className="mx-auto w-full max-w-md">
        <button
          suppressHydrationWarning
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open quick jump command palette"
          className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[#CFC0AF] bg-[#FDFAF6]/95 px-4 py-2.5 text-left shadow-[0_10px_30px_-12px_rgba(36,22,14,0.12)] transition-all duration-200 hover:border-[#7C4D2B] hover:bg-[#FFFDF9]"
        >
          <span className="flex items-center gap-2.5 min-w-0">
            <Search className="h-4 w-4 shrink-0 text-[#7C4D2B] transition-transform group-hover:scale-105" />
            <span className="truncate text-xs sm:text-sm text-[#7D6653] group-hover:text-[#3D2B1F]">
              Quick jump: projects, live apps, LeetCode, resume...
            </span>
          </span>
          <kbd className="hidden sm:inline-flex shrink-0 items-center gap-0.5 rounded-md border border-[#D5C5B3] bg-[#F2E9DD] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#5A4536]">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Top-Level Portal Modal (Renders above entire DOM so nothing ever overlaps it) */}
      {mounted &&
        open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setOpen(false);
            }}
            className="fixed inset-0 z-[100] flex items-start justify-center bg-[#1A110B]/35 px-4 pt-[12vh] sm:pt-[14vh] backdrop-blur-[3px]"
          >
            <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#C6B19C] bg-[#FDFAF6] shadow-[0_32px_70px_-16px_rgba(20,12,7,0.48)]">
              {/* Search Header */}
              <div className="flex items-center gap-3 border-b border-[#E3D6C7] bg-[#FAF4EC] px-4 py-3.5">
                <Search className="h-4 w-4 shrink-0 text-[#7C4D2B]" />
                <input
                  ref={inputRef}
                  suppressHydrationWarning
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleModalKeyDown}
                  placeholder="Type a command, live project, or social link..."
                  aria-label="Search commands"
                  className="w-full bg-transparent text-sm text-[#1A110B] placeholder:text-[#8A715D] focus:outline-none"
                />
                {query && (
                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setActiveIndex(0);
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear query"
                    className="rounded-md p-1 text-[#7C4D2B] hover:bg-[#EDE2D4]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  suppressHydrationWarning
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-md border border-[#D5C5B3] bg-[#F2E9DD] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5A4536] hover:bg-[#E7DAC9]"
                >
                  ESC
                </button>
              </div>

              {/* Scrollable Results List */}
              <div className="max-h-[45vh] overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <div className="px-4 py-8 text-center text-xs sm:text-sm text-[#7D6552]">
                    No matching commands for &ldquo;{query}&rdquo;
                  </div>
                ) : (
                  <div className="space-y-1">
                    {filtered.map((item, idx) => {
                      const isSelected = idx === activeIndex;
                      const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
                      const showGroupHeader = item.group !== prevGroup;

                      return (
                        <div key={item.id}>
                          {showGroupHeader && (
                            <div className="px-3 pt-2.5 pb-1 font-mono text-[10px] font-bold tracking-wider text-[#8A715D] uppercase">
                              {item.group}
                            </div>
                          )}
                          <button
                            suppressHydrationWarning
                            type="button"
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={item.action}
                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                              isSelected
                                ? "bg-[#EFE4D6] text-[#1A110B]"
                                : "text-[#2B1B12] hover:bg-[#F5ECE0]"
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span
                                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${
                                  isSelected
                                    ? "border-[#B57B4C]/60 bg-[#FDFAF6]"
                                    : "border-[#DFD1C2] bg-[#FAF4EC]"
                                }`}
                              >
                                {item.icon}
                              </span>
                              <span className="truncate text-xs sm:text-sm font-semibold">
                                {item.label}
                              </span>
                            </span>
                            <span className="shrink-0 font-mono text-[11px] font-medium text-[#7C4D2B]">
                              {item.hint}
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Subtle Modal Footer */}
              <div className="flex items-center justify-between border-t border-[#E6D9CA] bg-[#FAF4EC] px-4 py-2 text-[11px] text-[#7D6653]">
                <span className="font-mono">
                  &uarr;&darr; to navigate &bull; Enter to select
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[#6E4427]">
                  <CornerDownLeft className="h-3 w-3" />
                  Quick Jump
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
