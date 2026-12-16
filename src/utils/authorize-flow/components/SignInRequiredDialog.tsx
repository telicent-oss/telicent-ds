import { useId } from "react";

import { Button } from "../../../components/buttons";
import { H3, Text } from "../../../components/data-display/Text/Text";
import { Alert } from "../../../components/feedback";
import { FlexBox } from "../../../components/layout";
import { Modal } from "../../../components/utils/Modal/Modal";
import { signInErrorMessage } from "../utils/signInErrorMessage";

export interface SignInRequiredDialogProps {
  open: boolean;
  onLogin: () => void;
  problem: "popupBlocked" | "popupClosed" | null;
}

// No way to close it except signing in: Escape and backdrop clicks do nothing.
const ignoreClose = () => {};

const PROBLEM_IDS = {
  popupBlocked: "sign-in-required-popup-blocked",
  popupClosed: "sign-in-required-popup-closed",
} as const;

export const SignInRequiredDialog = ({
  open,
  onLogin,
  problem,
}: SignInRequiredDialogProps) => {
  const titleId = useId();

  return (
    <Modal
      id="sign-in-required-dialog"
      open={open}
      onClose={ignoreClose}
      hideCloseButton
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <FlexBox sx={{ p: 2, gap: 2 }}>
        <H3 id={titleId}>You are not signed in</H3>
        <Text>
          Your session has expired. Login to continue. Your work on this page is
          kept.
        </Text>
        {problem && (
          <Alert id={PROBLEM_IDS[problem]} severity="warning">
            {signInErrorMessage(problem)}
          </Alert>
        )}
        <FlexBox direction="row" ml="auto">
          <Button
            id="sign-in-required-login"
            variant="primary"
            size="large"
            onClick={onLogin}
          >
            Login
          </Button>
        </FlexBox>
      </FlexBox>
    </Modal>
  );
};
