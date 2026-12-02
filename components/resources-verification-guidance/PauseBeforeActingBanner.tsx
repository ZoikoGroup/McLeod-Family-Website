export function PauseBeforeActingBanner() {
  return (
    <section aria-labelledby="pause-before-acting-title">
      <div className="max-w-[860px] rounded-[2px] bg-[#6E2230] py-7 pr-6 pl-8">
        <h2
          id="pause-before-acting-title"
          className="font-serif text-[20px] leading-[27.5px] text-[#D3A75A] sm:text-[22px]"
        >
          PAUSE BEFORE ACTING ON SENSITIVE INSTRUCTIONS
        </h2>
        <p className="max-w-[777px] pt-2.5 font-serif text-[17px] leading-[26.35px] text-spring-wood">
          Do not act on new or changed bank details or payment instructions based solely on an
          email, message or attached document. Never share passwords, MFA codes or recovery codes.
        </p>
      </div>
    </section>
  );
}
