"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, Layers } from "lucide-react";
import { projectsData, type ProjectItem } from "@/data/portfolioData";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import {
  CameraZoomIn,
  FlyIn,
  ScrollDollyContainer,
  SectionHeader,
} from "@/components/ui/MotionPrimitives";

const CATEGORIES = [
  "All",
  "Live Web & SaaS",
  "AI & Data",
  "Enterprise Java",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");

  const flagship = projectsData.find((p) => p.featured);
  const filteredProjects: ProjectItem[] = projectsData.filter((p) => {
    if (activeCategory === "All") return !p.featured;
    return p.category === activeCategory;
  });

  const showFlagshipHero = activeCategory === "All" && flagship;

  return (
    <section
      id="projects"
      className="relative z-10 border-t border-[#D8C9B8]/80 bg-transparent py-24 sm:py-28 overflow-x-clip"
    >
      <ScrollDollyContainer className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="< 01 / SELECTED WORK />"
          titleFirst="Production Platforms &"
          titleItalic="Live Deployments"
          subtitle="Full-stack cloud applications, AI/data intelligence pipelines, and multi-tier Java enterprise architectures built for real-world reliability."
        />

        {/* Category Filter Bar */}
        <CameraZoomIn delay={0.08} className="mb-12 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#D4C3B2] bg-[#FDFAF6]/95 p-1.5 shadow-xs">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  suppressHydrationWarning
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-[#1E130D] text-[#FAF4EC] shadow-xs"
                      : "text-[#5A4536] hover:bg-[#EFE5D8]/70 hover:text-[#1A110B]"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? "text-[#D19A6A]" : "text-[#8A715D]"
                      }`}
                    >
                      ({count})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </CameraZoomIn>

        {/* Flagship Deep Roasted Espresso Showcase Card */}
        {showFlagshipHero && flagship && (
          <CameraZoomIn delay={0.12} className="mb-10">
            <article className="espresso-surface relative overflow-hidden rounded-3xl p-6 sm:p-9 lg:p-11 text-[#FAF4EC]">
              {/* Subtle copper corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
                style={{
                  background: "radial-gradient(circle, #C88A55 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B57B4C]/45 bg-[#2D1D14] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#E6B58A] uppercase">
                      <span className="h-2 w-2 rounded-full bg-[#34D399]" />
                      {flagship.badge}
                    </span>
                    <span className="rounded-full border border-[#3E2A1E] bg-[#19100B] px-3 py-1 font-mono text-[11px] text-[#C8B6A6]">
                      {flagship.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-[#FAF4EC] sm:text-3xl lg:text-4xl">
                    {flagship.title}
                  </h3>
                  <p className="mt-1.5 font-serif text-base italic text-[#D9B391] sm:text-lg">
                    {flagship.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#D7C8BA] sm:text-base">
                    {flagship.description}
                  </p>

                  {flagship.highlights && (
                    <ul className="mt-5 space-y-2">
                      {flagship.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E8DDD1]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C88A55]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-6 flex flex-wrap gap-2">
                    {flagship.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-[#442E21] bg-[#281A12] px-2.5 py-1 font-mono text-xs text-[#E7D8C9]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Architectural Telemetry Preview Panel */}
                <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#3E2A1E] bg-[#150D08]/90 p-5 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#2F2017] pb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#B85D43]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C89B55]" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#4E9A74]" />
                      </div>
                      <span className="font-mono text-[11px] text-[#A8927E]">
                        smart-record-analyze-web.vercel.app
                      </span>
                    </div>

                    <div className="mt-4 space-y-3 font-mono text-xs">
                      <div className="rounded-xl border border-[#2D1E15] bg-[#1D130D] p-3">
                        <div className="text-[10px] uppercase tracking-wider text-[#B57B4C]">
                          Pipeline Architecture
                        </div>
                        <div className="mt-1 text-[#F3EAE0]">
                          Next.js UI &rarr; FastAPI REST &rarr; Pandas Profiler &rarr; Plotly Charts
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-[#2D1E15] bg-[#1D130D] p-3">
                          <div className="text-[10px] text-[#A8927E]">Runtime</div>
                          <div className="mt-0.5 font-semibold text-[#FAF4EC]">
                            Dockerized API
                          </div>
                        </div>
                        <div className="rounded-xl border border-[#2D1E15] bg-[#1D130D] p-3">
                          <div className="text-[10px] text-[#A8927E]">Analytics</div>
                          <div className="mt-0.5 font-semibold text-[#FAF4EC]">
                            Auto-Profiling
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    {flagship.liveUrl && (
                      <a
                        href={flagship.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#9E643A] to-[#C28656] px-4 py-3 text-xs sm:text-sm font-bold text-[#150D08] shadow-sm transition-all hover:brightness-110"
                      >
                        <span>Launch Live App</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    <a
                      href={flagship.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#4A3324] bg-[#241710] px-4 py-3 text-xs sm:text-sm font-semibold text-[#FAF4EC] transition-colors hover:border-[#B57B4C] hover:bg-[#2F1E15]"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>Source</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          </CameraZoomIn>
        )}

        {/* Project Cards Grid with Directional Fly-Ins */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => {
            const flyDirection =
              index % 3 === 0 ? "left" : index % 3 === 1 ? "up" : "right";
            const isLive = Boolean(project.liveUrl);

            return (
              <FlyIn
                key={`${activeCategory}-${project.id}`}
                direction={flyDirection}
                delay={Math.min(index * 0.07, 0.35)}
                distance={36}
                className="h-full"
              >
                <article className="group flex h-full flex-col justify-between rounded-2xl coffee-glass p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#8B5732] hover:bg-[#FFFDF9]/95 hover:shadow-[0_22px_45px_-16px_rgba(34,20,12,0.16)]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                          isLive
                            ? "border border-[#2E7D5B]/30 bg-[#E8F3EE] text-[#1F5C42]"
                            : "border border-[#CBB7A3] bg-[#F2E9DD] text-[#6E4427]"
                        }`}
                      >
                        {isLive ? (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#2E7D5B]" />
                        ) : (
                          <Layers className="h-3 w-3 text-[#7C4D2B]" />
                        )}
                        {project.badge}
                      </span>
                      <span className="font-mono text-[10px] font-medium text-[#876D5A]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold tracking-tight text-[#1A110B] transition-colors group-hover:text-[#6E4427]">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-serif text-sm italic text-[#7C4D2B]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#5A4536]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E5D9CA]">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#DFD1C1] bg-[#F7F0E6] px-2 py-0.5 font-mono text-[11px] font-medium text-[#4A3628]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2.5">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1E130D] px-3.5 py-2.5 text-xs font-semibold text-[#FAF4EC] transition-all hover:bg-[#362217]"
                        >
                          <span>Launch App</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#D19A6A]" />
                        </a>
                      ) : (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#CFC0AF] bg-[#F5ECE0] px-3.5 py-2.5 text-xs font-semibold text-[#1E130D] transition-all hover:border-[#7C4D2B] hover:bg-[#EDE0D0]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5 text-[#6E4427]" />
                          <span>View Architecture</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          title="View on GitHub"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4C3B2] bg-[#FDFAF6] text-[#2B1B12] transition-colors hover:border-[#7C4D2B] hover:bg-[#EFE5D8]"
                        >
                          <GitHubIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </FlyIn>
            );
          })}
        </div>
      </ScrollDollyContainer>
    </section>
  );
}
