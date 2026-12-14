import Link from "next/link";
import {
  AppBar,
  Button,
  Container,
  Link as MuiLink,
  Stack,
  Toolbar,
} from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import { PORTAL_PATH } from "@/lib/site-constants";

const NAV = [
  { href: "#how", label: "How it works" },
  { href: "#benefits", label: "Why electric" },
  { href: "#equipment", label: "Equipment" },
  { href: "#retailers", label: "Retailers" },
];

export default function SiteHeader() {
  return (
    <AppBar position="sticky" color="inherit">
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            py: 1.5,
            gap: 2,
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          <MuiLink
            href="#top"
            underline="none"
            sx={{
              color: "text.primary",
              display: "inline-flex",
              alignItems: "center",
              gap: 1.25,
              fontFamily: '"Space Grotesk", "Inter", sans-serif',
              fontWeight: 700,
              fontSize: "1.25rem"
            }}>
            <BoltIcon color="primary" sx={{ fontSize: 30 }} />
            Electrify Your Yard MN
          </MuiLink>

          <Stack
            component="nav"
            direction="row"
            spacing={{ xs: 1.5, md: 2.75 }}
            useFlexGap
            aria-label="Main"
            sx={{
              flexWrap: "wrap",
              alignItems: "center"
            }}>
            {NAV.map((item) => (
              <MuiLink
                key={item.href}
                href={item.href}
                underline="none"
                sx={{
                  color: "text.primary",
                  py: 1,
                  fontSize: "0.9375rem"
                }}>
                {item.label}
              </MuiLink>
            ))}
            <MuiLink
              component={Link}
              href={PORTAL_PATH}
              underline="none"
              sx={{
                color: "text.primary",
                py: 1,
                fontSize: "0.9375rem"
              }}>
              Retailer login
            </MuiLink>
            <Button component="a" href="#register" variant="contained">
              Register
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
