import { z } from 'zod';

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

/**
 * Built from the live Wix form, so the Event Type choices and the Event Details limit are
 * whatever Forms & Submissions says they are.
 */
export function makeInquirySchema(options: { eventTypes: string[]; detailsMax: number; detailsMin: number }) {
  const { eventTypes, detailsMax, detailsMin } = options;

  return z.object({
    fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
    email: z.string().trim().email('Please enter a valid email address.'),
    phone: z
      .string()
      .trim()
      .max(30)
      .optional()
      .refine((v) => !v || /^[+\d\s()-]{7,30}$/.test(v), 'Please enter a valid phone number.'),
    eventDate: z
      .string()
      .min(1, 'Please choose an event date.')
      .refine((v) => {
        const d = new Date(v);
        return !Number.isNaN(d.getTime()) && d >= today();
      }, 'The event date must be today or later.'),
    guestCount: z.coerce
      .number({ invalid_type_error: 'Please enter a guest count.' })
      .int('Guest count must be a whole number.')
      .positive('Guest count must be greater than zero.')
      .max(100000),
    eventType: z
      .string()
      .min(1, 'Please choose an event type.')
      .refine((v) => eventTypes.length === 0 || eventTypes.includes(v), 'Please choose an event type.'),
    eventLocation: z.string().trim().max(200).optional(),
    details: z
      .string()
      .trim()
      .min(detailsMin, `Please share at least a short description (${detailsMin}+ characters).`)
      .max(detailsMax),
    // Honeypot for spam: real users leave this empty.
    website: z.string().max(0).optional(),
  });
}

export type InquirySchema = ReturnType<typeof makeInquirySchema>;
export type InquiryInput = z.input<InquirySchema>;
export type InquiryData = z.output<InquirySchema>;
