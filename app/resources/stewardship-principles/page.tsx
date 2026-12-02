import type { Metadata } from "next";
import Image from "next/image";
import {
  InstitutionalBoundariesSection,
  SixStewardshipPrinciplesSection,
  StewardshipPrinciplesHeroSection,
  VerifyBeforeYouActSection,
} from "@/components/resources-stewardship-principles";

export const metadata: Metadata = {
  title: "Stewardship Principles | McLeod Family Office",
  description:
    "Six stewardship principles and institutional coordination boundaries guiding McLeod Family Office across enterprise oversight, patient capital, authority, and generational continuity.",
};

export default function StewardshipPrinciplesPage() {
  return (
    <>
      <StewardshipPrinciplesHeroSection />
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-48 lg:px-12">
        <SixStewardshipPrinciplesSection />

        <figure className="pt-24">
          <Image
            src="/images/resources-stewardship-principles/institutional-oversight-planning.webp"
            alt="Disciplined institutional oversight and long-horizon planning"
            width={1184}
            height={496}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/496] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <InstitutionalBoundariesSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/resources-stewardship-principles/generational-continuity-architecture.webp"
            alt="Enduring architectural structure symbolizing generational continuity"
            width={1184}
            height={513}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/513] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <VerifyBeforeYouActSection />
        </div>
      </div>
    </>
  );
}
