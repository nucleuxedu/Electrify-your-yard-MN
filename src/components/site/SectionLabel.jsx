import { Box } from "@mui/material";

export default function SectionLabel({ children, light = false }) {
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1.25,
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: light ? "rgba(255,255,255,0.85)" : "#2E7D32",
        mb: 2,
      }}
    >
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          bgcolor: light ? "#8BC34A" : "#7CB342",
          flexShrink: 0,
        }}
      />
      {children}
    </Box>
  );
}
