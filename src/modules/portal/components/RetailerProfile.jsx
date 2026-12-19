import {
  Box,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { usePortal } from "@/modules/portal/context/PortalContext";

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

export default function RetailerProfile() {
  const { me } = usePortal();

  if (!me) {
    return (
      <Stack sx={{ alignItems: "center", py: 8 }}>
        <CircularProgress />
      </Stack>
    );
  }

  const retailer = me.retailer || {};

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
          Account and store details for {retailer.name || "your retailer login"}.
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
              <Field label="Username" value={me.username} />
              <Field label="Email" value={me.email} />
            </Box>
          </Box>

          <Box>
            <Typography sx={{ fontWeight: 700, color: "text.primary", mb: 1.5 }}>
              Store
            </Typography>
            <Stack spacing={2}>
              <Field label="Store name" value={retailer.name} />
              <Field label="Street address" value={retailer.address_line1} />
              <Box
                sx={{
                  display: "grid",
                  gap: 2,
                  gridTemplateColumns: { xs: "1fr", sm: "1.4fr 0.6fr 0.8fr" },
                }}
              >
                <Field label="City" value={retailer.city} />
                <Field label="State" value={retailer.state} />
                <Field label="ZIP code" value={retailer.zip_code} />
              </Box>
              <Box sx={twoCol}>
                <Field label="Phone" value={retailer.phone} />
                <Field label="Hours" value={retailer.hours} />
              </Box>
              <Field label="Website" value={retailer.website} />
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Stack>
  );
}
