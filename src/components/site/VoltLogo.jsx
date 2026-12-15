import { Box } from "@mui/material";

export default function VoltLogo({ size = 40, dark = false }) {
  return (
    <Box
      component="a"
      href="#top"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1.25,
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <Box
        component="svg"
        width={size}
        height={size}
        viewBox="0 0 48 48"
        aria-hidden
        sx={{ flexShrink: 0 }}
      >
        <rect width="48" height="48" rx="14" fill="#1B5E20" />
        <path
          d="M38 9C22 9 10 17 10 29c0 3.6 1.4 6.8 3.8 9.2C16.2 40.6 19.4 42 23 42c12 0 19-12 15-33z"
          fill="#8BC34A"
        />
        <g transform="rotate(40 24 27)" fill="#fff">
          <rect x="19.5" y="23" width="9" height="8" rx="2" />
          <rect x="20.8" y="17.5" width="2.2" height="6" rx="1" />
          <rect x="25" y="17.5" width="2.2" height="6" rx="1" />
          <rect x="22.9" y="30.5" width="2.2" height="7" rx="1" />
        </g>
      </Box>
      <Box sx={{ lineHeight: 1 }}>
        <Box
          sx={{
            fontFamily: '"Anton", Impact, sans-serif',
            fontSize: size >= 40 ? 22 : 18,
            letterSpacing: "0.02em",
            color: dark ? "#fff" : "#0F2A4A",
          }}
        >
          VOLT
          <Box component="span" sx={{ color: dark ? "#8BC34A" : "#8BC34A" }}>
            YARD
          </Box>
        </Box>
        <Box
          sx={{
            fontSize: 9.5,
            fontWeight: 700,
            letterSpacing: "0.2em",
            color: dark ? "rgba(255,255,255,0.75)" : "#3D4F63",
            mt: 0.4,
          }}
        >
          MN ELECTRIC LANDSCAPING GRANT
        </Box>
      </Box>
    </Box>
  );
}
