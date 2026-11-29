"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Award, ExternalLink, X } from "lucide-react";

export interface CertificatePreview {
  url: string;
  title: string;
}

interface CertificateModalProps {
  certificate: CertificatePreview | null;
  onClose: () => void;
}

export default function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!certificate) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [certificate, onClose]);

  if (!mounted || !certificate) return null;

  const isPdf = certificate.url.toLowerCase().endsWith(".pdf");

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1A110B]/60 p-4 sm:p-6 backdrop-blur-[4px]"
    >
      <div className="flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C6B19C] bg-[#FDFAF6] shadow-[0_32px_70px_-16px_rgba(20,12,7,0.52)]">
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3D6C7] bg-[#FAF4EC] px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#B57B4C]/45 bg-[#1E130D] text-[#E6B58A]">
              <Award className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <div className="font-mono text-[10px] font-bold tracking-wider text-[#7C4D2B] uppercase">
                Verified Credential
              </div>
              <h3 className="truncate text-sm font-bold text-[#1A110B] sm:text-base">
                {certificate.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={certificate.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#B57B4C]/45 bg-[#1E130D] px-3 py-1.5 text-xs font-semibold text-[#FAF4EC] transition-colors hover:bg-[#322016]"
            >
              <span>Open Full View</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#D19A6A]" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D5C5B3] bg-[#F2E9DD] text-[#5A4536] transition-colors hover:bg-[#E7DAC9] hover:text-[#1A110B]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Certificate Viewer Stage */}
        <div className="flex max-h-[80vh] items-center justify-center overflow-auto bg-[#F3ECE2] p-3 sm:p-5">
          {isPdf ? (
            <iframe
              src={`${certificate.url}#view=FitH`}
              title={certificate.title}
              className="h-[70vh] w-full rounded-xl border border-[#D8C9B8] bg-white shadow-xs"
            />
          ) : (
            <img
              src={certificate.url}
              alt={certificate.title}
              className="max-h-[72vh] w-auto max-w-full rounded-xl border border-[#D8C9B8] bg-white object-contain shadow-sm"
            />
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
