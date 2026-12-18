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
import { usePortal } from "@/modules/portal/context/PortalContext";

export default function PortalHeader({ active }) {
  const { me, signOut } = usePortal();

  const tabSx = (isActive) => ({
    color: isActive ? "text.primary" : "#d5ded8",
    bgcolor: isActive ? "#fff" : "transparent",
    border: "1.5px solid transparent",
    minHeight: 40,
    px: { xs: 1.25, sm: 1.75 },
    fontWeight: 600,
    fontSize: { xs: "0.8125rem", sm: "0.875rem" },
    whiteSpace: "nowrap",
    flex: { xs: "1 1 auto", sm: "0 0 auto" },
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
      <Container maxWidth="md" sx={{ px: { xs: 2, sm: 3 } }}>
        <Toolbar
          disableGutters
          sx={{
            py: 1.5,
            gap: 1.5,
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontFamily: '"Space Grotesk", "Inter", sans-serif',
                fontWeight: 700,
                fontSize: { xs: "1rem", sm: "1.0625rem" },
                color: "#fff",
              }}
            >
              Electrify Your Yard MN
            </Typography>
            <Typography
              sx={{
                color: "#c5d2ca",
                fontSize: "0.875rem",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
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
              flexWrap: "wrap",
              width: { xs: "100%", sm: "auto" },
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
            <Button
              component={Link}
              href="/portal/profile"
              sx={tabSx(active === "profile")}
            >
              Profile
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
