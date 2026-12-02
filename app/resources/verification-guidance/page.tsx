import type { Metadata } from "next";
import Image from "next/image";
import {
  AuthoritativeRecordsSection,
  CallbackChecklistSection,
  HowToVerifySection,
  PauseBeforeActingBanner,
  SuspectedImpersonationSection,
  TechnicalSignalsSection,
  VerificationGuidanceHeroSection,
  WarningSignsSection,
} from "@/components/resources-verification-guidance";

export const metadata: Metadata = {
  title: "Verification Guidance | McLeod Family Office",
  description:
    "Instructional safety guide on verifying communications claiming to be from McLeod Family Office, recognizing warning signs, and confirming sensitive requests independently.",
};

export default function VerificationGuidancePage() {
  return (
    <>
      <VerificationGuidanceHeroSection />
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-40 lg:px-12">
        <PauseBeforeActingBanner />

        <div className="pt-12">
          <HowToVerifySection />
        </div>

        <div className="pt-24">
          <WarningSignsSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/resources-verification-guidance/independent-verification-review.webp"
            alt="Independent verification and counterparty review"
            width={1184}
            height={544}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/544] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <TechnicalSignalsSection />
        </div>

        <div className="pt-24">
          <CallbackChecklistSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/resources-verification-guidance/security-escalation-support.webp"
            alt="Institutional security escalation and support"
            width={1184}
            height={542}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/542] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <SuspectedImpersonationSection />
        </div>

        <div className="pt-24">
          <AuthoritativeRecordsSection />
        </div>
      </div>
    </>
  );
}
