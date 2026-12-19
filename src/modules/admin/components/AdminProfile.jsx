import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useAdmin } from "@/modules/admin/context/AdminContext";

const twoCol = {
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
};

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
              <TextField
                label="Full name"
                value={me.full_name || ""}
                slotProps={{ input: { readOnly: true } }}
              />
              <TextField
                label="Username"
                value={me.username || ""}
                slotProps={{ input: { readOnly: true } }}
              />
              <TextField
                label="Work email"
                value={me.email || ""}
                slotProps={{ input: { readOnly: true } }}
              />
              <TextField
                label="Role"
                value={me.role || ""}
                slotProps={{ input: { readOnly: true } }}
              />
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
}
