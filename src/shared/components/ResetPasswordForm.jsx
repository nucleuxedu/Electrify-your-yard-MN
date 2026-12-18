import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import { api } from "@/shared/api/client";
import PasswordField from "@/shared/components/PasswordField";
import { useSnackbar } from "@/shared/components/SnackbarAlert";

export default function ResetPasswordForm({
  title,
  description,
  signInHref,
  signInLabel,
}) {
  const router = useRouter();
  const { showSnackbar } = useSnackbar();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);

  const token =
    typeof router.query.token === "string" ? router.query.token : "";
  const uid = typeof router.query.uid === "string" ? router.query.uid : "";
  const ready = router.isReady;
  const missingToken = ready && !token;

  async function submit(event) {
    event.preventDefault();
    if (password !== confirm) {
      showSnackbar("The passwords do not match.");
      return;
    }
    if (password.length < 8) {
      showSnackbar("Use at least 8 characters for the new password.");
      return;
    }
    if (!token) {
      showSnackbar("This reset link is missing a token.");
      return;
    }

    setBusy(true);
    try {
      await api("auth/password-reset/confirm/", {
        method: "POST",
        json: {
          token,
          ...(uid ? { uid } : {}),
          password,
        },
      });
      showSnackbar("Password updated. You can sign in now.", "success");
      router.replace(signInHref);
    } catch (err) {
      showSnackbar(
        err.status === 400
          ? "This reset link is invalid or has expired."
          : err.message || "Could not reset the password."
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <CardContent
        component="form"
        onSubmit={submit}
        sx={{
          p: { xs: 2.5, sm: 3 },
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography
          variant="h1"
          sx={{ color: "text.primary", fontSize: "1.75rem" }}
        >
          {title}
        </Typography>
        <Typography sx={{ color: "text.muted" }}>{description}</Typography>

        {missingToken && (
          <Alert severity="warning">
            This page needs a valid reset link from your email. Request a new
            one from the{" "}
            <MuiLink component={Link} href={signInHref} underline="hover">
              sign-in page
            </MuiLink>
            .
          </Alert>
        )}

        <PasswordField
          label="New password"
          id="new-password"
          name="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          disabled={missingToken}
        />
        <PasswordField
          label="Confirm new password"
          id="confirm-password"
          name="confirm_password"
          autoComplete="new-password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          required
          disabled={missingToken}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={busy || missingToken}
        >
          {busy ? "Saving…" : "Reset password"}
        </Button>
        <Typography variant="body2">
          <MuiLink component={Link} href={signInHref} underline="hover">
            {signInLabel}
          </MuiLink>
        </Typography>
      </CardContent>
    </Card>
  );
}
