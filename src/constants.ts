/** Working name. Change it here and nowhere else (also update app.json for the store listing). */
export const APP_NAME = 'PRIMER';

export const TAGLINE = 'What should I do right before this workout?';

export const DISCLAIMER =
  'PRIMER is general fitness guidance, not medical advice. Check with a doctor before starting any exercise program. Stop if you feel pain, dizziness or anything unusual.';

export const PRICES = {
  monthly: { id: 'primer_monthly', label: 'Monthly', price: '$4.99', period: 'month' },
  yearly: { id: 'primer_yearly', label: 'Yearly', price: '$29.99', period: 'year', perMonth: '$2.50', savings: '50%' },
} as const;

/** Replace with real URLs before shipping. */
export const TERMS_URL = 'https://example.com/terms';
export const PRIVACY_URL = 'https://example.com/privacy';

/** Finished sessions per week that fill the goal ring. */
export const WEEKLY_GOAL = 4;
