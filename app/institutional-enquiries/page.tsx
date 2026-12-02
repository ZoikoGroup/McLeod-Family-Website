import type { Metadata } from "next";
import Image from "next/image";
import {
  BeforeYouSubmitBanner,
  ContactOfficeHeroSection,
  EnquiryCategoriesScopeSection,
  InstitutionalEnquiryFormSection,
  SuspiciousCommunicationGuidanceSection,
} from "@/components/institutional-enquiries";

export const metadata: Metadata = {
  title: "Contact the Office | McLeod Family Office",
  description:
    "Contact McLeod Family Office for legal, banking, corporate, governance, professional, or administrative enquiries through our official non-sensitive institutional enquiry route.",
};

export default function InstitutionalEnquiriesPage() {
  return (
    <>
      <ContactOfficeHeroSection />
      <div className="mx-auto w-full max-w-[1280px] px-6 pt-24 pb-40 lg:px-12">
        <BeforeYouSubmitBanner />

        <div className="pt-12">
          <InstitutionalEnquiryFormSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/institutional-enquiries/institutional-correspondence-review.webp"
            alt="Institutional correspondence and enquiry review"
            width={1184}
            height={559}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/559] w-full rounded-[2px] object-cover"
          />
        </figure>

        <div className="pt-16">
          <EnquiryCategoriesScopeSection />
        </div>

        <div className="pt-24">
          <SuspiciousCommunicationGuidanceSection />
        </div>

        <figure className="pt-24">
          <Image
            src="/images/institutional-enquiries/quiet-institutional-office-interior.webp"
            alt="Quiet institutional office interior"
            width={1184}
            height={642}
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="aspect-[1184/642] w-full rounded-[2px] object-cover"
          />
        </figure>
      </div>
    </>
  );
}
