export function StopBeforeYouActBanner() {
  return (
    <section aria-labelledby="stop-before-you-act-title">
      <div className="max-w-[860px] rounded-[2px] bg-[#6E2230] px-8 py-7">
        <h2
          id="stop-before-you-act-title"
          className="font-serif text-[20px] leading-[27.5px] text-[#D3A75A] sm:text-[22px]"
        >
          STOP BEFORE YOU ACT
        </h2>
        <p className="pt-2.5 font-serif text-[17px] leading-[26.35px] text-spring-wood">
          Do not transfer money, share confidential information, follow an unfamiliar link, or use a
          callback number supplied only in the message being checked.
        </p>
      </div>
    </section>
  );
}
