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
import { useAdmin } from "@/modules/admin/context/AdminContext";

const twoCol = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
};

function emptyForm() {
  return {
    full_name: "",
    email: "",
    phone: "",
    username: "",
    organization: "",
    role: "",
    title: "",
  };
}

function formFromMe(me) {
  return {
    full_name: me?.full_name || "",
    email: me?.email || "",
    phone: me?.phone || "",
    username: me?.username || "",
    organization: me?.organization || "",
    role: me?.role || "",
    title: me?.title || "",
  };
}

export default function AdminProfile() {
  const { me, updateMe } = useAdmin();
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
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        username: form.username.trim(),
        organization: form.organization.trim(),
        role: form.role.trim(),
        title: form.title.trim(),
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
          Staff account details for reviewing public registrations.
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
                label="Full name"
                name="full_name"
                value={form.full_name}
                onChange={onChange}
                required
              />
              <TextField
                label="Username"
                name="username"
                value={form.username}
                onChange={onChange}
                required
              />
              <TextField
                label="Work email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                required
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
              Role
            </Typography>
            <Box sx={twoCol}>
              <TextField
                label="Organization"
                name="organization"
                value={form.organization}
                onChange={onChange}
                required
              />
              <TextField
                label="Role"
                name="role"
                value={form.role}
                onChange={onChange}
              />
              <TextField
                label="Title"
                name="title"
                value={form.title}
                onChange={onChange}
                sx={{ gridColumn: { sm: "span 2" } }}
              />
            </Box>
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
