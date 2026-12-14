import Link from "next/link";
import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { usePortal } from "@/components/portal/PortalContext";

export default function PortalHeader({ active }) {
  const { me, signOut } = usePortal();

  const tabSx = (isActive) => ({
    color: isActive ? "text.primary" : "#d5ded8",
    bgcolor: isActive ? "#fff" : "transparent",
    border: "1.5px solid transparent",
    minHeight: 44,
    px: 1.75,
    fontWeight: 600,
    "&:hover": {
      bgcolor: isActive ? "#fff" : "rgba(255,255,255,0.08)",
      color: isActive ? "text.primary" : "#fff",
    },
  });

  return (
    <AppBar
      position="static"
      sx={{ bgcolor: "secondary.main", borderBottom: 0 }}
    >
      <Container maxWidth="md">
        <Toolbar
          disableGutters
          sx={{
            py: 1.5,
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: '"Space Grotesk", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: "1.0625rem",
                color: "#fff",
              }}
            >
              Electrify Your Yard MN
            </Typography>
            <Typography sx={{ color: "#c5d2ca", fontSize: "0.875rem" }}>
              {me?.retailer ? me.retailer.name : "Retailer portal"}
            </Typography>
          </Box>
          <Stack
            component="nav"
            direction="row"
            spacing={0.75}
            useFlexGap
            aria-label="Portal"
            sx={{
              flexWrap: "wrap"
            }}
          >
            <Button
              component={Link}
              href="/portal/sale"
              sx={tabSx(active === "sale")}
            >
              New sale
            </Button>
            <Button
              component={Link}
              href="/portal/history"
              sx={tabSx(active === "history")}
            >
              Past sales
            </Button>
            <Button onClick={signOut} sx={tabSx(false)}>
              Sign out
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
