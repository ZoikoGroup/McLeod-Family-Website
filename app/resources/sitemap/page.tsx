import type { Metadata } from "next";
import Image from "next/image";
import {
  DirectoryDiscoverySection,
  DisclosureBoundariesSection,
  PublicDirectorySection,
  SitemapHeroSection,
} from "@/components/resources-sitemap";

export const metadata: Metadata = {
  title: "Sitemap | McLeod Family Office",
  description:
    "Find the public pages of McLeod Family Office, including institutional information, stewardship, governance, verification guidance, and legal notices.",
};

export default function SitemapPage() {
  return (
    <>
      <SitemapHeroSection />
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-40 lg:px-12">
        <PublicDirectorySection />

        <figure className="pt-24">
          <Image
            src="/images/resources-sitemap/structured-institutional-archive.webp"
            alt="Structured institutional archive and public directory"
            width={1184}
            height={491}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/491] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <DirectoryDiscoverySection />
        </div>

        <div className="pt-24">
          <DisclosureBoundariesSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/resources-sitemap/calm-institutional-office.webp"
            alt="Calm modern institutional office environment"
            width={1184}
            height={654}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/654] w-full rounded-[2px] object-cover"
          />
        </figure>
      </div>
    </>
  );
}
