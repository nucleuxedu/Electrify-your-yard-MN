import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useSnackbar } from "@/shared/components/SnackbarAlert";
import { usePortal } from "@/modules/portal/context/PortalContext";

const twoCol = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
};

function emptyForm() {
  return {
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    username: "",
    store_name: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "MN",
    zip_code: "",
    store_phone: "",
    hours: "",
    website: "",
  };
}

function formFromMe(me) {
  const retailer = me?.retailer || {};
  return {
    first_name: me?.first_name || "",
    last_name: me?.last_name || "",
    email: me?.email || "",
    phone: me?.phone || retailer.phone || "",
    username: me?.username || "",
    store_name: retailer.name || "",
    address_line1: retailer.address_line1 || "",
    address_line2: retailer.address_line2 || "",
    city: retailer.city || "",
    state: retailer.state || "MN",
    zip_code: retailer.zip_code || "",
    store_phone: retailer.phone || "",
    hours: retailer.hours || "",
    website: retailer.website || "",
  };
}

export default function RetailerProfile() {
  const { me, updateMe } = usePortal();
  const { showSnackbar } = useSnackbar();
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (me) setForm(formFromMe(me));
  }, [me]);

  function onChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      updateMe({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        username: form.username.trim(),
        retailer: {
          ...(me?.retailer || {}),
          name: form.store_name.trim(),
          address_line1: form.address_line1.trim(),
          address_line2: form.address_line2.trim(),
          city: form.city.trim(),
          state: form.state.trim() || "MN",
          zip_code: form.zip_code.trim(),
          phone: form.store_phone.trim(),
          hours: form.hours.trim(),
          website: form.website.trim(),
        },
      });
      showSnackbar("Profile saved.", "success");
    } finally {
      setBusy(false);
    }
  }

  if (!me) {
    return (
      <Stack sx={{ alignItems: "center", py: 8 }}>
        <CircularProgress />
      </Stack>
    );
  }

  return (
    <Stack spacing={3}>
      <Stack spacing={0.75}>
        <Typography
          variant="h1"
          sx={{ color: "text.primary", fontSize: { xs: "1.75rem", sm: "2rem" } }}
        >
          Your profile
        </Typography>
        <Typography sx={{ color: "text.muted" }}>
          Account and store details for {me.retailer?.name || "your retailer login"}.
        </Typography>
      </Stack>

      <Card>
        <CardContent
          component="form"
          onSubmit={submit}
          sx={{
            p: { xs: 2.5, sm: 3 },
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
          }}
        >
          <Box>
            <Typography sx={{ fontWeight: 700, color: "text.primary", mb: 1.5 }}>
              Account
            </Typography>
            <Box sx={twoCol}>
              <TextField
                label="First name"
                name="first_name"
                value={form.first_name}
                onChange={onChange}
              />
              <TextField
                label="Last name"
                name="last_name"
                value={form.last_name}
                onChange={onChange}
              />
              <TextField
                label="Username"
                name="username"
                value={form.username}
                onChange={onChange}
                required
              />
              <TextField
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
              />
              <TextField
                label="Phone"
                name="phone"
                value={form.phone}
                onChange={onChange}
              />
            </Box>
          </Box>

          <Box>
            <Typography sx={{ fontWeight: 700, color: "text.primary", mb: 1.5 }}>
              Store
            </Typography>
            <Stack spacing={2}>
              <TextField
                label="Store name"
                name="store_name"
                value={form.store_name}
                onChange={onChange}
                required
              />
              <TextField
                label="Street address"
                name="address_line1"
                value={form.address_line1}
                onChange={onChange}
              />
              <TextField
                label="Apartment or unit"
                name="address_line2"
                value={form.address_line2}
                onChange={onChange}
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
                  name="city"
                  value={form.city}
                  onChange={onChange}
                />
                <TextField
                  label="State"
                  name="state"
                  value={form.state}
                  onChange={onChange}
                  slotProps={{ htmlInput: { maxLength: 2 } }}
                />
                <TextField
                  label="ZIP code"
                  name="zip_code"
                  value={form.zip_code}
                  onChange={onChange}
                  slotProps={{ htmlInput: { maxLength: 5 } }}
                />
              </Box>
              <Box sx={twoCol}>
                <TextField
                  label="Store phone"
                  name="store_phone"
                  value={form.store_phone}
                  onChange={onChange}
                />
                <TextField
                  label="Hours"
                  name="hours"
                  value={form.hours}
                  onChange={onChange}
                />
              </Box>
              <TextField
                label="Website"
                name="website"
                value={form.website}
                onChange={onChange}
              />
            </Stack>
          </Box>

          <Stack direction="row" spacing={1.5} useFlexGap sx={{ flexWrap: "wrap" }}>
            <Button type="submit" variant="contained" size="large" disabled={busy}>
              {busy ? "Saving…" : "Save profile"}
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
