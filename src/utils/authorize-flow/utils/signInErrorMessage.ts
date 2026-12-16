import type { AuthSignInErrorCode } from "@telicent-oss/fe-auth-lib";

const MESSAGES: Record<AuthSignInErrorCode, string> = {
  popupBlocked:
    "Your browser blocked the sign-in window. Allow pop-ups for this site, then click Login again.",
  popupClosed:
    "The sign-in window was closed before you finished. Click Login to try again.",
  accountInactive:
    "Your account is not active. Contact your administrator to restore access.",
  consentRequired:
    "You didn't approve this app's access, so you weren't signed in.",
  exchangeFailed: "Sign-in couldn't be completed. Please try again.",
  network:
    "The sign-in service couldn't be reached. Check your connection and try again.",
  storageBlocked:
    "Your browser is blocking this site's storage, so sign-in can't finish. Allow site data for this site, then try again.",
};

export const signInErrorMessage = (code: AuthSignInErrorCode): string =>
  MESSAGES[code];
