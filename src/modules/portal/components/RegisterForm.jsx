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
import { registerRetailer } from "@/modules/portal/api/register";
import { SUPPORT_PHONE } from "@/modules/portal/constants";
import { usePortal } from "@/modules/portal/context/PortalContext";
import PasswordField from "@/shared/components/PasswordField";
import { useSnackbar } from "@/shared/components/SnackbarAlert";

const EMPTY = {
  name: "",
  address_line1: "",
  city: "",
  state: "MN",
  zip_code: "",
  phone: "",
  hours: "",
  website: "",
  username: "",
  email: "",
  password: "",
  confirm_password: "",
};

const twoCol = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
};

function fieldText(fields, key) {
  const value = fields?.[key];
  if (!value) return "";
  return [].concat(value).join(" ");
}

function trimForm(form) {
  return {
    name: form.name.trim(),
    address_line1: form.address_line1.trim(),
    city: form.city.trim(),
    state: form.state.trim(),
    zip_code: form.zip_code.trim(),
    phone: form.phone.trim(),
    hours: form.hours.trim(),
    website: form.website.trim(),
    username: form.username.trim(),
    email: form.email.trim(),
    password: form.password,
    confirm_password: form.confirm_password,
  };
}

export default function RegisterForm() {
  const { login } = usePortal();
  const { showSnackbar } = useSnackbar();
  const [form, setForm] = useState(EMPTY);
  const [fields, setFields] = useState({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function fieldProps(name) {
    return {
      name,
      value: form[name],
      onChange,
      error: Boolean(fields[name]),
      helperText: fieldText(fields, name),
    };
  }

  async function submit(event) {
    event.preventDefault();
    setFields({});
    setDone("");

    if (form.password.length < 8) {
      setFields({ password: "Password must contain at least 8 characters." });
      showSnackbar("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirm_password) {
      setFields({ confirm_password: "Passwords do not match." });
      showSnackbar("Passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      const reply = await registerRetailer(trimForm(form));

      if (reply?.access || reply?.token) {
        login(reply);
        return;
      }

      setDone(
        "Your store is registered. Sign in with the username and password you just created."
      );
      setForm(EMPTY);
    } catch (err) {
      const nextFields = err.fields || {};
      setFields(nextFields);
      if (err.status === 400 && !nextFields.detail) {
        showSnackbar("Please check the highlighted fields.");
      } else {
        showSnackbar(err.message);
      }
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
            fontSize: "1.75rem",
          }}
        >
          Retailer registration
        </Typography>
        <Typography sx={{ color: "text.muted" }}>
          Create a store login for Electrify Your Yard MN.
        </Typography>

        {done && <Alert severity="success">{done}</Alert>}

        <Typography variant="subtitle2" sx={{ color: "text.primary", mt: 0.5 }}>
          Store
        </Typography>
        <TextField
          label="Store name"
          autoComplete="organization"
          required
          {...fieldProps("name")}
        />
        <Box sx={twoCol}>
          <TextField
            label="Phone"
            autoComplete="tel"
            required
            {...fieldProps("phone")}
          />
          <TextField
            label="Hours"
            placeholder="Monday-Friday 9 AM to 6 PM"
            required
            {...fieldProps("hours")}
          />
        </Box>
        <TextField
          label="Website"
          type="url"
          autoComplete="url"
          placeholder="https://example.com"
          {...fieldProps("website")}
        />

        <Typography variant="subtitle2" sx={{ color: "text.primary", mt: 0.5 }}>
          Address
        </Typography>
        <TextField
          label="Street address"
          autoComplete="address-line1"
          required
          {...fieldProps("address_line1")}
        />
        <Box
          sx={{
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", sm: "1.4fr 0.6fr 0.8fr" },
          }}
        >
          <TextField
            label="City"
            autoComplete="address-level2"
            required
            {...fieldProps("city")}
          />
          <TextField
            label="State"
            autoComplete="address-level1"
            required
            {...fieldProps("state")}
          />
          <TextField
            label="ZIP code"
            autoComplete="postal-code"
            required
            {...fieldProps("zip_code")}
          />
        </Box>

        <Typography variant="subtitle2" sx={{ color: "text.primary", mt: 0.5 }}>
          Account
        </Typography>
        <Box sx={twoCol}>
          <TextField
            label="Username"
            autoComplete="username"
            required
            {...fieldProps("username")}
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            required
            {...fieldProps("email")}
          />
        </Box>
        <Box sx={twoCol}>
          <PasswordField
            label="Password"
            autoComplete="new-password"
            required
            {...fieldProps("password")}
            helperText={
              fieldText(fields, "password") ||
              "Password must contain at least 8 characters."
            }
            slotProps={{ htmlInput: { minLength: 8 } }}
          />
          <PasswordField
            label="Confirm password"
            autoComplete="new-password"
            required
            {...fieldProps("confirm_password")}
          />
        </Box>

        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? "Registering…" : "Register store"}
        </Button>

        <Typography variant="body2">
          Already enrolled?{" "}
          <MuiLink component={Link} href="/portal/signin" underline="hover">
            Sign in
          </MuiLink>
        </Typography>
        <Typography variant="body2">
          Need help? Call FRBCA at {SUPPORT_PHONE}.
        </Typography>
      </CardContent>
    </Card>
  );
}
