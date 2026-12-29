/* The signup form only shows once Brevo is configured. Pages are prerendered,
   so after setting the three variables in Vercel a redeploy is needed. */
export const newsletterReady = Boolean(
  process.env.BREVO_API_KEY && process.env.BREVO_LIST_ID && process.env.BREVO_DOI_TEMPLATE_ID
);
