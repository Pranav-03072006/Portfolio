"use client";

import { useState } from "react";
import { Award, Briefcase, Calendar, MapPin, TrendingUp } from "lucide-react";
import { journeyData } from "@/data/portfolioData";
import CertificateModal, {
  type CertificatePreview,
} from "@/components/ui/CertificateModal";
import {
  FlyIn,
  ScrollDollyContainer,
  SectionHeader,
} from "@/components/ui/MotionPrimitives";

export default function ExperienceSection() {
  const [activeCertificate, setActiveCertificate] =
    useState<CertificatePreview | null>(null);

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-[#D8C9B8]/80 bg-[#FAF5EE]/45 py-24 sm:py-28 overflow-x-clip"
    >
      <ScrollDollyContainer className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="[ 02 / EXPERIENCE ]"
          titleFirst="Industry Internships &"
          titleItalic="Industrial Training"
          subtitle="Four software engineering internships and Python/Django industrial training delivering full-stack enterprise Java, MERN, MEAN, and Django systems."
        />

        <div className="relative ml-2 sm:ml-6 border-l-2 border-[#CBB7A3] pl-6 sm:pl-10 space-y-10">
          {journeyData.map((item, idx) => (
            <FlyIn
              key={item.id}
              direction={idx % 2 === 0 ? "right" : "left"}
              delay={idx * 0.1}
              distance={42}
              className="relative"
            >
              {/* Timeline Espresso Node */}
              <span
                aria-hidden="true"
                className="absolute -left-[33px] sm:-left-[49px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAF5EE] bg-[#1E130D] ring-4 ring-[#D9C7B5]/70"
              />

              <article className="rounded-2xl coffee-glass p-6 sm:p-8 transition-all duration-300 hover:border-[#8B5732] hover:bg-[#FFFDF9]/95">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#7C4D2B]">
                      <Briefcase className="h-3.5 w-3.5 text-[#9E643A]" />
                      <span>{item.company}</span>
                    </div>
                    <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[#1A110B] sm:text-2xl">
                      {item.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B57B4C]/40 bg-[#1E130D] px-3 py-1 font-mono text-[11px] font-semibold text-[#F5DFC9]">
                      <TrendingUp className="h-3 w-3 text-[#D19A6A]" />
                      {item.impactMetric}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[11px] text-[#6E5645]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#8B5732]" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#8B5732]" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#4D3A2D]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B5732]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-4 border-t border-[#E6D9CA] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#DCCCBF] bg-[#F6EFE6] px-2.5 py-1 font-mono text-[11px] font-medium text-[#3D2B1F]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {item.certificateUrl && (
                    <button
                      suppressHydrationWarning
                      type="button"
                      onClick={() =>
                        setActiveCertificate({
                          url: item.certificateUrl!,
                          title:
                            item.certificateTitle ??
                            `${item.company} — ${item.role} Certificate`,
                        })
                      }
                      className="inline-flex shrink-0 items-center justify-center gap-1.5 self-start sm:self-auto rounded-xl border border-[#B57B4C]/45 bg-[#1E130D] px-4 py-2 text-xs font-semibold text-[#FAF4EC] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#322016]"
                    >
                      <Award className="h-3.5 w-3.5 text-[#D19A6A]" />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>
              </article>
            </FlyIn>
          ))}
        </div>
      </ScrollDollyContainer>

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
