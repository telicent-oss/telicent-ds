import type { AuthSignInErrorCode } from "@telicent-oss/fe-auth-lib";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { signInErrorMessage } from "../utils/signInErrorMessage";
import { SignedOutScreen } from "./SignedOutScreen";

const renderScreen = (reason: AuthSignInErrorCode | null = null) => {
  const onSignIn = jest.fn();
  render(<SignedOutScreen reason={reason} onSignIn={onSignIn} />);
  return { onSignIn };
};

describe("SignedOutScreen", () => {
  it("shows the heading and a Sign in button", () => {
    renderScreen();

    expect(
      screen.getByRole("heading", { level: 1, name: "You've signed out" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("calls onSignIn when Sign in is clicked", async () => {
    const { onSignIn } = renderScreen();

    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(onSignIn).toHaveBeenCalledTimes(1);
  });

  it("shows no reason when there is none", () => {
    renderScreen();

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("shows the account-inactive reason", () => {
    renderScreen("accountInactive");

    expect(screen.getByRole("alert")).toHaveTextContent(
      signInErrorMessage("accountInactive")
    );
  });
});
