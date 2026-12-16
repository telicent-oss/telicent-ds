import type { AuthSignInErrorCode } from "@telicent-oss/fe-auth-lib";

import { Button } from "../../../components/buttons";
import { H1, Text } from "../../../components/data-display/Text/Text";
import { Alert } from "../../../components/feedback";
import { Container, FlexBox } from "../../../components/layout";
import { signInErrorMessage } from "../utils/signInErrorMessage";

export interface SignedOutScreenProps {
  reason: AuthSignInErrorCode | null;
  onSignIn: () => void;
}

export const SignedOutScreen = ({ reason, onSignIn }: SignedOutScreenProps) => (
  <Container id="signed-out-screen" maxWidth="sm" role="main">
    <FlexBox sx={{ py: 8, gap: 3 }}>
      <H1>You&apos;ve signed out</H1>
      <Text>Sign in again to carry on using this app.</Text>
      {reason && (
        <Alert id="signed-out-error" severity="error">
          {signInErrorMessage(reason)}
        </Alert>
      )}
      <FlexBox direction="row">
        <Button
          id="signed-out-sign-in"
          variant="primary"
          size="large"
          onClick={onSignIn}
        >
          Sign in
        </Button>
      </FlexBox>
    </FlexBox>
  </Container>
);
