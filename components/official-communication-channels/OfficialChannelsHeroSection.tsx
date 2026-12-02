import Image from "next/image";
import Link from "next/link";

export function OfficialChannelsHeroSection() {
  return (
    <section
      id="official-communication-channels-hero"
      className="relative w-full overflow-hidden bg-celtic py-20 lg:flex lg:min-h-[775px] lg:items-center lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/official-communication-channels/hero-official-communication-channels.webp"
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(35,70,58,0.95)_0%,rgba(35,70,58,0.72)_100%)]"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 lg:px-12">
        <div className="max-w-[830px]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 font-serif text-[13px] leading-[18.85px] tracking-[0.05em] text-[#D3A75A] uppercase">
              <li>
                <Link href="/" className="transition-colors hover:text-spring-wood">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/verification" className="transition-colors hover:text-spring-wood">
                  Verification
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Official Communication Channels</li>
            </ol>
          </nav>

          <h1 className="pt-4 font-serif text-[44px] leading-[1.05] text-spring-wood sm:text-[56px] sm:leading-[58.8px]">
            Official Communication Channels
          </h1>

          <p className="max-w-[800px] pt-6 font-serif text-xl leading-[29px] text-spring-wood/92">
            Use this page to understand the public communication channels that McLeod Family Office
            has confirmed. For sensitive matters, independently verify the sender and the requested
            action before you proceed.
          </p>

          <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-spring-wood/92">
            This directory is a read-only projection of our governed channel registry. It is not a
            staff directory, a social feed, or a guarantee that any individual instruction is
            authorized.
          </p>

          <div className="mt-10 max-w-[800px] border-l-2 border-[#D3A75A] pl-4">
            <p className="font-serif text-[15px] leading-[23.25px] text-spring-wood/92">
              McLeod Family Office is a private single-family office. It does not solicit
              third-party capital or offer investment products to the public.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-14">
            <Link
              href="/verification"
              className="flex min-h-[50px] items-center justify-center border border-[#D3A75A] bg-[#D3A75A] px-6 py-3 font-serif text-[17px] leading-[26.35px] text-dune transition-opacity hover:opacity-90"
            >
              Open the Verification Centre
            </Link>
            <Link
              href="/verification#verification-sequence"
              className="flex min-h-[50px] items-center justify-center border border-spring-wood px-6 py-3 font-serif text-[17px] leading-[26.35px] text-spring-wood transition-colors hover:bg-spring-wood/10"
            >
              Verify a Communication
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
