"use client";

import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useRef, useState } from "react";

const MAX_MESSAGE_LENGTH = 2000;

const enquiryCategories = [
  { value: "legal", label: "Legal" },
  { value: "banking", label: "Banking" },
  { value: "corporate-governance", label: "Corporate & Governance" },
  { value: "professional-administrative", label: "Professional & Administrative" },
];

type FieldErrors = {
  name?: string;
  workEmail?: string;
  category?: string;
  message?: string;
};

const fieldClass =
  "h-[45px] w-full rounded-[2px] border border-swirl bg-white px-4 font-serif text-[16px] text-dune placeholder:text-[#5C5952]/70 focus:border-te-papa-green focus:outline-2 focus:outline-offset-2 focus:outline-te-papa-green";

export function InstitutionalEnquiryFormSection() {
  const [name, setName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!name.trim()) {
      next.name = "Please enter your name.";
    }
    if (!workEmail.trim()) {
      next.workEmail = "Please enter your work email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      next.workEmail = "Please enter a valid work email address.";
    }
    if (!category) {
      next.category = "Please select an enquiry category.";
    }
    if (!message.trim()) {
      next.message = "Please enter a brief plain-text message.";
    } else if (message.length > MAX_MESSAGE_LENGTH) {
      next.message = `Message must be ${MAX_MESSAGE_LENGTH.toLocaleString()} characters or fewer.`;
    }
    return next;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.workEmail) emailRef.current?.focus();
      else if (nextErrors.category) categoryRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setSubmitted(true);
    requestAnimationFrame(() => confirmationRef.current?.focus());
  }

  function handleReset() {
    setSubmitted(false);
    setName("");
    setWorkEmail("");
    setOrganization("");
    setCategory("");
    setMessage("");
    setErrors({});
  }

  return (
    <section
      id="institutional-enquiry-form"
      aria-labelledby="institutional-enquiry-form-title"
      className="scroll-mt-28 border-t border-swirl pt-6"
    >
      <h2
        id="institutional-enquiry-form-title"
        className="font-serif text-[34px] leading-[1.1] text-te-papa-green sm:text-[40px] sm:leading-[44px]"
      >
        Institutional Enquiry Form
      </h2>

      <p className="max-w-[800px] pt-6 font-serif text-[17px] leading-[26.35px] text-dune">
        Provide minimal initial context so your enquiry can be routed to the appropriate function.
        No file attachments are accepted at first contact.
      </p>

      <div className="pt-8">
        <div className="max-w-[860px] border border-swirl bg-[#FAF8F4] p-6 sm:p-10">
          {submitted ? (
            <div
              ref={confirmationRef}
              tabIndex={-1}
              role="status"
              aria-live="polite"
              className="border-l-2 border-te-papa-green bg-spring-wood p-6 focus:outline-2 focus:outline-offset-2 focus:outline-te-papa-green"
            >
              <h3 className="font-serif text-[22px] leading-[27.5px] text-te-papa-green">
                Enquiry Recorded
              </h3>
              <p className="pt-2.5 font-serif text-[17px] leading-[26.35px] text-dune">
                Your non-sensitive institutional enquiry has been prepared for routing. Please do
                not transmit confidential documents or payment instructions unless an independently
                verified secure channel has been established.
              </p>
              <div className="pt-5">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[45px] cursor-pointer items-center justify-center border border-te-papa-green bg-transparent px-5 py-2.5 font-serif text-[16px] text-te-papa-green transition-colors hover:bg-te-papa-green hover:text-spring-wood"
                >
                  Submit another enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate aria-labelledby="institutional-enquiry-form-title">
              <div className="grid grid-cols-1 gap-6 pb-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block pb-2 font-serif text-[16px] leading-[24.8px] text-dune"
                  >
                    Name{" "}
                    <span aria-hidden="true" className="text-[#6E2230]">
                      *
                    </span>
                  </label>
                  <input
                    ref={nameRef}
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "enquiry-name-error" : undefined}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    className={fieldClass}
                  />
                  {errors.name && (
                    <p
                      id="enquiry-name-error"
                      role="alert"
                      className="pt-1.5 font-serif text-[14px] leading-[21.7px] text-[#6E2230]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-work-email"
                    className="block pb-2 font-serif text-[16px] leading-[24.8px] text-dune"
                  >
                    Work email{" "}
                    <span aria-hidden="true" className="text-[#6E2230]">
                      *
                    </span>
                  </label>
                  <input
                    ref={emailRef}
                    id="enquiry-work-email"
                    name="workEmail"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={workEmail}
                    aria-invalid={errors.workEmail ? "true" : undefined}
                    aria-describedby={errors.workEmail ? "enquiry-work-email-error" : undefined}
                    onChange={(e) => {
                      setWorkEmail(e.target.value);
                      if (errors.workEmail) {
                        setErrors((prev) => ({ ...prev, workEmail: undefined }));
                      }
                    }}
                    className={fieldClass}
                  />
                  {errors.workEmail && (
                    <p
                      id="enquiry-work-email-error"
                      role="alert"
                      className="pt-1.5 font-serif text-[14px] leading-[21.7px] text-[#6E2230]"
                    >
                      {errors.workEmail}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 pb-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-organization"
                    className="block pb-2 font-serif text-[16px] leading-[24.8px] text-dune"
                  >
                    Organization{" "}
                    <span className="text-[14px] leading-[21.7px] text-te-papa-green">
                      (Optional)
                    </span>
                  </label>
                  <input
                    id="enquiry-organization"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-category"
                    className="block pb-2 font-serif text-[16px] leading-[24.8px] text-dune"
                  >
                    Enquiry category{" "}
                    <span aria-hidden="true" className="text-[#6E2230]">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      ref={categoryRef}
                      id="enquiry-category"
                      name="category"
                      required
                      value={category}
                      aria-invalid={errors.category ? "true" : undefined}
                      aria-describedby={errors.category ? "enquiry-category-error" : undefined}
                      onChange={(e) => {
                        setCategory(e.target.value);
                        if (errors.category) {
                          setErrors((prev) => ({ ...prev, category: undefined }));
                        }
                      }}
                      className="h-[45px] w-full appearance-none rounded-[2px] border border-swirl bg-white pr-10 pl-[19px] font-serif text-[16px] text-dune focus:border-te-papa-green focus:outline-2 focus:outline-offset-2 focus:outline-te-papa-green"
                    >
                      <option value="" disabled>
                        Select a category...
                      </option>
                      {enquiryCategories.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                    <Image
                      src="/images/institutional-enquiries/select-chevron.svg"
                      alt=""
                      width={10}
                      height={6}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2"
                    />
                  </div>
                  {errors.category && (
                    <p
                      id="enquiry-category-error"
                      role="alert"
                      className="pt-1.5 font-serif text-[14px] leading-[21.7px] text-[#6E2230]"
                    >
                      {errors.category}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block font-serif text-[16px] leading-[24.8px] text-dune"
                >
                  Message{" "}
                  <span aria-hidden="true" className="text-[#6E2230]">
                    *
                  </span>
                </label>
                <p
                  id="enquiry-message-help"
                  className="py-2 font-serif text-[14px] leading-[21.7px] text-[#5C5952]"
                >
                  Plain text only (maximum 2,000 characters). Do not include passwords, codes, bank
                  details, or confidential records.
                </p>
                <textarea
                  ref={messageRef}
                  id="enquiry-message"
                  name="message"
                  required
                  rows={5}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={message}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={`enquiry-message-help enquiry-message-count${
                    errors.message ? " enquiry-message-error" : ""
                  }`}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  className="min-h-[150px] w-full resize-y rounded-[2px] border border-swirl bg-white p-4 font-serif text-[16px] leading-[24.8px] text-dune focus:border-te-papa-green focus:outline-2 focus:outline-offset-2 focus:outline-te-papa-green"
                />
                <div className="flex items-start justify-between gap-4 pt-1.5">
                  <div>
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        role="alert"
                        className="font-serif text-[14px] leading-[21.7px] text-[#6E2230]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>
                  <p
                    id="enquiry-message-count"
                    className="shrink-0 font-serif text-[14px] leading-[21.7px] text-[#5C5952]"
                  >
                    {message.length.toLocaleString()} / 2,000 characters
                  </p>
                </div>
              </div>

              <div className="my-6 border-t border-swirl pt-[18px]">
                <p className="font-serif text-[15px] leading-[23.25px] text-dune">
                  Information submitted here is used only to review and respond to your
                  institutional enquiry in accordance with our{" "}
                  <Link
                    href="/legal/privacy-notice"
                    className="text-te-papa-green underline underline-offset-4 transition-opacity hover:opacity-80"
                  >
                    Privacy Notice
                  </Link>
                  . Submitting this form does not establish a client relationship, constitute legal
                  service of process, or authorize any financial instruction.
                </p>
              </div>

              <div>
                <button
                  type="submit"
                  className="inline-flex min-h-[50.5px] cursor-pointer items-center justify-center border border-te-papa-green bg-te-papa-green px-[25px] py-3 font-serif text-[17px] leading-[26.35px] text-spring-wood transition-opacity hover:opacity-90"
                >
                  Submit enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
