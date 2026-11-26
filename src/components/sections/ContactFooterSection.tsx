"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profileData } from "@/data/portfolioData";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { CameraZoomIn, FlyIn } from "@/components/ui/MotionPrimitives";

export default function ContactFooterSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <>
      {/* Detached Translucent Contact CTA Section (Preserves Background Continuity) */}
      <section
        id="contact"
        className="relative z-10 border-t border-[#D8C9B8]/80 bg-transparent py-24 sm:py-28 overflow-x-clip"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CameraZoomIn initialScale={0.92}>
            <div className="relative overflow-hidden rounded-3xl coffee-glass p-8 sm:p-12 lg:p-14 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D2C0AE] bg-[#FAF3EA] px-3.5 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#7C4D2B] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#2E7D5B]" />
                <span className="font-mono">05 // LET&apos;S BUILD TOGETHER</span>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#1A110B] sm:text-4xl lg:text-5xl">
                Ready to Ship{" "}
                <span className="font-serif font-semibold italic bg-gradient-to-r from-[#4A2B16] via-[#85522E] to-[#B57B4C] bg-clip-text text-transparent">
                  High-Impact Software
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5A4536] sm:text-base">
                Open to full-stack engineering internships, Java/Spring Boot backend roles, and collaborative product builds. Reach out directly via email, LinkedIn, or phone.
              </p>

              {/* Primary Contact Buttons */}
              <FlyIn direction="up" delay={0.12} distance={24} className="mt-8">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={profileData.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#B57B4C]/45 bg-[#1E130D] px-6 py-3.5 text-sm font-semibold text-[#FAF4EC] shadow-[0_16px_32px_-10px_rgba(28,17,11,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#322016]"
                  >
                    <Mail className="h-4 w-4 text-[#D19A6A]" />
                    <span>Compose in Gmail</span>
                    <ArrowUpRight className="h-4 w-4 text-[#D19A6A]" />
                  </a>

                  <button
                    suppressHydrationWarning
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#CFC0AF] bg-[#FDFAF6] px-5 py-3.5 text-sm font-semibold text-[#1E130D] transition-all hover:-translate-y-0.5 hover:border-[#7C4D2B] hover:bg-[#F5ECE1]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-[#2E7D5B]" />
                        <span>Copied Email!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[#7C4D2B]" />
                        <span>{profileData.email}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={profileData.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-[#CFC0AF] bg-[#FDFAF6] px-5 py-3.5 text-sm font-semibold text-[#1E130D] transition-all hover:-translate-y-0.5 hover:border-[#7C4D2B] hover:bg-[#F5ECE1]"
                  >
                    <Phone className="h-4 w-4 text-[#7C4D2B]" />
                    <span>{profileData.phone}</span>
                  </a>
                </div>
              </FlyIn>

              {/* Secondary Social & Resume Links */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-5 border-t border-[#E3D6C7] pt-6 text-xs font-semibold text-[#5A4536]">
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1A110B]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#7C4D2B]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1A110B]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#7C4D2B]" />
                  <span>GitHub (@Pranav-03072006)</span>
                </a>
                <a
                  href={profileData.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1A110B]"
                >
                  <LeetCodeIcon className="h-4 w-4 text-[#7C4D2B]" />
                  <span>LeetCode (@pranavssharma)</span>
                </a>
                <a
                  href={profileData.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#1A110B]"
                >
                  <FileText className="h-4 w-4 text-[#7C4D2B]" />
                  <span>Official Resume (PDF)</span>
                </a>
                <span className="inline-flex items-center gap-1 text-[#7D6654]">
                  <MapPin className="h-3.5 w-3.5 text-[#8B5732]" />
                  <span>Indore, India</span>
                </span>
              </div>
            </div>
          </CameraZoomIn>
        </div>
      </section>

      {/* Slim, Sharp-Bordered Roasted Espresso Footer */}
      <footer className="relative z-20 border-t border-[#3B271B] bg-[#160E09] text-[#E6D9CC]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-10 items-center justify-center rounded-md border border-[#B57B4C]/55 bg-[#241710] font-mono text-xs font-extrabold tracking-tighter text-[#FAF4EC]">
                {profileData.monogram}
              </span>
              <div>
                <span className="text-sm font-bold text-[#FAF4EC]">
                  {profileData.name}
                </span>
                <span className="ml-2 font-mono text-[11px] text-[#A9927E]">
                  Full-Stack Software Engineer
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#342318] bg-[#21150E] text-[#D7C6B6] transition-colors hover:border-[#B57B4C] hover:text-[#FAF4EC]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#342318] bg-[#21150E] text-[#D7C6B6] transition-colors hover:border-[#B57B4C] hover:text-[#FAF4EC]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={profileData.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#342318] bg-[#21150E] text-[#D7C6B6] transition-colors hover:border-[#B57B4C] hover:text-[#FAF4EC]"
              >
                <LeetCodeIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#342318] bg-[#21150E] text-[#D7C6B6] transition-colors hover:border-[#B57B4C] hover:text-[#FAF4EC]"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={profileData.phoneHref}
                aria-label="Phone"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#342318] bg-[#21150E] text-[#D7C6B6] transition-colors hover:border-[#B57B4C] hover:text-[#FAF4EC]"
              >
                <Phone className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-[#291B12] pt-5 text-[11px] text-[#9B8470] sm:flex-row">
            <p>
              &copy; {new Date().getFullYear()} {profileData.name}. Crafted with precision in Indore, India.
            </p>
            <p className="font-mono text-[10px] tracking-wider uppercase text-[#8A7360]">
              Next.js &bull; TypeScript &bull; Three.js GLSL &bull; Framer Motion
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
