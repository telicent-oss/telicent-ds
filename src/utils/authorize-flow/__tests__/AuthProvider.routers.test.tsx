import { QueryClient } from "@tanstack/react-query";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import type { AxiosLikeInstance } from "@telicent-oss/fe-auth-lib";
import { act, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import {
  BrowserRouter,
  createBrowserRouter,
  Route,
  RouterProvider as DataRouterProvider,
  Routes,
} from "react-router-dom";

import { AuthProvider } from "../context/AuthProvider";
import { createFakeAuthClient, makeUser } from "../fakeAuthClient";

// Checks that "go home" works with each router our apps use. ds only calls
// navigateHome and remounts its children. It never imports a router.

const httpClient: AxiosLikeInstance<object, unknown> = {
  interceptors: {
    request: { use: jest.fn(), eject: jest.fn() },
    response: { use: jest.fn(), eject: jest.fn() },
  },
  request: jest.fn(),
};

const Home = () => <p>Home page</p>;
const Deep = () => <p>Deep page</p>;

interface RouterSetup {
  app: ReactNode;
  navigateHome: () => void;
}

// Search and graph.
const tanstackRouter = (): RouterSetup => {
  const rootRoute = createRootRoute({ component: Outlet });
  const router = createRouter({
    routeTree: rootRoute.addChildren([
      createRoute({
        getParentRoute: () => rootRoute,
        path: "/",
        component: Home,
      }),
      createRoute({
        getParentRoute: () => rootRoute,
        path: "/deep",
        component: Deep,
      }),
    ]),
  });
  return {
    app: <RouterProvider router={router} />,
    navigateHome: () => {
      void router.navigate({ to: "/", replace: true });
    },
  };
};

const reactDataRouter = (): RouterSetup => {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/deep", element: <Deep /> },
  ]);
  return {
    app: <DataRouterProvider router={router} />,
    navigateHome: () => {
      void router.navigate("/", { replace: true });
    },
  };
};

// Admin. BrowserRouter doesn't see replaceState, so the remount picks up
// the new address.
const reactBrowserRouter = (): RouterSetup => ({
  app: (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/deep" element={<Deep />} />
      </Routes>
    </BrowserRouter>
  ),
  navigateHome: () => window.history.replaceState(null, "", "/"),
});

beforeEach(() => {
  // TanStack Router scrolls on navigation, which jsdom doesn't support.
  window.scrollTo = jest.fn();
});

afterEach(() => window.history.replaceState(null, "", "/"));

describe.each([
  { name: "TanStack Router", setup: tanstackRouter },
  { name: "React Router data router", setup: reactDataRouter },
  { name: "React Router BrowserRouter", setup: reactBrowserRouter },
])("AuthProvider with $name", ({ setup }) => {
  const renderOnDeepPage = async (navigateHome?: () => void) => {
    window.history.replaceState(null, "", "/deep");
    const router = setup();
    const client = createFakeAuthClient({
      status: "signedIn",
      user: makeUser(),
    });
    const queryClient = new QueryClient();
    queryClient.setQueryData(["items"], ["user-a's item"]);
    const aboveRenders = jest.fn();
    const Above = ({ children }: { children: ReactNode }) => {
      aboveRenders();
      return <section>{children}</section>;
    };

    render(
      <Above>
        <AuthProvider
          client={client}
          httpClient={httpClient}
          queryClient={queryClient}
          navigateHome={navigateHome ?? router.navigateHome}
        >
          {router.app}
        </AuthProvider>
      </Above>
    );
    expect(await screen.findByText("Deep page")).toBeInTheDocument();

    act(() =>
      client.emit("userChanged", {
        previous: makeUser("user-a"),
        current: makeUser("user-b"),
      })
    );
    return { queryClient, aboveRenders };
  };

  it("goes home on userChanged, with an empty cache and nothing above remounted", async () => {
    const { queryClient, aboveRenders } = await renderOnDeepPage();

    expect(await screen.findByText("Home page")).toBeInTheDocument();
    expect(screen.queryByText("Deep page")).not.toBeInTheDocument();
    expect(window.location.pathname).toBe("/");
    expect(queryClient.getQueryData(["items"])).toBeUndefined();
    expect(aboveRenders).toHaveBeenCalledTimes(1);
  });

  it("stays on the deep page without navigateHome, so the remount alone isn't enough", async () => {
    await renderOnDeepPage(() => {});
    await act(() => new Promise((resolve) => setTimeout(resolve, 50)));

    expect(screen.getByText("Deep page")).toBeInTheDocument();
    expect(window.location.pathname).toBe("/deep");
  });
});
