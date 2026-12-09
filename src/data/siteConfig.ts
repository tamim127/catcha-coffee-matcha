// Central business configuration. Fields set to null are NOT published on the site.
// Fill in verified values only; the UI hides any contact detail that is null.
export const siteConfig = {
  brandName: 'Catcha',
  descriptor: 'Coffee & Matcha',
  instagramUrl: 'https://www.instagram.com/catcha.sa/',
  // Verified business contact details — NOT yet confirmed by the client.
  contact: {
    email: null as string | null,
    phone: '+966 55 135 2203' as string | null, // confirmed by the client
    whatsappNumber: null as string | null, // digits only, e.g. "966..." — only when verified
    location: null as string | null,
  },
  // Inquiry form endpoint. Null = no backend yet; the form will NOT report a fake success.
  inquiryEndpoint: null as string | null,
};
