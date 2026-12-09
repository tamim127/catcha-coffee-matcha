import { siteConfig } from '../data/siteConfig';
import type { InquiryData } from '../schemas/inquiry';

export class InquiryNotConfiguredError extends Error {
  constructor() {
    super('Inquiry submission is not connected to a backend yet.');
    this.name = 'InquiryNotConfiguredError';
  }
}

/**
 * Service layer for catering inquiries.
 * - If no endpoint is configured, this throws. The UI must NOT show a success message.
 * - When a backend is confirmed (Wix Forms / Wix CRM / Wix Headless / custom API), set
 *   siteConfig.inquiryEndpoint to a server-side proxy URL. Never place private API keys in the frontend.
 */
export async function submitInquiry(data: InquiryData): Promise<void> {
  const endpoint = siteConfig.inquiryEndpoint;
  if (!endpoint) {
    throw new InquiryNotConfiguredError();
  }
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`Inquiry request failed with status ${response.status}.`);
  }
}
