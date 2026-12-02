const channelLifecycleItems = [
  {
    term: "Unlisted messaging platforms",
    detail:
      "Do not assume that WhatsApp, Telegram, SMS, web chat or other direct-messaging accounts are official McLeod Family Office channels unless explicitly confirmed in the authoritative registry.",
  },
  {
    term: "Retired or suspended channels",
    detail:
      "When a domain, number or profile is retired or suspended, it is removed from public views immediately. Do not continue relying on cached or historical contact details if a channel is no longer listed.",
  },
  {
    term: "Operating headquarters",
    detail:
      "Our Sacramento and London operating headquarters addresses displayed in the footer are geographic presence disclosures only—not walk-in verification desks, callback routes or statutory registered offices.",
  },
];

export function UnlistedChangedRetiredSection() {
  return (
    <section
      id="unlisted-changed-retired-channels"
      aria-labelledby="unlisted-changed-retired-channels-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="unlisted-changed-retired-channels-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        03. Unlisted, Changed &amp; Retired Channels
      </h2>

      <dl className="max-w-[1000px] space-y-6 pt-8">
        {channelLifecycleItems.map((item) => (
          <div
            key={item.term}
            className="grid grid-cols-1 gap-2 border-b border-swirl pb-6 md:grid-cols-[minmax(0,322.66px)_minmax(0,1fr)] md:gap-8"
          >
            <dt className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
              {item.term}
            </dt>
            <dd className="font-serif text-[17px] leading-[26.35px] text-dune">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
