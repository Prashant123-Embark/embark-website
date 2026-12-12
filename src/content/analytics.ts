// Analytics configuration. Add real IDs before launch; nothing loads while these are empty.
// Tracking only starts after a visitor accepts analytics cookies in the consent banner,
// which appears automatically once an ID is set.
export const ANALYTICS = {
  gtmId: '',                       // e.g. 'GTM-XXXXXXX'
  ga4Id: '',                       // e.g. 'G-XXXXXXXXXX' (used only if no GTM ID)
  searchConsoleVerification: '',   // the content value of Google's verification meta tag
};
// Events pushed to window.dataLayer:
//   cta_lets_talk          { location, href }
//   cta_explore_*          { location, href }
//   embarkplus_outbound    { location, href }
//   generate_lead          { form: 'contact', need }   on confirmed form submission only
