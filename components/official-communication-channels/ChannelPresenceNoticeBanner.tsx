export function ChannelPresenceNoticeBanner() {
  return (
    <section aria-labelledby="channel-presence-notice-title">
      <div className="max-w-[860px] rounded-[2px] bg-[#6E2230] px-8 py-7">
        <h2
          id="channel-presence-notice-title"
          className="font-serif text-[20px] leading-[27.5px] text-[#D3A75A] sm:text-[22px]"
        >
          CHANNEL PRESENCE IS NOT TRANSACTION AUTHORIZATION
        </h2>
        <p className="pt-2.5 font-serif text-[17px] leading-[26.35px] text-spring-wood">
          A listed domain, telephone number, or social profile does not by itself make a particular
          message, request, or payment instruction authentic or authorized.
        </p>
      </div>
    </section>
  );
}
