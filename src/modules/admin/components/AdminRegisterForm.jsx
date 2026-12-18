import { useState } from "react";
import Link from "next/link";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Link as MuiLink,
  TextField,
  Typography,
} from "@mui/material";
import PasswordField from "@/shared/components/PasswordField";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import { ADMIN_SUPPORT_PHONE } from "@/modules/admin/constants";
import { ADMIN_DEMO_TOKEN } from "@/modules/admin/demo";
import { useAdmin } from "@/modules/admin/context/AdminContext";

const EMPTY = {
  full_name: "",
  organization: "FRBCA",
  email: "",
  username: "",
  password: "",
  confirm_password: "",
};

const twoCol = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
};

export default function AdminRegisterForm() {
  const { login } = useAdmin();
  const { showSnackbar } = useSnackbar();
  const [form, setForm] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setDone("");

    if (form.password !== form.confirm_password) {
      showSnackbar("Passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      login(ADMIN_DEMO_TOKEN, {
        username: form.username.trim(),
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        organization: form.organization.trim() || "FRBCA",
        role: "Program admin",
      });
    } catch (err) {
      showSnackbar(err.message || "Could not create the admin account.");
      setDone("");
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
          Admin registration
        </Typography>
        <Typography sx={{ color: "text.muted" }}>
          Create a staff login to review household registrations.
        </Typography>

        {done && <Alert severity="success">{done}</Alert>}

        <TextField
          label="Full name"
          name="full_name"
          autoComplete="name"
          required
          value={form.full_name}
          onChange={onChange}
        />
        <Box sx={twoCol}>
          <TextField
            label="Organization"
            name="organization"
            required
            value={form.organization}
            onChange={onChange}
          />
          <TextField
            label="Work email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={onChange}
          />
        </Box>
        <TextField
          label="Username"
          name="username"
          autoComplete="username"
          required
          value={form.username}
          onChange={onChange}
        />
        <Box sx={twoCol}>
          <PasswordField
            label="Password"
            name="password"
            autoComplete="new-password"
            required
            value={form.password}
            onChange={onChange}
          />
          <PasswordField
            label="Confirm password"
            name="confirm_password"
            autoComplete="new-password"
            required
            value={form.confirm_password}
            onChange={onChange}
          />
        </Box>

        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? "Creating account…" : "Create admin account"}
        </Button>

        <Typography variant="body2">
          Already have access?{" "}
          <MuiLink component={Link} href="/admin/signin" underline="hover">
            Sign in
          </MuiLink>
        </Typography>
        <Typography variant="body2">
          Need help? Call FRBCA at {ADMIN_SUPPORT_PHONE}.
        </Typography>
      </CardContent>
    </Card>
  );
}
