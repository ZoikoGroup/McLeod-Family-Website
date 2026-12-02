import type { Metadata } from "next";
import Image from "next/image";
import {
  ChangedDetailsFallbackSection,
  ChannelIndicatorsLimitsSection,
  ChannelPresenceNoticeBanner,
  GovernedChannelCategoriesSection,
  OfficialChannelsHeroSection,
  UnlistedChangedRetiredSection,
} from "@/components/official-communication-channels";

export const metadata: Metadata = {
  title: "Official Communication Channels | McLeod Family Office",
  description:
    "Read-only directory of governed public communication channel categories confirmed by McLeod Family Office, alongside indicator limitations and safe fallback protocols.",
};

export default function OfficialCommunicationChannelsPage() {
  return (
    <>
      <OfficialChannelsHeroSection />
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-48 lg:px-12">
        <ChannelPresenceNoticeBanner />

        <div className="pt-12">
          <GovernedChannelCategoriesSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/official-communication-channels/governed-channels-team-review.webp"
            alt="Institutional team reviewing governed communication channels"
            width={1184}
            height={580}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/580] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <ChannelIndicatorsLimitsSection />
        </div>

        <div className="pt-24">
          <UnlistedChangedRetiredSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/official-communication-channels/institutional-office-environment.webp"
            alt="Clean modern institutional office environment"
            width={1184}
            height={566}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/566] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <ChangedDetailsFallbackSection />
        </div>
      </div>
    </>
  );
}
