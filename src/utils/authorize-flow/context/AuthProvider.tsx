import type { QueryClient } from "@tanstack/react-query";
import type { AuthClient, AxiosLikeInstance } from "@telicent-oss/fe-auth-lib";
import {
  Fragment,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

import { APP_READY_CLASS, OVERLAY_ID } from "../../../app-loader/loaderMarkup";
import { LinearProgress } from "../../../components/feedback";
import { SignedOutScreen } from "../components/SignedOutScreen";
import { SignInRequiredDialog } from "../components/SignInRequiredDialog";
import { isPublicPath } from "../utils/isPublicPath";
import { AuthContext } from "./AuthContext";

// The parts of AuthClient that AuthProvider uses.
export type AuthProviderClient = Pick<
  AuthClient,
  | "start"
  | "getState"
  | "subscribe"
  | "on"
  | "signInWithPopup"
  | "signInWithRedirect"
  | "signOut"
  | "attachTo"
>;

export interface AuthProviderProps<C extends object, R> {
  client: AuthProviderClient;
  httpClient: AxiosLikeInstance<C, R>;
  queryClient: QueryClient;
  navigateHome: () => void;
  publicPaths?: readonly string[];
  children: ReactNode;
}

// StrictMode runs effects twice. This keeps start() to one call per client.
const startedClients = new WeakSet<AuthProviderClient>();

export const AuthProvider = <C extends object, R>({
  client,
  httpClient,
  queryClient,
  navigateHome,
  publicPaths = [],
  children,
}: AuthProviderProps<C, R>) => {
  // AuthClient's methods aren't bound, so call them through the client.
  const subscribe = useCallback(
    (listener: () => void) => client.subscribe(listener),
    [client]
  );
  const getState = useCallback(() => client.getState(), [client]);
  const { status, error } = useSyncExternalStore(subscribe, getState);

  // Apps using the ds app loader already show an overlay while loading.
  const [hasAppLoader] = useState(
    () => document.getElementById(OVERLAY_ID) !== null
  );

  // Public pages, such as /health, open without login.
  const [isPublic] = useState(() =>
    isPublicPath(window.location.pathname, publicPaths)
  );

  // A new key remounts the children, so the router starts again from home.
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    if (isPublic) return;
    return client.attachTo(httpClient);
  }, [client, httpClient, isPublic]);

  useEffect(() => {
    if (isPublic || startedClients.has(client)) return;
    startedClients.add(client);
    void client.start();
  }, [client, isPublic]);

  // The app adds app-ready once it is signed in and its data has loaded.
  // It never does when signed out or on a public page, so ds adds it here.
  useEffect(() => {
    if (isPublic || status === "signedOut") {
      document.body.classList.add(APP_READY_CLASS);
    }
  }, [isPublic, status]);

  // Signed out here or in another tab: drop the old user's data.
  // A different user signed in: drop the data and start again from home.
  useEffect(() => {
    const offSignedOut = client.on("signedOut", () => queryClient.clear());
    const offUserChanged = client.on("userChanged", () => {
      queryClient.clear();
      navigateHome();
      setResetKey((key) => key + 1);
    });
    return () => {
      offSignedOut();
      offUserChanged();
    };
  }, [client, queryClient, navigateHome]);

  const signIn = useCallback(() => {
    void client.signInWithRedirect();
  }, [client]);

  // Browsers only allow a popup straight from a click, so nothing is
  // awaited first. The box reads any problem from the client's state,
  // so the rejection itself isn't needed.
  const signInWithPopup = useCallback(() => {
    client.signInWithPopup().catch(() => {});
  }, [client]);

  if (isPublic) {
    return (
      <AuthContext.Provider value={client}>{children}</AuthContext.Provider>
    );
  }

  if (status === "loading") {
    return hasAppLoader ? null : (
      <LinearProgress id="auth-loading" aria-label="Signing in" />
    );
  }

  if (status === "signedOut") {
    return <SignedOutScreen reason={error?.code ?? null} onSignIn={signIn} />;
  }

  const popupProblem =
    error?.code === "popupBlocked" || error?.code === "popupClosed"
      ? error.code
      : null;

  return (
    <AuthContext.Provider value={client}>
      <Fragment key={resetKey}>{children}</Fragment>
      <SignInRequiredDialog
        open={status === "expired"}
        onLogin={signInWithPopup}
        problem={popupProblem}
      />
    </AuthContext.Provider>
  );
};
