import type {
  AuthSignInError,
  AuthStatus,
  UserInfo,
} from "@telicent-oss/fe-auth-lib";
import { useCallback, useContext, useSyncExternalStore } from "react";

import { AuthContext } from "./AuthContext";

export interface UseAuthResult {
  status: AuthStatus;
  user: UserInfo | null;
  error: AuthSignInError | null;
  signOut: () => Promise<void>;
}

export const useAuth = (): UseAuthResult => {
  const client = useContext(AuthContext);
  if (!client) throw new Error("useAuth must be used within an AuthProvider");

  // AuthClient's methods aren't bound, so call them through the client.
  const subscribe = useCallback(
    (listener: () => void) => client.subscribe(listener),
    [client]
  );
  const getState = useCallback(() => client.getState(), [client]);
  const signOut = useCallback(() => client.signOut(), [client]);

  const { status, user, error } = useSyncExternalStore(subscribe, getState);

  return { status, user, error, signOut };
};
