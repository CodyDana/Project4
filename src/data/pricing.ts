/**
 * Single source of truth for pricing.
 *
 * PLACEHOLDER — set `amount` to the real figure before launch. Competitors in this
 * category typically land between $199 and $329 for the same scope of work.
 * Every price rendered on the site reads from here, so changing it once is enough.
 */
export const PRICE = {
  amount: 249,
  currency: 'USD',
  get display() {
    return `$${this.amount}`;
  },

  includes: [
    'Guided application for any of the nine IRS entity types',
    'A person reviews your answers before anything is filed',
    'Preparation and submission of Form SS-4 on your behalf',
    'Your EIN and confirmation letter delivered by email',
    'Free correction and refiling if the IRS rejects the application',
    'Email support from a real person, not a chatbot',
  ],

  excludes: [
    'State business registration or formation of the entity itself',
    '501(c)(3) tax-exempt status (Form 1023)',
    'S-corporation election (Form 2553)',
    'Legal, financial, or tax advice',
  ],
} as const;
