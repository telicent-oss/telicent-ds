import type { Meta, StoryObj } from "@storybook/react-vite";
import { QueryClient } from "@tanstack/react-query";
import {
  type AuthEventMap,
  AuthSignInError,
  type AuthState,
  type UserInfo,
} from "@telicent-oss/fe-auth-lib";
import { useState, useSyncExternalStore } from "react";

import { Button } from "../../components/buttons";
import { Text } from "../../components/data-display/Text/Text";
import { FlexBox } from "../../components/layout";
import { SignedOutScreen } from "./components/SignedOutScreen";
import { SignInRequiredDialog } from "./components/SignInRequiredDialog";
import { AuthProvider, type AuthProviderClient } from "./context/AuthProvider";
import { createRequestApi } from "./index";

const meta = {
  title: "candidate-packages/auth-flow",
} satisfies Meta;

export default meta;

type AuthFlowStory = StoryObj<typeof meta>;

const noop = () => {};

export const SignInRequired: AuthFlowStory = {
  render: () => <SignInRequiredDialog open onLogin={noop} problem={null} />,
};

export const SignInRequiredPopupBlocked: AuthFlowStory = {
  render: () => (
    <SignInRequiredDialog open onLogin={noop} problem="popupBlocked" />
  ),
};

export const SignInRequiredPopupClosed: AuthFlowStory = {
  render: () => (
    <SignInRequiredDialog open onLogin={noop} problem="popupClosed" />
  ),
};

export const SignedOut: AuthFlowStory = {
  render: () => <SignedOutScreen reason={null} onSignIn={noop} />,
};

export const SignedOutAccountInactive: AuthFlowStory = {
  render: () => <SignedOutScreen reason="accountInactive" onSignIn={noop} />,
};

const storyUser: UserInfo = {
  sub: "story-user",
  email: "story-user@example.com",
  preferred_name: "Story User",
  iss: "https://auth.example.telicent.live",
  aud: "story-client",
  exp: 2_000_000_000,
  iat: 1_700_000_000,
  jti: "jti-story-user",
};

interface StoryAuthClient extends AuthProviderClient {
  setState: (partial: Partial<AuthState>) => void;
}

// Stands in for AuthClient in Storybook. The buttons below set its state.
const createStoryAuthClient = (): StoryAuthClient => {
  let state: AuthState = Object.freeze({
    status: "loading",
    user: null,
    mode: null,
    error: null,
  });
  const listeners = new Set<() => void>();
  const setState = (partial: Partial<AuthState>) => {
    state = Object.freeze({ ...state, ...partial });
    listeners.forEach((listener) => listener());
  };
  const signIn = () =>
    setState({ status: "signedIn", user: storyUser, error: null });

  return {
    start: () => Promise.resolve(),
    getState: () => state,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    on: <K extends keyof AuthEventMap>(
      _name: K,
      _handler: (event: AuthEventMap[K]) => void
    ) => noop,
    signInWithPopup: () => {
      signIn();
      return Promise.resolve(storyUser);
    },
    signInWithRedirect: () => {
      signIn();
      return Promise.resolve();
    },
    signOut: () => {
      setState({ status: "signedOut", user: null, error: null });
      return Promise.resolve();
    },
    attachTo: () => noop,
    setState,
  };
};

const StateButtons = ({ client }: { client: StoryAuthClient }) => {
  const { status } = useSyncExternalStore(client.subscribe, client.getState);

  return (
    <FlexBox direction="row" sx={{ gap: 1, p: 2, alignItems: "center" }}>
      <Text>Status: {status}</Text>
      <Button
        id="story-loading"
        onClick={() => client.setState({ status: "loading", error: null })}
      >
        Loading
      </Button>
      <Button
        id="story-signed-in"
        onClick={() =>
          client.setState({ status: "signedIn", user: storyUser, error: null })
        }
      >
        Signed in
      </Button>
      <Button
        id="story-expired"
        onClick={() => client.setState({ status: "expired", error: null })}
      >
        Expired
      </Button>
      <Button
        id="story-expired-popup-blocked"
        onClick={() =>
          client.setState({
            status: "expired",
            error: new AuthSignInError("popupBlocked"),
          })
        }
      >
        Expired, popup blocked
      </Button>
      <Button id="story-signed-out" onClick={() => void client.signOut()}>
        Signed out
      </Button>
    </FlexBox>
  );
};

const ProviderStatesDemo = () => {
  const [client] = useState(createStoryAuthClient);
  const [{ instance }] = useState(() => createRequestApi());
  const [queryClient] = useState(() => new QueryClient());

  return (
    <>
      <StateButtons client={client} />
      <AuthProvider
        client={client}
        httpClient={instance}
        queryClient={queryClient}
        navigateHome={noop}
      >
        <Text sx={{ p: 2 }}>The app shows here when signed in.</Text>
      </AuthProvider>
    </>
  );
};

export const ProviderStates: AuthFlowStory = {
  render: () => <ProviderStatesDemo />,
};
