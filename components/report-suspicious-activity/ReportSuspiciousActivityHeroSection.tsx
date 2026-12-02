import Image from "next/image";
import Link from "next/link";

export default function ReportSuspiciousActivityHeroSection() {
  return (
    <section
      id="report-suspicious-activity-hero"
      aria-label="Report Suspicious Activity Hero"
      className="relative w-full overflow-hidden bg-[#23463a] min-h-[813px] flex items-start"
    >
      {/* Background Image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/report/1.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Linear Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(35, 70, 58, 0.95) 0%, rgba(35, 70, 58, 0.7) 100%)",
        }}
      />

      {/* Content Container */}
      <div className="relative mx-auto w-full max-w-[1280px] px-6 pt-[120px] pb-20 lg:px-12 lg:pb-24">
        {/* Breadcrumb / Eyebrow */}
        <div className="pb-4">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 font-serif text-[13px] leading-[19px] tracking-[0.05em] uppercase text-[#d3a75a]">
              <li>
                <Link href="/" className="hover:underline">
                  HOME
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/contact" className="hover:underline">
                  CONTACT
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#f4f1ea]/80">
                REPORT SUSPICIOUS ACTIVITY
              </li>
            </ol>
          </nav>
        </div>

        {/* Heading 1 */}
        <div className="pb-6">
          <h1 className="font-serif text-[40px] leading-[44px] sm:text-[56px] sm:leading-[59px] text-[#f4f1ea]">
            Report Suspicious Activity
          </h1>
        </div>

        {/* Lead Paragraph */}
        <div className="pb-6">
          <p className="font-serif text-[20px] leading-[29px] text-[#f4f1ea]/90 max-w-[800px]">
            If a message or request claiming to be from McLeod Family Office
            seems suspicious, do not act
            <br className="hidden lg:inline" /> on it until you have
            independently verified the source.
          </p>
        </div>

        {/* Supporting Paragraph */}
        <div className="pb-6">
          <p className="font-serif text-[17px] leading-[26.35px] text-[#f4f1ea]/90 max-w-[800px]">
            This page prioritizes immediate public safety—helping you stop
            unsafe actions and locate independently
            <br className="hidden lg:inline" /> verified channels. Online report
            submission is conditional on confirmed operational intake.
          </p>
        </div>

        {/* Callout */}
        <div className="pt-4 pb-6">
          <div className="max-w-[800px] border-l-2 border-[#d3a75a] pl-4">
            <p className="font-serif text-[17px] leading-[26.35px] text-[#f4f1ea]/90">
              A private family office stewarding capital and legacy across
              generations.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-8">
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/verification"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#d3a75a] bg-[#d3a75a] px-6 py-3 font-serif text-[17px] leading-[26.35px] text-[#34322e] transition-opacity hover:opacity-90"
            >
              Open the Verification Centre
            </Link>
            <Link
              href="/verification/verify-communication"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#f4f1ea] bg-transparent px-6 py-3 font-serif text-[17px] leading-[26.35px] text-[#f4f1ea] transition-colors hover:bg-white/10"
            >
              Verify a Communication
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
