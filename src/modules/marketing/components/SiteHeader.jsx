import { useEffect, useState } from "react";
import {
  Box,
  ButtonBase,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { Menu, X } from "lucide-react";
import VoltLogo from "@/modules/marketing/components/VoltLogo";
import PillButton from "@/modules/marketing/components/PillButton";

const NAV = [
  { href: "#grant", label: "The Grant" },
  { href: "#qualify", label: "Who Qualifies" },
  { href: "#how", label: "How It Works" },
  { href: "#why", label: "Why Electric" },
  { href: "#equipment", label: "Equipment" },
  { href: "#partners", label: "Partners" },
];

const navLinkSx = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  px: 1.6,
  py: 1,
  fontSize: 14.5,
  fontWeight: 600,
  color: "#0F2A4A",
  position: "relative",
  borderRadius: 0,
  transition: "color 0.3s",
  "&::after": {
    content: '""',
    position: "absolute",
    left: 13,
    right: 13,
    bottom: 4,
    height: 2,
    bgcolor: "#7CB342",
    transform: "scaleX(0)",
    transformOrigin: "right center",
    transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
  },
  "&:hover::after": {
    transform: "scaleX(1)",
    transformOrigin: "left center",
  },
};

export default function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function closeDrawer() {
    setDrawerOpen(false);
  }

  return (
    <>
      <Box
        component="header"
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background-color 0.4s, box-shadow 0.4s, backdrop-filter 0.4s",
          bgcolor: scrolled ? "rgba(246, 249, 241, 0.78)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(15, 42, 74, 0.08)" : "none",
        }}
      >
        <Box
          sx={{
            maxWidth: 1360,
            mx: "auto",
            height: 76,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: { xs: 2.5, sm: 4, md: 6 },
          }}
        >
          <Box
            sx={{
              "& a:hover svg": {
                transform: "rotate(-8deg) scale(1.05)",
              },
              "& a svg": {
                transition: "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
              },
            }}
          >
            <VoltLogo size={40} />
          </Box>

          <Box
            component="nav"
            aria-label="Main"
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              gap: 0.5,
            }}
          >
            {NAV.map((item) => (
              <ButtonBase
                key={item.href}
                component="a"
                href={item.href}
                sx={navLinkSx}
              >
                {item.label}
              </ButtonBase>
            ))}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              {/* <PillButton href="#signup" variant="primary" sx={{ fontSize: { xs: 14.5, md: 14.5 }, py: 0.6 }}>
                Sign up
              </PillButton> */}
              <PillButton href="/portal/signin" variant="primary" sx={{ fontSize: { xs: 14.5, md: 14.5 }, py: 0.6 }}>
                Sign in
              </PillButton>
            </Box>
            <IconButton
              aria-label="Menu"
              onClick={() => setDrawerOpen(true)}
              sx={{
                display: { xs: "inline-flex", lg: "none" },
                color: "#0F2A4A",
                border: "1.5px solid #0F2A4A",
                width: 46,
                height: 46,
              }}
            >
              <Menu size={20} strokeWidth={2} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={closeDrawer}
        PaperProps={{
          sx: {
            width: "min(100vw, 340px)",
            bgcolor: "#F6F9F1",
            borderLeft: "1px solid rgba(15, 42, 74, 0.1)",
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: 2.5,
            py: 2,
            borderBottom: "1px solid rgba(15, 42, 74, 0.1)",
          }}
        >
          <VoltLogo size={36} />
          <IconButton aria-label="Close menu" onClick={closeDrawer} sx={{ color: "#0F2A4A" }}>
            <X size={22} />
          </IconButton>
        </Box>
        <List component="nav" aria-label="Mobile" sx={{ px: 1.5, py: 1 }}>
          {NAV.map((item) => (
            <ListItemButton
              key={item.href}
              component="a"
              href={item.href}
              onClick={closeDrawer}
              sx={{
                borderRadius: 2,
                minHeight: 52,
                fontWeight: 600,
                color: "#0F2A4A",
                "&:hover": { bgcolor: "#EBF3EA" },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ px: 2.5, pb: 3, pt: 1 }}>
          <PillButton href="/portal/signin" variant="primary" onClick={closeDrawer} sx={{ width: "100%" }}>
            Sign in
          </PillButton>
        </Box>
      </Drawer>
    </>
  );
}