import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Typography,
} from "@mui/material";
import { forgotPassword } from "@/shared/api/auth";
import { useSnackbar } from "@/shared/components/SnackbarAlert";

export default function ForgotPasswordDialog({
  open,
  onClose,
  audience = "account",
}) {
  const { showSnackbar } = useSnackbar();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) {
      setEmail("");
      setBusy(false);
    }
  }, [open]);

  async function submit(event) {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;

    setBusy(true);
    try {
      const reply = await forgotPassword(trimmed);
      showSnackbar(
        reply?.message ||
          "If an active account exists with this email, a password reset link has been sent.",
        "success"
      );
      onClose();
    } catch (err) {
      showSnackbar(err.message || "Could not send reset email.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={busy ? undefined : onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{
        paper: {
          component: "form",
          onSubmit: submit,
        },
      }}
    >
      <DialogTitle sx={{ fontFamily: '"Anton", Impact, sans-serif' }}>
        Forgot password
      </DialogTitle>
      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
        <Typography sx={{ color: "text.muted" }}>
          Enter the email for your {audience}. We&apos;ll send a link to reset
          your password.
        </Typography>
        <TextField
          autoFocus
          label="Email"
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          fullWidth
        />
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
        <Button onClick={onClose} disabled={busy}>
          Cancel
        </Button>
        <Button type="submit" variant="contained" disabled={busy}>
          {busy ? "Sending…" : "Send reset link"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
