"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  GraduationCap,
  Trophy,
} from "lucide-react";
import {
  achievementsData,
  certificationsData,
  educationData,
} from "@/data/portfolioData";
import CertificateModal, {
  type CertificatePreview,
} from "@/components/ui/CertificateModal";
import {
  CameraZoomIn,
  FlyIn,
  ScrollDollyContainer,
  SectionHeader,
} from "@/components/ui/MotionPrimitives";

export default function CredentialsSection() {
  const [activeCertificate, setActiveCertificate] =
    useState<CertificatePreview | null>(null);

  return (
    <section
      id="credentials"
      className="relative z-10 border-t border-[#D8C9B8]/80 bg-[#FAF5EE]/45 py-24 sm:py-28 overflow-x-clip"
    >
      <ScrollDollyContainer className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="* 04 / CREDENTIALS & PROOF *"
          titleFirst="Hackathons, Certifications &"
          titleItalic="Academic Foundation"
          subtitle="Verified national hackathon finalist honors, global cloud & AI credentials, and Computer Science engineering education."
        />

        {/* Standout Hackathon & Competitive Wins */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievementsData.map((item, idx) => {
            const CardWrapper = item.link ? "a" : "div";
            const wrapperProps = item.link
              ? {
                  href: item.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <FlyIn
                key={item.id}
                direction={idx < 2 ? "left" : "right"}
                delay={idx * 0.08}
                distance={36}
                className="h-full"
              >
                <CardWrapper
                  {...wrapperProps}
                  className="group flex h-full flex-col justify-between rounded-2xl coffee-glass p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5732] hover:bg-[#FFFDF9]/95"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#D4C1AE] bg-[#1E130D] text-[#E6B58A]">
                        <Trophy className="h-4 w-4" />
                      </span>
                      {item.link && (
                        <ArrowUpRight className="h-4 w-4 text-[#8B5732] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      )}
                    </div>

                    <div className="mt-4 inline-block rounded-md bg-[#EFE4D6] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#6E4427] uppercase">
                      {item.badge}
                    </div>

                    <h3 className="mt-2.5 text-base font-extrabold tracking-tight text-[#1A110B] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#7C4D2B]">
                      {item.organization}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5A4536]">
                      {item.description}
                    </p>
                  </div>

                  {item.certificateUrl && (
                    <div className="mt-4 border-t border-[#E6D9CA] pt-3">
                      <button
                        suppressHydrationWarning
                        type="button"
                        onClick={() =>
                          setActiveCertificate({
                            url: item.certificateUrl!,
                            title:
                              item.certificateTitle ??
                              `${item.title} Certificate`,
                          })
                        }
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#B57B4C]/45 bg-[#1E130D] px-3.5 py-2 text-xs font-semibold text-[#FAF4EC] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#322016]"
                      >
                        <Award className="h-3.5 w-3.5 text-[#D19A6A]" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  )}
                </CardWrapper>
              </FlyIn>
            );
          })}
        </div>

        {/* Industry Certifications + B.Tech Education */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Certifications Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {certificationsData.map((cert, idx) => (
              <CameraZoomIn
                key={cert.id}
                delay={idx * 0.07}
                className={
                  certificationsData.length % 2 === 1 &&
                  idx === certificationsData.length - 1
                    ? "sm:col-span-2"
                    : ""
                }
              >
                <div className="flex h-full flex-col justify-between rounded-2xl coffee-glass p-5 transition-all hover:border-[#8B5732]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold tracking-wider text-[#7C4D2B] uppercase">
                        {cert.tag}
                      </span>
                      <BadgeCheck className="h-4 w-4 text-[#8B5732]" />
                    </div>
                    <div className="mt-2 text-xs font-bold uppercase tracking-wider text-[#8C7360]">
                      {cert.issuer}
                    </div>
                    <h4 className="mt-1 text-sm font-bold leading-snug text-[#1A110B] sm:text-base">
                      {cert.title}
                    </h4>
                  </div>

                  {cert.certificateUrl && (
                    <div className="mt-4 border-t border-[#E6D9CA] pt-3">
                      <button
                        suppressHydrationWarning
                        type="button"
                        onClick={() =>
                          setActiveCertificate({
                            url: cert.certificateUrl!,
                            title: cert.certificateTitle ?? cert.title,
                          })
                        }
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#B57B4C]/45 bg-[#1E130D] px-3.5 py-2 text-xs font-semibold text-[#FAF4EC] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#322016]"
                      >
                        <Award className="h-3.5 w-3.5 text-[#D19A6A]" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  )}
                </div>
              </CameraZoomIn>
            ))}
          </div>

          {/* Education Espresso Card */}
          <CameraZoomIn delay={0.18} className="lg:col-span-5">
            <div className="espresso-surface flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7 text-[#FAF4EC]">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#B57B4C]/45 bg-[#2B1C13] px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#E6B58A] uppercase">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Education
                  </span>
                  <Award className="h-5 w-5 text-[#C88A55]" />
                </div>

                <h3 className="mt-5 text-xl font-extrabold tracking-tight text-[#FAF4EC] sm:text-2xl">
                  {educationData.institution}
                </h3>
                <p className="mt-1.5 font-serif text-base italic text-[#DFB895]">
                  {educationData.degree}
                </p>
                <div className="mt-3 inline-block rounded-lg border border-[#3E2A1D] bg-[#170F0A] px-3 py-1 font-mono text-xs text-[#D5C3B3]">
                  {educationData.period}
                </div>
              </div>

              <p className="mt-6 border-t border-[#342318] pt-4 text-xs leading-relaxed text-[#CDBBA9] sm:text-sm">
                <span className="font-semibold text-[#FAF4EC]">Core Focus: </span>
                {educationData.focus}
              </p>
            </div>
          </CameraZoomIn>
        </div>
      </ScrollDollyContainer>

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </section>
  );
}
