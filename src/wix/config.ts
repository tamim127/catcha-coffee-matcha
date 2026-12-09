/**
 * Wix Headless connection for this site.
 *
 * WIX_CLIENT_ID is the site's OAuth app id. It is a public identifier: it is meant to ship in the
 * browser bundle and only ever mints a visitor token, which can read the collections below and
 * create a form submission. It is not a secret and grants no access to the dashboard.
 *
 * Dashboard: https://manage.wix.com/dashboard/5fb0ea1b-a3d3-45e2-b02a-ebc10ad33ba6
 */
export const WIX_SITE_ID = '5fb0ea1b-a3d3-45e2-b02a-ebc10ad33ba6';
export const WIX_CLIENT_ID = '5ecb21be-4cfb-4216-98eb-cde6b485fadf';

/** The "Event Inquiry" form in Forms & Submissions. */
export const WIX_FORM_ID = '7f97c752-acc5-47a4-98fc-b2010a663e30';

/**
 * Wix stores a submission under each field's own target key, not under its label.
 * These come from the form itself; if a field is rebuilt in the dashboard, read the new
 * targets from GET /form-schema-service/v4/forms/<id> and update them here.
 */
export const WIX_FORM_FIELDS = {
  fullName: 'full_name_nskryq',
  email: 'email_address_g3fko2',
  phone: 'phone_number_fyetdc',
  eventDate: 'event_date_gscmu7',
  guestCount: 'guest_count_ehkgoj',
  eventType: 'event_type_zgbf5c',
  eventLocation: 'event_location_5wcxsb',
  details: 'event_details_rpna50',
} as const;

/** Every collection the site reads. All are "anyone can read, owner can edit". */
export const COLLECTIONS = [
  'SiteSettings',
  'HomePage',
  'AboutPage',
  'MenuPage',
  'ContactPage',
  'Drinks',
  'MenuCollections',
  'EventTypes',
  'Features',
  'Faqs',
  'Moments',
  'Gallery',
  'Occasions',
] as const;

export type CollectionId = (typeof COLLECTIONS)[number];
