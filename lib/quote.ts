export interface QuoteFormValues {
  name: string;
  phone: string;
  email: string;
  zip: string;
  service: string;
  offer: string;
  message: string;
}

export type QuoteValidationErrors = Partial<
  Record<'name' | 'phone' | 'email' | 'zip' | 'service', string>
>;

export const EMPTY_QUOTE_FORM: QuoteFormValues = {
  name: '',
  phone: '',
  email: '',
  zip: '',
  service: 'Septic Pumping',
  offer: 'No offer selected',
  message: '',
};

export function validateQuoteForm(
  values: QuoteFormValues
): QuoteValidationErrors {
  const errors: QuoteValidationErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Enter a valid callback phone number.';
  }

  if (values.email.trim()) {
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      values.email.trim()
    );
    if (!looksLikeEmail) {
      errors.email = 'Enter a valid email address or leave blank.';
    }
  }

  if (values.zip.trim()) {
    const zipDigits = values.zip.replace(/\D/g, '');
    if (zipDigits.length !== 5) {
      errors.zip = 'Use a 5-digit ZIP code.';
    }
  }

  if (!values.service.trim()) {
    errors.service = 'Choose a service.';
  }

  return errors;
}

export function buildQuoteConfirmation(values: QuoteFormValues): {
  headline: string;
  detail: string;
} {
  const firstName = values.name.trim().split(/\s+/)[0] || 'there';
  const zipPart = values.zip.trim() ? ` (${values.zip.trim()})` : '';
  const offerPart =
    values.offer && values.offer !== 'No offer selected'
      ? ` regarding "${values.offer}"`
      : '';

  return {
    headline: `Thanks, ${firstName}. Request noted.`,
    detail: `Preview submission saved locally for ${values.service}${zipPart}${offerPart}. In live operation, our Asheville team calls back at ${values.phone.trim()}.`,
  };
}
