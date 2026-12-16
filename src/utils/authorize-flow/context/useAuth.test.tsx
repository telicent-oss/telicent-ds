import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";

import { createFakeAuthClient, makeUser } from "../fakeAuthClient";
import { AuthContext } from "./AuthContext";
import { useAuth } from "./useAuth";

const renderUseAuth = () => {
  const client = createFakeAuthClient({ status: "signedIn", user: makeUser() });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <AuthContext.Provider value={client}>{children}</AuthContext.Provider>
  );
  return { client, ...renderHook(() => useAuth(), { wrapper }) };
};

describe("useAuth", () => {
  it("throws outside AuthProvider", () => {
    jest.spyOn(console, "error").mockImplementation(() => {});

    expect(() => renderHook(() => useAuth())).toThrow(
      "useAuth must be used within an AuthProvider"
    );

    jest.restoreAllMocks();
  });

  it("returns the client's status, user and error", () => {
    const { result } = renderUseAuth();

    expect(result.current).toMatchObject({
      status: "signedIn",
      user: makeUser(),
      error: null,
    });
  });

  it("re-renders when the client's state changes", () => {
    const { client, result } = renderUseAuth();

    act(() => client.setState({ status: "expired" }));

    expect(result.current.status).toBe("expired");
  });

  it("signOut calls the client's signOut", async () => {
    const { client, result } = renderUseAuth();

    await act(() => result.current.signOut());

    expect(client.signOut).toHaveBeenCalledTimes(1);
  });
});
