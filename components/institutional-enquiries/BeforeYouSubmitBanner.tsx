export function BeforeYouSubmitBanner() {
  return (
    <section aria-labelledby="before-you-submit-title">
      <div className="max-w-[860px] rounded-[2px] bg-[#6E2230] px-8 py-7">
        <h2
          id="before-you-submit-title"
          className="font-serif text-[20px] leading-[27.5px] text-[#D3A75A] sm:text-[22px]"
        >
          BEFORE YOU SUBMIT: DO NOT INCLUDE SENSITIVE DATA
        </h2>
        <p className="pt-2.5 font-serif text-[17px] leading-[26.35px] text-spring-wood">
          Do not include confidential financial details, identity documents, passwords, MFA codes,
          bank details, or payment instructions in this form. A secure exchange process can be
          arranged after appropriate verification.
        </p>
      </div>
    </section>
  );
}
