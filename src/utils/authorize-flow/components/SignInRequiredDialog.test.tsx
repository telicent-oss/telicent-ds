import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { signInErrorMessage } from "../utils/signInErrorMessage";
import { SignInRequiredDialog } from "./SignInRequiredDialog";

const renderDialog = (
  problem: "popupBlocked" | "popupClosed" | null = null
) => {
  const onLogin = jest.fn();
  render(<SignInRequiredDialog open onLogin={onLogin} problem={problem} />);
  return { onLogin };
};

describe("SignInRequiredDialog", () => {
  it("shows the title, body and a Login button, with no Close button", () => {
    renderDialog();

    expect(
      screen.getByRole("dialog", { name: "You are not signed in" })
    ).toBeInTheDocument();
    expect(screen.getByText(/your session has expired/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Login" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /close/i })
    ).not.toBeInTheDocument();
  });

  it("stays open when Escape is pressed", () => {
    renderDialog();

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("calls onLogin once when Login is clicked", async () => {
    const { onLogin } = renderDialog();

    await userEvent.click(screen.getByRole("button", { name: "Login" }));

    expect(onLogin).toHaveBeenCalledTimes(1);
  });

  it.each(["popupBlocked", "popupClosed"] as const)(
    "shows the %s message",
    (problem) => {
      renderDialog(problem);

      expect(screen.getByRole("alert")).toHaveTextContent(
        signInErrorMessage(problem)
      );
    }
  );

  it("shows no message when there is no problem", () => {
    renderDialog();

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
