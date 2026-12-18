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
import { api } from "@/shared/api/client";
import PasswordField from "@/shared/components/PasswordField";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import { SUPPORT_PHONE } from "@/modules/portal/constants";
import {
  DEMO_PASSWORD,
  DEMO_TOKEN,
  DEMO_USERNAME,
  isDemoLogin,
} from "@/modules/portal/demo";
import { usePortal } from "@/modules/portal/context/PortalContext";

export default function LoginForm() {
  const { login } = usePortal();
  const { showSnackbar } = useSnackbar();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      if (isDemoLogin(username.trim(), password)) {
        login(DEMO_TOKEN);
        return;
      }
      const reply = await api("auth/login/", {
        method: "POST",
        json: { username: username.trim(), password },
      });
      login(reply.token);
    } catch (err) {
      showSnackbar(
        err.status === 400
          ? "The username or password is not right."
          : err.message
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
          sx={{
            color: "text.primary",
            fontSize: "1.75rem"
          }}>
          Retailer login
        </Typography>
        <Typography sx={{
          color: "text.muted"
        }}>
          For stores enrolled in Electrify Your Yard MN.
        </Typography>
        {/* <Alert severity="info">
          Demo login: <strong>{DEMO_USERNAME}</strong> /{" "}
          <strong>{DEMO_PASSWORD}</strong>
        </Alert> */}
        <TextField
          label="Username"
          id="username"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <PasswordField
          label="Password"
          id="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </Button>
        <Typography variant="body2">
          New retailer?{" "}
          <MuiLink component={Link} href="/portal/register" underline="hover">
            Register your store
          </MuiLink>
        </Typography>
        <Typography variant="body2">
          Trouble signing in? Call FRBCA at {SUPPORT_PHONE}.
        </Typography>
      </CardContent>
    </Card>
  );
}
