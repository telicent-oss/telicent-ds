# Authorize flow integration guide

## How do I wire it into an app?

**Wrap the app in `AuthProvider`, above the router.** It starts the login client, shows the sign-in screens and clears old data when the user changes.

1. Create one `AuthClient` from `@telicent-oss/fe-auth-lib`, outside any component.
2. Create the app's axios instance with `createRequestApi`.
3. Pass both to `AuthProvider`, with the React Query client and a way to go home.

```tsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthClient } from "@telicent-oss/fe-auth-lib";
import { AuthProvider, createRequestApi } from "@telicent-oss/ds";

export const authClient = new AuthClient({
  clientId: "search",
  authServerUrl: AUTH_SERVER_URL,
  redirectUri: `${APP_URL}/callback`,
  popupRedirectUri: `${APP_URL}/popup-callback`,
  scope: "openid profile",
});
export const api = createRequestApi(API_URL);
const queryClient = new QueryClient();

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider
      client={authClient}
      httpClient={api.instance}
      queryClient={queryClient}
      navigateHome={() => router.navigate({ to: "/", replace: true })}
    >
      <RouterProvider router={router} />
    </AuthProvider>
  </QueryClientProvider>
);
```

Requests that don't use `api.instance`, such as `RdfService`, go through `authClient.fetch`. See the [fe-auth-lib integration guide](https://github.com/telicent-oss/rdf-libraries/blob/main/packages/fe-auth-lib/INTEGRATION_GUIDE.md).

## What does AuthProvider show?

| Status      | What the user sees                                               |
| ----------- | ---------------------------------------------------------------- |
| `loading`   | The app loader, or a progress bar if the app has none            |
| `signedIn`  | The app                                                          |
| `expired`   | The app, under a "You are not signed in" box with a Login button |
| `signedOut` | A "You've signed out" screen with a Sign in button               |

The "not signed in" box has no Close button. Signing in is the only way out, and the page underneath keeps the user's work.

## What should navigateHome do?

**It moves the router to `/` without a reload.** `AuthProvider` calls it when a different user signs in, then remounts the app. The remount alone leaves the router on the old page.

- TanStack Router: `() => router.navigate({ to: "/", replace: true })`
- React Router data router (`createBrowserRouter`): `() => router.navigate("/", { replace: true })`
- React Router `BrowserRouter`: `() => window.history.replaceState(null, "", "/")`

`BrowserRouter` must sit inside `AuthProvider`. It reads the new address when it remounts.

## How do I keep a page open without login?

Pass its path in `publicPaths`, for example `publicPaths={["/search/health"]}`. Paths match exactly, ignoring a trailing slash. `/health` doesn't make `/health/x` public.

## How do I read the user or sign out?

Call `useAuth()` anywhere inside `AuthProvider`. It returns `status`, `user`, `error` and `signOut`.

```tsx
const { user, signOut } = useAuth();
```

## When should the app add `app-ready`?

**Add it once the user is signed in and the first screen's data has loaded.** `AuthProvider` adds it itself on the signed-out screen and on public pages.

## What was removed?

| Removed                                                                      | Use instead                                                  |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `Callback`, `AuthRedirectUri` and their routes                               | Nothing. The library reads the return itself.                |
| `isAuthRedirect`                                                             | Nothing                                                      |
| `AuthModal`                                                                  | Shown by `AuthProvider`                                      |
| `withSessionHandling`                                                        | `AuthProvider`'s `queryClient` prop                          |
| `AuthEvent`, `broadcastAuthEvent`, `onAuthEvent`, `setupOAuthEventListeners` | `authClient.on(...)`                                         |
| `AuthContext`                                                                | `useAuth()`                                                  |
| `useAuth().login`, `.logout`, `.api`, `.authClient`, `.loading`              | `status` and `signOut`. Use your own `api` and `authClient`. |
| `createApi(url, authClient)`                                                 | `createRequestApi(url)`. `createApi` stays as an alias.      |
