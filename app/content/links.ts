/* Coaches cannot create their own account: they ask for one, and an administrator
   invites them from the app (same address as "Request access" on app.vocordis.com/login). */
export const BECOME_COACH_HREF =
  "mailto:messianecaze@vocordis.com?subject=" + encodeURIComponent("Request to become a VoCordis coach");
export const BECOME_COACH_LABEL = "Become a VoCordis coach";
export const SIGN_IN_HREF = "https://app.vocordis.com/login";
