import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { useAdmin } from "@/modules/admin/context/AdminContext";

const twoCol = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
};

function display(value) {
  const text = String(value ?? "").trim();
  return text || "—";
}

function Field({ label, value }) {
  return (
    <Box>
      <Typography variant="body2" sx={{ color: "text.muted", mb: 0.25 }}>
        {label}
      </Typography>
      <Typography sx={{ color: "text.primary", fontWeight: 600 }}>
        {display(value)}
      </Typography>
    </Box>
  );
}

export default function AdminProfile() {
  const { me } = useAdmin();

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
              <Field label="Full name" value={me.full_name} />
              <Field label="Username" value={me.username} />
              <Field label="Work email" value={me.email} />
              <Field label="Role" value={me.role} />
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
}
