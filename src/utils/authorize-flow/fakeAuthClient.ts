import type {
  AuthClient,
  AuthEventMap,
  AuthState,
  UserInfo,
} from "@telicent-oss/fe-auth-lib";

// Stands in for AuthClient in tests. State and events are set by the test.
export interface FakeAuthClient {
  start: jest.Mock<Promise<void>, []>;
  getState: () => AuthState;
  subscribe: (listener: () => void) => () => void;
  on: AuthClient["on"];
  signInWithPopup: jest.Mock<Promise<UserInfo>, []>;
  signInWithRedirect: jest.Mock<Promise<void>, []>;
  signOut: jest.Mock<Promise<void>, []>;
  attachTo: jest.Mock<() => void, [unknown]>;
  setState: (partial: Partial<AuthState>) => void;
  emit: <K extends keyof AuthEventMap>(name: K, event: AuthEventMap[K]) => void;
}

export const makeUser = (sub = "user-a"): UserInfo => ({
  sub,
  email: `${sub}@example.com`,
  preferred_name: sub,
  iss: "https://auth.example.telicent.live",
  aud: "test-client",
  exp: 2_000_000_000,
  iat: 1_700_000_000,
  jti: `jti-${sub}`,
});

export const createFakeAuthClient = (
  initial: Partial<AuthState> = {}
): FakeAuthClient => {
  // A new object on every change, as the real client does, so
  // useSyncExternalStore sees it.
  let state: AuthState = Object.freeze({
    status: "loading",
    user: null,
    mode: null,
    error: null,
    ...initial,
  });
  const listeners = new Set<() => void>();
  const handlers: {
    [K in keyof AuthEventMap]: Set<(event: AuthEventMap[K]) => void>;
  } = {
    userChanged: new Set(),
    resumed: new Set(),
    signedOut: new Set(),
  };

  return {
    start: jest.fn(() => Promise.resolve()),
    getState: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    on: (name, handler) => {
      handlers[name].add(handler);
      return () => handlers[name].delete(handler);
    },
    signInWithPopup: jest.fn(() => Promise.resolve(makeUser())),
    signInWithRedirect: jest.fn(() => Promise.resolve()),
    signOut: jest.fn(() => Promise.resolve()),
    attachTo: jest.fn<() => void, [unknown]>(() => jest.fn()),
    setState: (partial) => {
      state = Object.freeze({ ...state, ...partial });
      listeners.forEach((listener) => listener());
    },
    emit: (name, event) => {
      handlers[name].forEach((handler) => handler(event));
    },
  };
};
