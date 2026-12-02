import type { Metadata } from "next";
import Image from "next/image";
import {
  InstitutionalBoundaryRoutesSection,
  RequestCategoryGuidanceSection,
  StopBeforeYouActBanner,
  SuspectedImpersonationFallbackSection,
  TechnicalVisualSignalsSection,
  VerificationSequenceSection,
  VerifyCommunicationHeroSection,
} from "@/components/verification";

export const metadata: Metadata = {
  title: "Verify a Communication | McLeod Family Office",
  description:
    "Independent verification sequence, request-category guidance, and safe fallback protocols for checking communications claiming to represent McLeod Family Office.",
};

export default function VerificationPage() {
  return (
    <>
      <VerifyCommunicationHeroSection />
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-48 lg:px-12">
        <StopBeforeYouActBanner />

        <div className="pt-12">
          <VerificationSequenceSection />
        </div>

        <div className="pt-24">
          <RequestCategoryGuidanceSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/verification/independent-communication-verification.webp"
            alt="Professional independently verifying an institutional communication"
            width={1184}
            height={623}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/623] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <TechnicalVisualSignalsSection />
        </div>

        <div className="pt-24">
          <SuspectedImpersonationFallbackSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/verification/official-channels-review.webp"
            alt="Institutional review of official communication channels"
            width={1184}
            height={646}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/646] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <InstitutionalBoundaryRoutesSection />
        </div>
      </div>
    </>
  );
}
