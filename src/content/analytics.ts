// Analytics configuration. Add real IDs before launch; nothing loads while these are empty.
// Tracking only starts after a visitor accepts analytics cookies in the consent banner,
// which appears automatically once an ID is set.
export const ANALYTICS = {
  gtmId: '',                       // e.g. 'GTM-XXXXXXX' for a Tag Manager container
  ga4Id: 'GTM-PM3NG3DB',           // Google tag for the Embark GA4 property
  searchConsoleVerification: 'Xp70KTbugjS0VQzLksELN8ewdjtt_Es-VcERZTtG548',
};
// Events pushed to window.dataLayer:
//   cta_lets_talk          { location, href }
//   cta_explore_*          { location, href }
//   embarkplus_outbound    { location, href }
//   generate_lead          { form: 'contact', need }   on confirmed form submission only
