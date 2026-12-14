import { useState } from "react";
import Link from "next/link";
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Link as MuiLink,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
} from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { PORTAL_PATH } from "@/lib/site-constants";

const NAV = [
  { href: "#how", label: "How it works" },
  { href: "#benefits", label: "Why electric" },
  { href: "#equipment", label: "Equipment" },
  { href: "#retailers", label: "Retailers" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <AppBar position="sticky" color="inherit">
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            py: { xs: 1, md: 1.5 },
            gap: 1.5,
            minHeight: { xs: 56, md: 64 },
            justifyContent: "space-between",
          }}
        >
          <MuiLink
            href="#top"
            underline="none"
            onClick={close}
            sx={{
              color: "text.primary",
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              fontFamily: '"Space Grotesk", "Inter", sans-serif',
              fontWeight: 700,
              fontSize: { xs: "0.95rem", sm: "1.1rem", md: "1.25rem" },
              lineHeight: 1.2,
              minWidth: 0,
            }}
          >
            <BoltIcon color="primary" sx={{ fontSize: { xs: 26, md: 30 }, flexShrink: 0 }} />
            <Box
              component="span"
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              Electrify Your Yard MN
            </Box>
          </MuiLink>

          <Stack
            component="nav"
            direction="row"
            spacing={2.5}
            useFlexGap
            aria-label="Main"
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
            }}
          >
            {NAV.map((item) => (
              <MuiLink
                key={item.href}
                href={item.href}
                underline="none"
                sx={{
                  color: "text.primary",
                  py: 1,
                  fontSize: "0.9375rem",
                  whiteSpace: "nowrap",
                }}
              >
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
                fontSize: "0.9375rem",
                whiteSpace: "nowrap",
              }}
            >
              Retailer login
            </MuiLink>
            <Button component="a" href="#register" variant="contained">
              Register
            </Button>
          </Stack>

          <IconButton
            aria-label="Open menu"
            onClick={() => setOpen(true)}
            sx={{ display: { xs: "inline-flex", md: "none" }, color: "text.primary" }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        PaperProps={{
          sx: { width: "min(100vw, 320px)", bgcolor: "background.paper" },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2,
            py: 1.5,
          }}
        >
          <Box
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              fontFamily: '"Space Grotesk", "Inter", sans-serif',
              fontWeight: 700,
            }}
          >
            <BoltIcon color="primary" />
            Menu
          </Box>
          <IconButton aria-label="Close menu" onClick={close}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List component="nav" aria-label="Mobile" sx={{ px: 1, py: 1 }}>
          {NAV.map((item) => (
            <ListItemButton
              key={item.href}
              component="a"
              href={item.href}
              onClick={close}
              sx={{ borderRadius: 1, minHeight: 48 }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
          <ListItemButton
            component={Link}
            href={PORTAL_PATH}
            onClick={close}
            sx={{ borderRadius: 1, minHeight: 48 }}
          >
            <ListItemText primary="Retailer login" />
          </ListItemButton>
        </List>
        <Box sx={{ px: 2, pb: 3 }}>
          <Button
            component="a"
            href="#register"
            variant="contained"
            fullWidth
            size="large"
            onClick={close}
          >
            Register
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
