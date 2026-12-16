import { QueryClient } from "@tanstack/react-query";
import {
  AuthCancelledError,
  AuthSignInError,
  type AxiosLikeInstance,
} from "@telicent-oss/fe-auth-lib";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { type ComponentType, type ReactNode, StrictMode } from "react";

import { APP_READY_CLASS, OVERLAY_ID } from "../../../app-loader/loaderMarkup";
import {
  createFakeAuthClient,
  type FakeAuthClient,
  makeUser,
} from "../fakeAuthClient";
import { signInErrorMessage } from "../utils/signInErrorMessage";
import { AuthProvider } from "./AuthProvider";

const httpClient: AxiosLikeInstance<object, unknown> = {
  interceptors: {
    request: { use: jest.fn(), eject: jest.fn() },
    response: { use: jest.fn(), eject: jest.fn() },
  },
  request: jest.fn(),
};

interface RenderOptions {
  wrapper?: ComponentType<{ children: ReactNode }>;
  queryClient?: QueryClient;
  navigateHome?: () => void;
  publicPaths?: readonly string[];
}

const renderProvider = (
  client: FakeAuthClient,
  {
    wrapper,
    queryClient = new QueryClient(),
    navigateHome = jest.fn(),
    publicPaths,
  }: RenderOptions = {}
) => ({
  queryClient,
  navigateHome,
  ...render(
    <AuthProvider
      client={client}
      httpClient={httpClient}
      queryClient={queryClient}
      navigateHome={navigateHome}
      publicPaths={publicPaths}
    >
      <p>App content</p>
    </AuthProvider>,
    { wrapper }
  ),
});

let overlay: HTMLDivElement | null = null;

const addAppLoader = () => {
  overlay = document.createElement("div");
  overlay.id = OVERLAY_ID;
  document.body.appendChild(overlay);
};

afterEach(() => {
  overlay?.remove();
  overlay = null;
  document.body.classList.remove(APP_READY_CLASS);
});

describe("AuthProvider", () => {
  it("renders nothing while loading when the app loader is present", () => {
    addAppLoader();
    renderProvider(createFakeAuthClient());

    expect(screen.queryByText("App content")).not.toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
  });

  it("shows a loading bar while loading when there is no app loader", () => {
    renderProvider(createFakeAuthClient());

    expect(
      screen.getByRole("progressbar", { name: "Signing in" })
    ).toBeInTheDocument();
    expect(screen.queryByText("App content")).not.toBeInTheDocument();
  });

  it("calls start once under StrictMode", () => {
    const client = createFakeAuthClient();
    renderProvider(client, { wrapper: StrictMode });

    expect(client.start).toHaveBeenCalledTimes(1);
  });

  it("attaches the HTTP client on mount and detaches on unmount", () => {
    const client = createFakeAuthClient();
    const detach = jest.fn();
    client.attachTo.mockReturnValue(detach);
    const { unmount } = renderProvider(client);

    expect(client.attachTo).toHaveBeenCalledWith(httpClient);
    unmount();
    expect(detach).toHaveBeenCalledTimes(1);
  });

  it("renders the children when signed in", () => {
    renderProvider(
      createFakeAuthClient({ status: "signedIn", user: makeUser() })
    );

    expect(screen.getByText("App content")).toBeInTheDocument();
  });

  it("keeps the children when the session expires", () => {
    const client = createFakeAuthClient({
      status: "signedIn",
      user: makeUser(),
    });
    renderProvider(client);

    act(() => client.setState({ status: "expired" }));

    expect(screen.getByText("App content")).toBeInTheDocument();
  });

  it("shows the signed-out screen with the reason from the error", () => {
    renderProvider(
      createFakeAuthClient({
        status: "signedOut",
        error: new AuthSignInError("accountInactive"),
      })
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "You've signed out" })
    ).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(
      signInErrorMessage("accountInactive")
    );
    expect(screen.queryByText("App content")).not.toBeInTheDocument();
    expect(document.body).toHaveClass(APP_READY_CLASS);
  });

  it("switches to the signed-out screen when the status changes", () => {
    const client = createFakeAuthClient({
      status: "signedIn",
      user: makeUser(),
    });
    renderProvider(client);

    act(() => client.setState({ status: "signedOut", user: null }));

    expect(
      screen.getByRole("heading", { level: 1, name: "You've signed out" })
    ).toBeInTheDocument();
  });

  it("redirects to sign in only when Sign in is clicked", async () => {
    const client = createFakeAuthClient({ status: "signedOut" });
    renderProvider(client);

    expect(client.signInWithRedirect).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
    expect(client.signInWithRedirect).toHaveBeenCalledTimes(1);
  });
});

describe("AuthProvider sign-in box", () => {
  const renderExpired = (error: AuthSignInError | null = null) => {
    const client = createFakeAuthClient({
      status: "expired",
      user: makeUser(),
      error,
    });
    renderProvider(client);
    return client;
  };

  const loginButton = () => screen.getByRole("button", { name: "Login" });

  it("opens on expiry without remounting the children", () => {
    const client = createFakeAuthClient({
      status: "signedIn",
      user: makeUser(),
    });
    renderProvider(client);
    const content = screen.getByText("App content");

    act(() => client.setState({ status: "expired" }));

    expect(
      screen.getByRole("dialog", { name: "You are not signed in" })
    ).toBeInTheDocument();
    expect(screen.getByText("App content")).toBe(content);
  });

  it("closes when signed in again", () => {
    const client = renderExpired();

    act(() => client.setState({ status: "signedIn" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByText("App content")).toBeInTheDocument();
  });

  it("calls signInWithPopup in the same click, before anything is awaited", () => {
    const client = renderExpired();

    // fireEvent is synchronous, so the call must happen inside the click.
    fireEvent.click(loginButton());

    expect(client.signInWithPopup).toHaveBeenCalledTimes(1);
  });

  it.each(["popupBlocked", "popupClosed"] as const)(
    "shows the %s message",
    (code) => {
      renderExpired(new AuthSignInError(code));

      expect(screen.getByRole("alert")).toHaveTextContent(
        signInErrorMessage(code)
      );
    }
  );

  it("shows nothing and leaves no unhandled rejection when sign-in is cancelled", async () => {
    const client = renderExpired();
    client.signInWithPopup.mockRejectedValue(
      new AuthCancelledError("signInCancelled")
    );

    // Jest fails the test if the rejection is left unhandled.
    await userEvent.click(loginButton());
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});

describe("AuthProvider clearing data and going home", () => {
  const renderSignedIn = (options: RenderOptions = {}) => {
    const client = createFakeAuthClient({
      status: "signedIn",
      user: makeUser(),
    });
    const result = renderProvider(client, options);
    result.queryClient.setQueryData(["items"], ["user-a's item"]);
    return { client, ...result };
  };

  const userChanged = {
    previous: makeUser("user-a"),
    current: makeUser("user-b"),
  };

  it.each(["thisTab", "otherTab"] as const)(
    "clears the cache on signedOut from %s",
    (source) => {
      const { client, queryClient } = renderSignedIn();

      act(() => client.emit("signedOut", { source }));

      expect(queryClient.getQueryData(["items"])).toBeUndefined();
    }
  );

  it("on userChanged clears the cache, goes home once and remounts the children", () => {
    const { client, queryClient, navigateHome } = renderSignedIn();
    const content = screen.getByText("App content");

    act(() => client.emit("userChanged", userChanged));

    expect(queryClient.getQueryData(["items"])).toBeUndefined();
    expect(navigateHome).toHaveBeenCalledTimes(1);
    expect(screen.getByText("App content")).not.toBe(content);
  });

  it("does not remount anything above AuthProvider on userChanged", () => {
    const Above = ({ children }: { children: ReactNode }) => (
      <section aria-label="Above">{children}</section>
    );
    const { client } = renderSignedIn({ wrapper: Above });
    const above = screen.getByRole("region", { name: "Above" });

    act(() => client.emit("userChanged", userChanged));

    expect(screen.getByRole("region", { name: "Above" })).toBe(above);
  });

  it("does nothing on resumed", () => {
    const { client, queryClient, navigateHome } = renderSignedIn();
    const content = screen.getByText("App content");

    act(() => client.emit("resumed", { user: makeUser() }));

    expect(queryClient.getQueryData(["items"])).toEqual(["user-a's item"]);
    expect(navigateHome).not.toHaveBeenCalled();
    expect(screen.getByText("App content")).toBe(content);
  });

  it("stops listening on unmount", () => {
    const { client, queryClient, navigateHome, unmount } = renderSignedIn();

    unmount();
    client.emit("signedOut", { source: "otherTab" });
    client.emit("userChanged", userChanged);

    expect(queryClient.getQueryData(["items"])).toEqual(["user-a's item"]);
    expect(navigateHome).not.toHaveBeenCalled();
  });
});

describe("AuthProvider public pages", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("shows a public page straight away without starting or attaching", () => {
    window.history.replaceState(null, "", "/health/");
    const client = createFakeAuthClient();
    renderProvider(client, { publicPaths: ["/health"] });

    expect(screen.getByText("App content")).toBeInTheDocument();
    expect(client.start).not.toHaveBeenCalled();
    expect(client.attachTo).not.toHaveBeenCalled();
    expect(document.body).toHaveClass(APP_READY_CLASS);
  });

  it("treats other pages as needing login", () => {
    window.history.replaceState(null, "", "/healthz");
    const client = createFakeAuthClient();
    renderProvider(client, { publicPaths: ["/health"] });

    expect(screen.queryByText("App content")).not.toBeInTheDocument();
    expect(client.start).toHaveBeenCalledTimes(1);
  });
});
