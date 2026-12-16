import { Box, ButtonBase } from "@mui/material";
import { ArrowUpRight } from "lucide-react";

const VARIANTS = {
  primary: {
    color: "#fff",
    bg: "#1B5E20",
    border: "#1B5E20",
    overlay: "#0F2A4A",
    arrowBg: "#8BC34A",
    arrowColor: "#0F2A4A",
    hoverColor: "#fff",
  },
  outline: {
    color: "#0F2A4A",
    bg: "transparent",
    border: "#0F2A4A",
    overlay: "#0F2A4A",
    arrowBg: "#0F2A4A",
    arrowColor: "#fff",
    hoverColor: "#fff",
  },
  lime: {
    color: "#0B1D33",
    bg: "#8BC34A",
    border: "#8BC34A",
    overlay: "#fff",
    arrowBg: "#0B1D33",
    arrowColor: "#8BC34A",
    hoverColor: "#0B1D33",
  },
};

export default function PillButton({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  sx = {},
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.primary;

  return (
    <ButtonBase
      component={href ? "a" : "button"}
      href={href}
      onClick={onClick}
      type={href ? undefined : type}
      sx={{
        position: "relative",
        overflow: "hidden",
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        pl: 3,
        pr: 1,
        py: 1,
        borderRadius: 9999,
        fontWeight: 700,
        fontSize: { xs: 15, md: 16 },
        color: v.color,
        backgroundColor: v.bg,
        border: `1.5px solid ${v.border}`,
        transition: "color 0.45s, transform 0.45s",
        "&::before": {
          content: '""',
          position: "absolute",
          inset: 0,
          backgroundColor: v.overlay,
          transform: "translateY(101%)",
          borderRadius: "inherit",
          transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        },
        "&:hover": {
          color: v.hoverColor,
          transform: "translateY(-2px)",
          "&::before": { transform: "translateY(0)" },
          "& .pill-arrow": { transform: "rotate(45deg)" },
        },
        "& > *": { position: "relative", zIndex: 1 },
        ...sx,
      }}
      {...rest}
    >
      <Box component="span">{children}</Box>
      <Box
        className="pill-arrow"
        sx={{
          bgcolor: v.arrowBg,
          color: v.arrowColor,
        }}
      >
        <ArrowUpRight size={18} strokeWidth={2} />
      </Box>
    </ButtonBase>
  );
}
