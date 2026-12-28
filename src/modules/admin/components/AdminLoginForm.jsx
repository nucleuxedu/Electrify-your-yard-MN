import { useState } from "react";
import Link from "next/link";
import {
  Alert,
  Button,
  Card,
  CardContent,
  Link as MuiLink,
  TextField,
  Typography,
} from "@mui/material";
import ForgotPasswordDialog from "@/shared/components/ForgotPasswordDialog";
import PasswordField from "@/shared/components/PasswordField";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import { login as loginRequest } from "@/shared/api/auth";
import { revokeSession } from "@/shared/api/client";
import { sessionFromReply } from "@/shared/api/session";
import { ADMIN_SUPPORT_PHONE } from "@/modules/admin/constants";
import {
  ADMIN_DEMO_PASSWORD,
  ADMIN_DEMO_TOKEN,
  ADMIN_DEMO_USERNAME,
  isAdminDemoLogin,
} from "@/modules/admin/demo";
import { isAdminAccount, useAdmin } from "@/modules/admin/context/AdminContext";

export default function AdminLoginForm() {
  const { login } = useAdmin();
  const { showSnackbar } = useSnackbar();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      if (isAdminDemoLogin(username.trim(), password)) {
        login(ADMIN_DEMO_TOKEN);
        return;
      }
      const reply = await loginRequest(username.trim(), password);
      if (reply?.user && !isAdminAccount(reply.user)) {
        revokeSession(sessionFromReply(reply)).catch(() => {});
        showSnackbar("This is not an admin account. Use the retailer login.");
        return;
      }
      login(reply);
    } catch (err) {
      showSnackbar(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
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
          Admin login
        </Typography>
        <Typography sx={{ color: "text.muted" }}>
          For FRBCA staff reviewing public registrations.
        </Typography>
        {/* <Alert severity="info">
          Demo login: <strong>{ADMIN_DEMO_USERNAME}</strong> /{" "}
          <strong>{ADMIN_DEMO_PASSWORD}</strong>
        </Alert> */}
        <TextField
          label="Username"
          id="admin-username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <PasswordField
          label="Password"
          id="admin-password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Typography variant="body2" sx={{ alignSelf: "flex-end", mt: -1 }}>
          <MuiLink
            component="button"
            type="button"
            underline="hover"
            onClick={() => setForgotOpen(true)}
            sx={{
              border: 0,
              background: "none",
              p: 0,
              cursor: "pointer",
              font: "inherit",
            }}
          >
            Forgot password?
          </MuiLink>
        </Typography>
        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
        <Typography variant="body2">
          New admin?{" "}
          <MuiLink component={Link} href="/admin/register" underline="hover">
            Create an admin account
          </MuiLink>
        </Typography>
        <Typography variant="body2">
          Trouble signing in? Call FRBCA at {ADMIN_SUPPORT_PHONE}.
        </Typography>
      </CardContent>
    </Card>
    <ForgotPasswordDialog
      open={forgotOpen}
      onClose={() => setForgotOpen(false)}
      audience="admin account"
    />
    </>
  );
}
