import { Box, ButtonBase } from "@mui/material";
import { ArrowUp } from "lucide-react";
import VoltLogo from "@/modules/marketing/components/VoltLogo";

const EXPLORE = [
  { href: "#grant", label: "The grant" },
  { href: "#qualify", label: "Who qualifies" },
  { href: "#how", label: "How it works" },
  { href: "#why", label: "Why electric" },
  { href: "#equipment", label: "Equipment" },
  { href: "#partners", label: "Partners" },
  { href: "#signup", label: "Sign up" },
  { href: "/portal/signin", label: "Sign in" },
];

function scrollTop() {
  if (typeof window === "undefined") return;
  const lenis = window.lenis || window.__lenis;
  if (lenis?.scrollTo) {
    lenis.scrollTo(0, { offset: 0 });
    return;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0B1D33",
        color: "#fff",
        overflow: "hidden",
        pt: { xs: 9, md: 12 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1360,
          mx: "auto",
          px: { xs: 2.5, sm: 4, md: 6 },
          display: "grid",
          gap: 6,
          gridTemplateColumns: { xs: "1fr", md: "1.4fr 1fr 1fr" },
        }}
      >
        <Box>
          <VoltLogo size={40} dark />
          <Box
            sx={{
              mt: 3,
              color: "rgba(255,255,255,0.78)",
              fontSize: 15,
              lineHeight: 1.7,
              maxWidth: 420,
            }}
          >
            The Minnesota Electric Landscaping Grant is managed by the Frogtown/Rondo Black
            Church Alliance (FRBCA), selected by the Minnesota Pollution Control Agency
            (MPCA), with outreach by the Multi Cultural Community Alliance coordinated by
            Asian Media Access.
          </Box>
        </Box>

        <Box>
          <Box
            sx={{
              fontSize: 12,
              letterSpacing: "0.2em",
              fontWeight: 700,
              color: "#8BC34A",
              mb: 2,
            }}
          >
            EXPLORE
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.2 }}>
            {EXPLORE.map((link) => (
              <Box
                key={link.href}
                component="a"
                href={link.href}
                sx={{
                  color: "rgba(255,255,255,0.85)",
                  fontSize: 15,
                  transition: "color 0.3s",
                  "&:hover": { color: "#8BC34A" },
                }}
              >
                {link.label}
              </Box>
            ))}
          </Box>
        </Box>

        <Box>
          <Box
            sx={{
              fontSize: 12,
              letterSpacing: "0.2em",
              fontWeight: 700,
              color: "#8BC34A",
              mb: 2,
            }}
          >
            KEY DATES
          </Box>
          <Box sx={{ color: "rgba(255,255,255,0.85)", fontSize: 15, lineHeight: 1.9 }}>
            July 2025 — $1M allocated
            <br />
            Applications — opening soon
            <br />
            June 30, 2027 — funds end
          </Box>
          <ButtonBase
            onClick={scrollTop}
            sx={{
              mt: 3,
              gap: 1,
              px: 2,
              py: 1,
              borderRadius: 9999,
              border: "1px solid rgba(255,255,255,0.35)",
              fontWeight: 600,
              fontSize: 14,
              color: "inherit",
              transition: "background-color 0.3s, color 0.3s, border-color 0.3s",
              "&:hover": {
                bgcolor: "#8BC34A",
                color: "#0B1D33",
                borderColor: "#8BC34A",
              },
            }}
          >
            <ArrowUp size={16} /> Back to top
          </ButtonBase>
        </Box>
      </Box>

      {/* Giant outlined wordmark — sinks under the copyright bar */}
      <Box
        aria-hidden
        sx={{
          fontFamily: '"Anton", Impact, sans-serif',
          lineHeight: 0.8,
          textAlign: "center",
          color: "transparent",
          WebkitTextStroke: "1.5px rgba(139,195,74,0.45)",
          userSelect: "none",
          transform: "translateY(12%)",
          fontSize: { xs: "26vw", md: "21vw" },
          mt: { xs: 8, md: 10 },
        }}
      >
        VOLTYARD
      </Box>

      <Box
        sx={{
          position: "relative",
          borderTop: "1px solid rgba(255,255,255,0.12)",
          pt: 3,
          pb: 3,
          px: { xs: 2.5, md: 6 },
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          fontSize: 13,
          color: "rgba(255,255,255,0.7)",
          bgcolor: "#0B1D33",
        }}
      >
        <span>© 2026 VoltYard MN · Electric Landscaping Grant pilot program</span>
        <span>Equipment photos are illustrative, not brand recommendations.</span>
      </Box>
    </Box>
  );
}
