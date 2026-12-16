import type { AuthSignInErrorCode } from "@telicent-oss/fe-auth-lib";

import { signInErrorMessage } from "./signInErrorMessage";

const CODES: AuthSignInErrorCode[] = [
  "popupBlocked",
  "popupClosed",
  "accountInactive",
  "consentRequired",
  "exchangeFailed",
  "network",
  "storageBlocked",
];

describe("signInErrorMessage", () => {
  it("gives a different, non-empty message for every code", () => {
    const messages = CODES.map(signInErrorMessage);

    messages.forEach((message) => expect(message.trim()).not.toBe(""));
    expect(new Set(messages).size).toBe(CODES.length);
  });

  it("tells an inactive user to contact their administrator", () => {
    expect(signInErrorMessage("accountInactive")).toMatch(/administrator/i);
  });
});
