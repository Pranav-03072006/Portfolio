"use client";

import { useState } from "react";
import { Terminal } from "lucide-react";
import { profileData, skillGroups } from "@/data/portfolioData";
import {
  CameraZoomIn,
  FlyIn,
  ScrollDollyContainer,
  SectionHeader,
} from "@/components/ui/MotionPrimitives";

const TERMINAL_TABS = [
  {
    id: "whoami",
    cmd: "pranav --profile",
    lines: [
      `name        : "${profileData.name}"`,
      `degree      : "B.Tech CSE @ Medi-Caps University (2024 - 2028)"`,
      `location    : "Indore, Madhya Pradesh, India"`,
      `internships : 4 completed + Python/Django Training`,
      `status      : "Available for Software Engineering Opportunities"`,
    ],
  },
  {
    id: "stack",
    cmd: "stack --production",
    lines: [
      `enterprise  : ["Java", "Spring Boot", "Spring MVC", "Hibernate", "SOA"]`,
      `web_runtime : ["React.js", "Next.js", "Angular.js", "Node.js", "Express"]`,
      `python_ai   : ["FastAPI", "Django", "PyTorch", "TensorFlow", "Pandas"]`,
      `data_infra  : ["MySQL", "MongoDB", "Oracle", "SQLite", "Docker"]`,
      `concepts    : ["DSA (300+)", "OOP", "MVC", "LLMs", "RAG", "Agile"]`,
    ],
  },
  {
    id: "dsa",
    cmd: "leetcode --verify",
    lines: [
      `handle      : "@pranavssharma"`,
      `solved      : "300+ Questions on LeetCode & CodeChef"`,
      `hackathons  : ["SIH 2026 Finalist", "BGI Hackathon 2026 Grand Finalist"]`,
      `merit_rank  : "AIR 3651 — IMUCET 2024"`,
      `url         : "https://leetcode.com/u/pranavssharma/"`,
    ],
  },
] as const;

export default function ArsenalSection() {
  const [activeTab, setActiveTab] = useState<(typeof TERMINAL_TABS)[number]["id"]>(
    "whoami"
  );

  const activeTerminal =
    TERMINAL_TABS.find((t) => t.id === activeTab) ?? TERMINAL_TABS[0];

  return (
    <section
      id="arsenal"
      className="relative z-10 border-t border-[#D8C9B8]/80 bg-transparent py-24 sm:py-28 overflow-x-clip"
    >
      <ScrollDollyContainer className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="{ 03 / TECHNICAL ARSENAL }"
          titleFirst="Full-Spectrum Stack &"
          titleItalic="Engineering Craft"
          subtitle="Bridging strongly-typed Java enterprise back-ends with modern React/Next.js interfaces and Python AI/data pipelines."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Interactive Espresso Terminal */}
          <FlyIn direction="left" distance={48} className="lg:col-span-5">
            <div className="espresso-surface overflow-hidden rounded-2xl text-[#FAF4EC]">
              {/* Window Top Bar */}
              <div className="flex items-center justify-between border-b border-[#38251A] bg-[#140C08] px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#B85D43]" />
                  <span className="h-3 w-3 rounded-full bg-[#C89B55]" />
                  <span className="h-3 w-3 rounded-full bg-[#4E9A74]" />
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#B8A28E]">
                  <Terminal className="h-3.5 w-3.5 text-[#C88A55]" />
                  <span>pranav@sharmaji-dev ~ zsh</span>
                </div>
                <span className="font-mono text-[10px] text-[#7D6654]">v2026</span>
              </div>

              {/* Interactive Command Selector */}
              <div className="flex flex-wrap gap-1.5 border-b border-[#2E1E15] bg-[#1B110B] px-4 py-2.5">
                {TERMINAL_TABS.map((tab) => {
                  const selected = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      suppressHydrationWarning
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] transition-colors ${
                        selected
                          ? "border border-[#B57B4C]/55 bg-[#311F15] text-[#F8E5D2]"
                          : "text-[#A7917D] hover:bg-[#25170F] hover:text-[#FAF4EC]"
                      }`}
                    >
                      $ {tab.cmd}
                    </button>
                  );
                })}
              </div>

              {/* Terminal Body */}
              <div className="p-5 sm:p-6 font-mono text-xs leading-relaxed">
                <div className="flex items-center gap-2 text-[#D19A6A]">
                  <span>&gt;</span>
                  <span className="font-semibold text-[#FAF4EC]">
                    {activeTerminal.cmd}
                  </span>
                </div>

                <div className="mt-4 space-y-2 border-l-2 border-[#472F20] pl-3.5">
                  {activeTerminal.lines.map((line) => (
                    <div key={line} className="text-[#E3D5C7] break-words">
                      {line}
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-[#342318] bg-[#140C08]/85 p-3.5 text-[11px] text-[#C5B2A0]">
                  <span className="font-semibold text-[#E2AC7F]">
                    Engineering Philosophy:
                  </span>{" "}
                  Write clean, debuggable architectures first—pair transactional SQL/ORM integrity with responsive, low-latency user interfaces.
                </div>
              </div>
            </div>
          </FlyIn>

          {/* Right Structured Domain Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillGroups.map((group, idx) => (
              <CameraZoomIn
                key={group.id}
                delay={idx * 0.07}
                className={idx === skillGroups.length - 1 ? "sm:col-span-2" : ""}
              >
                <div className="h-full rounded-2xl coffee-glass p-5 sm:p-6 transition-all duration-300 hover:border-[#8B5732] hover:bg-[#FFFDF9]/95">
                  <div className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#8B5732] uppercase">
                    {group.code}
                  </div>
                  <h3 className="mt-1.5 text-lg font-extrabold tracking-tight text-[#1A110B]">
                    {group.domain}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#644D3D]">
                    {group.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#DCD0C2] bg-[#F7F0E7] px-2.5 py-1 font-mono text-[11px] font-medium text-[#2E1E14] transition-colors hover:border-[#8B5732] hover:bg-[#EFE4D6]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </CameraZoomIn>
            ))}
          </div>
        </div>
      </ScrollDollyContainer>
    </section>
  );
}
