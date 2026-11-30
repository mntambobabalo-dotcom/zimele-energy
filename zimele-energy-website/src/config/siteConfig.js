// Public settings only. Never put passwords or private API keys in frontend files.
export const siteConfig = {
  companyName: 'Zimele Energy Group',
  contact: {
    // Add Manga's confirmed company address here when supplied.
    // Until then, visitors can copy an enquiry; the UI never pretends to send it.
    email: '',
  },
  fuel: {
    // A same-origin JSON file by default. Later this can point to your own server.
    feedUrl: `${import.meta.env.BASE_URL}fuel-prices.json`,
    refreshMs: 15 * 60 * 1000,
    officialSourceUrl: 'https://www.dmpr.gov.za/',
  },
  hero: { intervalMs: 9000 },
};
