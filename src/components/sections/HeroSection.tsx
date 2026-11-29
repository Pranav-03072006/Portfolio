"use client";

import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  MapPin,
  Terminal,
  Trophy,
} from "lucide-react";
import { profileData } from "@/data/portfolioData";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import Typewriter from "@/components/ui/Typewriter";
import CommandPalette from "@/components/ui/CommandPalette";
import { CameraZoomIn, FlyIn } from "@/components/ui/MotionPrimitives";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between overflow-x-clip"
    >
      {/* Top Sharp Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#D8C9B8]/75 bg-[#F5EFE6]/82 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="flex h-9 w-11 items-center justify-center rounded-lg border border-[#B57B4C]/65 bg-[#1C120C] font-mono text-xs font-extrabold tracking-tighter text-[#FAF4EC] shadow-xs transition-transform duration-200 group-hover:scale-105">
              {profileData.monogram}
            </span>
            <div className="flex flex-col">
              <span className="text-sm font-extrabold tracking-tight text-[#1A110B]">
                {profileData.name}
              </span>
              <span className="font-mono text-[10px] tracking-wider text-[#7C4D2B] uppercase">
                Full-Stack &bull; Java &bull; AI
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wide text-[#5A4536]"
          >
            <a href="#projects" className="transition-colors hover:text-[#1A110B]">
              Work
            </a>
            <a href="#experience" className="transition-colors hover:text-[#1A110B]">
              Experience
            </a>
            <a href="#arsenal" className="transition-colors hover:text-[#1A110B]">
              Arsenal
            </a>
            <a href="#credentials" className="transition-colors hover:text-[#1A110B]">
              Credentials
            </a>
            <a href="#contact" className="transition-colors hover:text-[#1A110B]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4C3B2] bg-[#FDFAF6]/90 text-[#2B1B12] transition-all hover:border-[#7C4D2B] hover:bg-[#EFE5D8]"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4C3B2] bg-[#FDFAF6]/90 text-[#2B1B12] transition-all hover:border-[#7C4D2B] hover:bg-[#EFE5D8]"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={profileData.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
              title="LeetCode & CodeChef (300+ Solved)"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4C3B2] bg-[#FDFAF6]/90 text-[#2B1B12] transition-all hover:border-[#7C4D2B] hover:bg-[#EFE5D8]"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
            <a
              href={profileData.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#B57B4C]/45 bg-[#1E130D] px-3.5 py-2 text-xs font-semibold text-[#FAF4EC] shadow-xs transition-all hover:bg-[#332016]"
            >
              <FileText className="h-3.5 w-3.5 text-[#D19A6A]" />
              <span>Resume</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Hero Stage */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        {/* Peripheral Left Floating Proof Card (Desktop XL) */}
        <div className="hidden xl:block absolute left-4 2xl:left-8 top-1/2 -translate-y-1/2 w-56 2xl:w-60 z-20">
          <FlyIn direction="left" delay={0.22} distance={56}>
            <a
              href={profileData.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl coffee-glass p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5732]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#7C4D2B] uppercase">
                  <Trophy className="h-3.5 w-3.5 text-[#9E643A]" />
                  Problem Solving
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8A715D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A110B]" />
              </div>
              <div className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1A110B]">
                300+ Solved
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5A4536]">
                300+ questions on LeetCode &amp; CodeChef + SIH &apos;26 &amp; BGI &apos;26 Finalist.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-md bg-[#EFE5D8] px-2 py-0.5 font-mono text-[10px] font-medium text-[#4D382A]">
                  DSA
                </span>
                <span className="rounded-md bg-[#EFE5D8] px-2 py-0.5 font-mono text-[10px] font-medium text-[#4D382A]">
                  SIH Finalist
                </span>
              </div>
            </a>
          </FlyIn>
        </div>

        {/* Peripheral Right Floating Proof Card (Desktop XL) */}
        <div className="hidden xl:block absolute right-4 2xl:right-8 top-1/2 -translate-y-1/2 w-56 2xl:w-60 z-20">
          <FlyIn direction="right" delay={0.3} distance={56}>
            <a
              href="#experience"
              className="group block rounded-2xl coffee-glass p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5732]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#7C4D2B] uppercase">
                  <Terminal className="h-3.5 w-3.5 text-[#9E643A]" />
                  Industry Impact
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D5B]" />
              </div>
              <div className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1A110B]">
                4 Internships
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5A4536]">
                Java/Spring, MERN, MEAN &amp; Python/Django delivery driving +40% user adoption.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-md bg-[#EFE5D8] px-2 py-0.5 font-mono text-[10px] font-medium text-[#4D382A]">
                  15+ REST APIs
                </span>
                <span className="rounded-md bg-[#EFE5D8] px-2 py-0.5 font-mono text-[10px] font-medium text-[#4D382A]">
                  Spring &bull; MERN
                </span>
              </div>
            </a>
          </FlyIn>
        </div>

        {/* Centerpiece Camera-Zoom Block (Guaranteed horizontal clearance from XL side cards) */}
        <div className="relative z-20 mx-auto max-w-2xl xl:max-w-[40rem] 2xl:max-w-3xl text-center">
          <CameraZoomIn delay={0.05} initialScale={0.9}>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D2C0AE] bg-[#FDFAF6]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.15em] text-[#6E4427] uppercase shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9E643A]" />
              <span className="font-mono">{profileData.graduation}</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#1A110B] sm:text-5xl lg:text-[3.4rem] 2xl:text-[3.85rem] lg:leading-[1.1]">
              Engineering{" "}
              <span className="font-serif font-semibold italic bg-gradient-to-r from-[#4A2B16] via-[#85522E] to-[#B57B4C] bg-clip-text text-transparent">
                Elegant, Scalable
              </span>
              <span className="mt-2 block text-2xl sm:text-3xl lg:text-[2.25rem] 2xl:text-[2.5rem] font-bold text-[#2D1D13]">
                <Typewriter words={profileData.headlineRoles} />
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5A4536] sm:text-base">
              {profileData.tagline}
            </p>
          </CameraZoomIn>

          {/* Interactive Command Palette Trigger */}
          <CameraZoomIn delay={0.16} className="mt-6">
            <CommandPalette />
          </CameraZoomIn>

          {/* Primary CTAs */}
          <FlyIn direction="up" delay={0.24} distance={28} className="mt-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl border border-[#B57B4C]/40 bg-[#1E130D] px-5 py-3 text-sm font-semibold text-[#FAF4EC] shadow-[0_14px_28px_-10px_rgba(28,17,11,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#322016]"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="h-4 w-4 text-[#D19A6A]" />
              </a>
              <a
                href={profileData.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CFC0AF] bg-[#FDFAF6]/90 px-5 py-3 text-sm font-semibold text-[#1E130D] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C4D2B] hover:bg-[#F6EDE2]"
              >
                <FileText className="h-4 w-4 text-[#7C4D2B]" />
                <span>Download Resume</span>
              </a>
              <a
                href={profileData.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CFC0AF] bg-[#FDFAF6]/90 px-4 py-3 text-sm font-semibold text-[#1E130D] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C4D2B] hover:bg-[#F6EDE2]"
              >
                <LeetCodeIcon className="h-4 w-4 text-[#8B5732]" />
                <span>LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#7C4D2B]" />
              </a>
            </div>
          </FlyIn>

          {/* Compact Proof Strip */}
          <FlyIn direction="up" delay={0.32} distance={24} className="mt-8">
            <div className="mx-auto grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
              {profileData.heroMetrics.map((metric) => {
                const isExternal = metric.href.startsWith("http");
                return (
                  <a
                    key={metric.label}
                    href={metric.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group rounded-xl border border-[#D8C8B6] bg-[#FDFAF6]/92 px-3 py-2.5 text-center transition-all hover:border-[#8B5732] hover:bg-[#FFFDF9]"
                  >
                    <div className="font-mono text-lg font-extrabold text-[#1A110B] group-hover:text-[#7C4D2B]">
                      {metric.value}
                    </div>
                    <div className="text-[11px] font-medium text-[#685040]">
                      {metric.label}
                    </div>
                  </a>
                );
              })}
            </div>
          </FlyIn>
        </div>
      </div>

      {/* Bottom Hero Status Anchors */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D8C9B8]/70 pt-4 text-xs text-[#5A4536] sm:flex-row">
          <div className="inline-flex items-center gap-2 font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2E7D5B] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2E7D5B]" />
            </span>
            <span>{profileData.availability}</span>
          </div>

          <a
            href="#projects"
            className="animate-gentle-float inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#7C4D2B] uppercase hover:text-[#1A110B]"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>

          <div className="inline-flex items-center gap-1.5 font-medium text-[#685040]">
            <MapPin className="h-3.5 w-3.5 text-[#8B5732]" />
            <span>{profileData.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
