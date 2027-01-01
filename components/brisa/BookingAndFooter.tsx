'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, Droplets, RotateCcw } from 'lucide-react';
import {
  buildQuoteConfirmation,
  EMPTY_QUOTE_FORM,
  validateQuoteForm,
  type QuoteFormValues,
  type QuoteValidationErrors,
} from '@/lib/quote';
import {
  BOOKING_OPTIONS,
  OFFER_OPTIONS,
  SERVICE_CARDS,
  SERVICE_TOWNS,
  SITE_INFO,
} from '@/lib/site-data';

interface BookingAndFooterProps {
  selectedService: string;
  selectedOffer: string;
  onServiceChange: (value: string) => void;
  onOfferChange: (value: string) => void;
}

const NEXT_STEPS = [
  {
    number: '01',
    title: 'We call you back',
    copy: 'A local dispatcher confirms access details and sets a clear arrival window.',
  },
  {
    number: '02',
    title: 'You approve the price first',
    copy: 'Flat-rate quote reviewed with you before pumping, digging, or parts work.',
  },
  {
    number: '03',
    title: 'Written notes after the visit',
    copy: 'Tank, baffle, filter, or pump details recorded clearly for your files.',
  },
] as const;

const EMPTY_SUBSCRIBE = () => () => {};
const CLIENT_TRUE = () => true;
const SERVER_FALSE = () => false;

export default function BookingAndFooter({
  selectedService,
  selectedOffer,
  onServiceChange,
  onOfferChange,
}: BookingAndFooterProps) {
  const isHydrated = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    CLIENT_TRUE,
    SERVER_FALSE
  );
  const [fields, setFields] = useState<Omit<QuoteFormValues, 'service' | 'offer'>>({
    name: EMPTY_QUOTE_FORM.name,
    phone: EMPTY_QUOTE_FORM.phone,
    email: EMPTY_QUOTE_FORM.email,
    zip: EMPTY_QUOTE_FORM.zip,
    message: EMPTY_QUOTE_FORM.message,
  });
  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [confirmation, setConfirmation] = useState<{
    headline: string;
    detail: string;
  } | null>(null);

  const currentValues: QuoteFormValues = {
    ...fields,
    service: selectedService,
    offer: selectedOffer,
  };

  function updateField<K extends keyof typeof fields>(key: K, value: string) {
    setFields((prev) => ({ ...prev, [key]: value }));
    const errorKey: keyof QuoteValidationErrors | null =
      key === 'message' ? null : key;
    if (errorKey && errors[errorKey]) {
      setErrors((prev) => ({ ...prev, [errorKey]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validation = validateQuoteForm(currentValues);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setConfirmation(null);
      return;
    }
    setErrors({});
    setConfirmation(buildQuoteConfirmation(currentValues));
  }

  function handleReset() {
    setFields({
      name: '',
      phone: '',
      email: '',
      zip: '',
      message: '',
    });
    onServiceChange(EMPTY_QUOTE_FORM.service);
    onOfferChange(EMPTY_QUOTE_FORM.offer);
    setErrors({});
    setConfirmation(null);
  }

  return (
    <>
      {/* Slate-blue booking panel matching Brisa */}
      <section
        id="book"
        aria-labelledby="book-heading"
        className="relative z-0 overflow-clip rounded-[20px] bg-[#1e3a4c] px-[20px] py-[40px] text-white tablet:rounded-[28px] tablet:px-[40px] tablet:py-[56px] desktop:px-[56px] desktop:py-[72px]"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[28px] tablet:gap-[40px]">
          <div className="flex w-full flex-col items-start gap-[40px] desktop:flex-row desktop:gap-[56px]">
            {/* Left column */}
            <div className="flex w-full flex-col items-start gap-[32px] desktop:w-[1px] desktop:flex-1 desktop:gap-[40px]">
              <div className="flex w-full flex-col items-start gap-[16px]">
                <span className="inline-flex items-center gap-[8px] font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-white">
                  <span
                    className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#da6828]"
                    aria-hidden="true"
                  />
                  Book service
                </span>
                <h2
                  id="book-heading"
                  className="brisa-why-h2 text-balance text-white"
                >
                  Tell us what&rsquo;s going on.
                </h2>
                <p className="brisa-lead w-full max-w-[600px] font-sans font-normal text-white/[0.72] text-pretty">
                  Pump-outs, repairs, new wells, or a quick question. Send one
                  form and our Asheville team follows up.
                </p>
              </div>

              <ol className="flex w-full flex-col items-start border-t border-white/[0.16]">
                {NEXT_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="flex w-full items-start gap-[12px] border-b border-white/[0.16] py-[24px]"
                  >
                    <span className="w-[28px] shrink-0 font-sans text-[13px] font-medium leading-[1.5] text-white/[0.72] tabular-nums">
                      {step.number}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col items-start gap-[6px]">
                      <h3 className="brisa-step-h3 w-full font-display text-[18px] font-bold leading-[1.3] text-white tablet:text-[20px]">
                        {step.title}
                      </h3>
                      <p className="w-full max-w-[600px] font-sans text-[16px] font-normal leading-[1.6] text-white/[0.72] text-balance">
                        {step.copy}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="flex w-full flex-wrap items-start gap-[32px] desktop:gap-[40px]">
                <div className="flex flex-col items-start gap-[10px]">
                  <p className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-white/[0.72]">
                    Phone
                  </p>
                  <h3 className="brisa-contact-link font-display font-bold tracking-[-0.02em] text-white">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="whitespace-nowrap text-white no-underline transition-colors duration-200 hover:text-[#da6828] tabular-nums"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </h3>
                  <p className="font-sans text-[13px] font-medium leading-[1.5] text-white/[0.72]">
                    Mon–Sat 7am–7pm · Urgent calls routed after hours
                  </p>
                </div>

                <div className="flex min-w-0 flex-col items-start gap-[10px]">
                  <p className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-white/[0.72]">
                    Email
                  </p>
                  <h3 className="brisa-contact-link max-w-full font-display font-bold tracking-[-0.02em] text-white">
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="break-all text-white no-underline transition-colors duration-200 hover:text-[#da6828] desktop:break-words"
                    >
                      {SITE_INFO.email}
                    </a>
                  </h3>
                </div>
              </div>
            </div>

            {/* Right white booking card */}
            <div className="flex w-full flex-col items-start gap-[28px] rounded-[20px] bg-white p-[24px] text-[#1e3a4c] tablet:p-[32px] desktop:w-[1px] desktop:flex-1 desktop:p-[40px]">
              <div className="flex w-full flex-col items-start gap-[8px]">
                <h3 className="brisa-card-title font-display font-bold tracking-[-0.02em] text-[#1e3a4c]">
                  Request service
                </h3>
                <p className="w-full font-sans text-[16px] font-normal leading-[1.6] text-[#4b5563] text-balance">
                  Takes about a minute. Demo preview: no message is sent
                  externally.
                </p>
              </div>

              {confirmation ? (
                <div
                  role="status"
                  className="w-full rounded-[14px] border border-[#243d4b1f] bg-[#f8f4ee] p-[24px]"
                >
                  <div className="flex items-start gap-[12px]">
                    <CheckCircle2
                      className="mt-[2px] h-[24px] w-[24px] shrink-0 text-[#da6828]"
                      aria-hidden="true"
                    />
                    <div className="flex min-w-0 flex-1 flex-col items-start">
                      <p className="font-display text-[20px] font-bold leading-[1.25] tracking-[-0.01em] text-[#1e3a4c]">
                        {confirmation.headline}
                      </p>
                      <p className="mt-[6px] font-sans text-[15px] leading-[1.6] text-[#4b5563]">
                        {confirmation.detail}
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-[20px] inline-flex cursor-pointer items-center justify-center gap-[8px] rounded-[10px] bg-[#1e3a4c] px-[18px] py-[12px] font-sans text-[14px] font-semibold leading-none text-white transition-colors hover:bg-[#da6828] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a4c]"
                      >
                        <RotateCcw className="h-[15px] w-[15px]" aria-hidden="true" />
                        Submit another request
                      </button>
                    </div>
                  </div>
                </div>
              ) : !isHydrated ? (
                <div aria-hidden="true" className="flex w-full flex-col gap-[20px]">
                  <div className="grid w-full grid-cols-1 gap-[16px] tablet:grid-cols-2">
                    <div className="h-[72px] rounded-[10px] bg-[#f8f4ee]" />
                    <div className="h-[72px] rounded-[10px] bg-[#f8f4ee]" />
                  </div>
                  <div className="grid w-full grid-cols-1 gap-[16px] tablet:grid-cols-2">
                    <div className="h-[72px] rounded-[10px] bg-[#f8f4ee]" />
                    <div className="h-[72px] rounded-[10px] bg-[#f8f4ee]" />
                  </div>
                  <div className="h-[72px] rounded-[10px] bg-[#f8f4ee]" />
                  <div className="h-[72px] rounded-[10px] bg-[#f8f4ee]" />
                  <div className="h-[144px] rounded-[10px] bg-[#f8f4ee]" />
                  <div className="h-[47px] w-full rounded-[10px] bg-[#da6828]/80" />
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  data-lpignore="true"
                  data-form-type="other"
                  className="flex w-full flex-col items-start gap-[20px]"
                >
                  <div className="grid w-full grid-cols-1 gap-[16px] tablet:grid-cols-2">
                    <div
                      suppressHydrationWarning
                      className="flex w-full flex-col items-start gap-[8px]"
                    >
                      <label
                        htmlFor="booking-name"
                        className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]"
                      >
                        Name *
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        data-form-type="other"
                        placeholder="Jordan Miller"
                        value={fields.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        className="h-[48px] w-full rounded-[10px] border border-[#243d4b1f] bg-[#f8f4ee] px-[12px] font-sans text-[16px] font-normal leading-[1.2] text-[#1e3a4c] placeholder:text-[#6b7280] focus:border-[#1e3a4c] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="font-sans text-[12px] font-medium text-[#b94d14]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div
                      suppressHydrationWarning
                      className="flex w-full flex-col items-start gap-[8px]"
                    >
                      <label
                        htmlFor="booking-phone"
                        className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]"
                      >
                        Phone *
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        data-form-type="other"
                        placeholder="(828) 555-0192"
                        value={fields.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className="h-[48px] w-full rounded-[10px] border border-[#243d4b1f] bg-[#f8f4ee] px-[12px] font-sans text-[16px] font-normal leading-[1.2] text-[#1e3a4c] placeholder:text-[#6b7280] focus:border-[#1e3a4c] focus:outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p className="font-sans text-[12px] font-medium text-[#b94d14]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid w-full grid-cols-1 gap-[16px] tablet:grid-cols-2">
                    <div
                      suppressHydrationWarning
                      className="flex w-full flex-col items-start gap-[8px]"
                    >
                      <label
                        htmlFor="booking-email"
                        className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]"
                      >
                        Email
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        data-lpignore="true"
                        data-1p-ignore="true"
                        data-form-type="other"
                        placeholder="you@example.com"
                        value={fields.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className="h-[48px] w-full rounded-[10px] border border-[#243d4b1f] bg-[#f8f4ee] px-[12px] font-sans text-[16px] font-normal leading-[1.2] text-[#1e3a4c] placeholder:text-[#6b7280] focus:border-[#1e3a4c] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="font-sans text-[12px] font-medium text-[#b94d14]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div
                      suppressHydrationWarning
                      className="flex w-full flex-col items-start gap-[8px]"
                    >
                      <label
                        htmlFor="booking-zip"
                        className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]"
                      >
                        ZIP code
                      </label>
                      <input
                        id="booking-zip"
                        name="zip"
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        data-lpignore="true"
                        data-1p-ignore="true"
                        data-form-type="other"
                        placeholder="28801"
                        value={fields.zip}
                        onChange={(e) => updateField('zip', e.target.value)}
                        aria-invalid={Boolean(errors.zip)}
                        className="h-[48px] w-full rounded-[10px] border border-[#243d4b1f] bg-[#f8f4ee] px-[12px] font-sans text-[16px] font-normal leading-[1.2] text-[#1e3a4c] placeholder:text-[#6b7280] focus:border-[#1e3a4c] focus:outline-none tabular-nums"
                      />
                      {errors.zip && (
                        <p className="font-sans text-[12px] font-medium text-[#b94d14]">
                          {errors.zip}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex w-full flex-col items-start gap-[8px]">
                    <label
                      htmlFor="booking-service"
                      className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]"
                    >
                      How can we help?
                    </label>
                    <div className="relative w-full">
                      <select
                        id="booking-service"
                        name="service"
                        value={selectedService}
                        onChange={(e) => onServiceChange(e.target.value)}
                        className="h-[48px] w-full appearance-none rounded-[10px] border border-[#243d4b1f] bg-[#f8f4ee] pl-[12px] pr-[40px] font-sans text-[16px] font-normal leading-[1.2] text-[#1e3a4c] focus:border-[#1e3a4c] focus:outline-none"
                      >
                        {BOOKING_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-[12px] top-1/2 h-[16px] w-[16px] -translate-y-1/2 text-[#6b7280]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="flex w-full flex-col items-start gap-[8px]">
                    <label
                      htmlFor="booking-offer"
                      className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]"
                    >
                      Using an offer?
                    </label>
                    <div className="relative w-full">
                      <select
                        id="booking-offer"
                        name="offer"
                        value={selectedOffer}
                        onChange={(e) => onOfferChange(e.target.value)}
                        className="h-[48px] w-full appearance-none rounded-[10px] border border-[#243d4b1f] bg-[#f8f4ee] pl-[12px] pr-[40px] font-sans text-[16px] font-normal leading-[1.2] text-[#1e3a4c] focus:border-[#1e3a4c] focus:outline-none"
                      >
                        {OFFER_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-[12px] top-1/2 h-[16px] w-[16px] -translate-y-1/2 text-[#6b7280]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div
                    suppressHydrationWarning
                    className="flex w-full flex-col items-start gap-[8px]"
                  >
                    <label
                      htmlFor="booking-message"
                      className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]"
                    >
                      Anything else we should know?
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={4}
                      data-lpignore="true"
                      data-1p-ignore="true"
                      data-form-type="other"
                      placeholder="Tank lid location, symptoms, driveway access, or preferred day..."
                      value={fields.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      className="h-[120px] w-full resize-y rounded-[10px] border border-[#243d4b1f] bg-[#f8f4ee] p-[12px] font-sans text-[16px] font-normal leading-[1.4] text-[#1e3a4c] placeholder:text-[#6b7280] focus:border-[#1e3a4c] focus:outline-none"
                    />
                  </div>

                  <p className="w-full font-sans text-[13px] font-medium leading-[1.5] text-[#6b7280]">
                    We only use your details to follow up on this request.
                  </p>

                  <button
                    type="submit"
                    className="flex w-full cursor-pointer items-center justify-center rounded-[10px] bg-[#da6828] px-[20px] py-[16px] font-sans text-[15px] font-semibold leading-none text-white transition-colors hover:bg-[#c55b1f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3a4c]"
                  >
                    Request service
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* White footer panel matching Brisa */}
      <footer className="relative z-0 flex w-full flex-col items-center bg-white px-[20px] pt-[48px] pb-[48px] text-[#4b5563] tablet:px-[40px] tablet:pt-[48px] tablet:pb-[32px] desktop:px-[56px] desktop:pt-[56px] desktop:pb-[32px]">
        <div className="flex w-full max-w-[1440px] flex-col items-start gap-[48px]">
          <div className="flex w-full flex-col items-start justify-between gap-[40px] desktop:flex-row">
            {/* Brand column */}
            <div className="flex w-full flex-col items-start gap-[20px] desktop:w-[1px] desktop:max-w-[400px] desktop:flex-1">
              <a
                href="#top"
                aria-label={SITE_INFO.fullName}
                className="inline-flex w-fit items-center gap-[10px] no-underline"
              >
                <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#1e3a4c] text-white">
                  <Droplets
                    className="h-[20px] w-[20px]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="font-display text-[clamp(1.125rem,0.9rem+1.1vw,1.5rem)] font-extrabold leading-none tracking-[-0.01em] text-[#1e3a4c] sm:whitespace-nowrap">
                  {SITE_INFO.fullName}
                </span>
              </a>

              <p className="w-full max-w-[340px] font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                Septic pumping, repair, inspections, and residential well
                service across Asheville and Western North Carolina.
              </p>

              <p className="w-full font-sans text-[13px] font-medium leading-[1.5] text-[#1e3a4c]">
                Licensed &amp; insured · {SITE_INFO.ownerBadgeSub}
              </p>
            </div>

            {/* Link columns */}
            <div className="flex w-full flex-wrap items-start justify-start gap-x-[48px] gap-y-[32px] tablet:justify-between desktop:w-auto desktop:flex-nowrap desktop:justify-start desktop:gap-[64px]">
              <div className="flex shrink-0 flex-col items-start gap-[16px]">
                <p className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
                  Services
                </p>
                <ul className="flex flex-col items-start gap-[10px] font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                  {SERVICE_CARDS.map((service) => (
                    <li key={service.id} className="leading-[1.5]">
                      <a
                        href="#services"
                        className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                      >
                        {service.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-[16px]">
                <p className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
                  Company
                </p>
                <ul className="flex flex-col items-start gap-[10px] font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                  <li className="leading-[1.5]">
                    <a
                      href="#about"
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                    >
                      About
                    </a>
                  </li>
                  <li className="leading-[1.5]">
                    <a
                      href="#reviews"
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                    >
                      Reviews
                    </a>
                  </li>
                  <li className="leading-[1.5]">
                    <a
                      href="#maintenance"
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                    >
                      Care Plan
                    </a>
                  </li>
                  <li className="leading-[1.5]">
                    <a
                      href="#financing"
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                    >
                      Financing
                    </a>
                  </li>
                  <li className="leading-[1.5]">
                    <a
                      href="#resources"
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                    >
                      Guides
                    </a>
                  </li>
                  <li className="leading-[1.5]">
                    <a
                      href="#faq"
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                    >
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>

              <div className="flex w-full shrink-0 flex-col items-start gap-[16px] tablet:w-auto">
                <p className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
                  Contact
                </p>
                <ul className="flex flex-col items-start gap-[10px] font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                  <li className="whitespace-nowrap leading-[1.5]">
                    {SITE_INFO.locationShort}
                  </li>
                  <li className="leading-[1.5]">
                    <a
                      href={SITE_INFO.phoneHref}
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c] tabular-nums"
                    >
                      {SITE_INFO.phoneDisplay}
                    </a>
                  </li>
                  <li className="whitespace-nowrap leading-[1.5]">
                    Mon–Sat 7am–7pm
                  </li>
                  <li className="leading-[1.5]">
                    <a
                      href="#book"
                      className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                    >
                      Urgent after-hours routing
                    </a>
                  </li>
                </ul>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-[16px]">
                <p className="font-sans text-[13px] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-[#1e3a4c]">
                  Areas
                </p>
                <ul className="flex flex-col items-start gap-[10px] font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
                  {SERVICE_TOWNS.slice(0, 5).map((town) => (
                    <li key={town} className="leading-[1.5]">
                      <a
                        href="#areas"
                        className="block whitespace-nowrap text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
                      >
                        {town}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-[12px] border-t border-[#243d4b1f] pt-[24px] tablet:flex-row tablet:items-center tablet:justify-between">
            <p className="font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563]">
              &copy; {SITE_INFO.copyrightYear} {SITE_INFO.fullName}. Preview
              layout with sample contact details.
            </p>
            <div className="flex shrink-0 items-center gap-[24px]">
              <a
                href="#top"
                className="whitespace-nowrap font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
              >
                Back to top
              </a>
              <a
                href="#book"
                className="whitespace-nowrap font-sans text-[13px] font-medium leading-[1.5] text-[#4b5563] no-underline transition-colors duration-200 hover:text-[#1e3a4c]"
              >
                Request service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
