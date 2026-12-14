import { createTheme } from "@mui/material/styles";
import {
  getAutocompleteSlotProps,
  getSelectMenuProps,
} from "@/lib/select-menu";

const palette = {
  green: "#14613f",
  greenDark: "#0c3f29",
  ink: "#14211b",
  text: "#33443b",
  muted: "#4a5a51",
  line: "#dce5df",
  tint: "#eef5f0",
  soft: "#f6f8f6",
  danger: "#a12626",
};

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: palette.green,
      dark: palette.greenDark,
      contrastText: "#ffffff",
    },
    secondary: {
      main: palette.ink,
      contrastText: "#ffffff",
    },
    error: {
      main: palette.danger,
    },
    background: {
      default: "#ffffff",
      paper: "#ffffff",
      soft: palette.soft,
      tint: palette.tint,
    },
    text: {
      primary: palette.ink,
      secondary: palette.text,
      muted: palette.muted,
    },
    divider: palette.line,
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
    h1: {
      fontFamily: '"Space Grotesk", "Inter", sans-serif',
      fontWeight: 700,
      lineHeight: 1.15,
      fontSize: "clamp(2.25rem, 5.2vw, 3.5rem)",
    },
    h2: {
      fontFamily: '"Space Grotesk", "Inter", sans-serif',
      fontWeight: 700,
      lineHeight: 1.15,
      fontSize: "clamp(1.75rem, 3.4vw, 2.25rem)",
    },
    h3: {
      fontFamily: '"Space Grotesk", "Inter", sans-serif',
      fontWeight: 600,
      fontSize: "1.3125rem",
      lineHeight: 1.2,
    },
    h4: {
      fontFamily: '"Space Grotesk", "Inter", sans-serif',
      fontWeight: 600,
      fontSize: "1.125rem",
      lineHeight: 1.2,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.55,
      color: palette.text,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
      color: palette.muted,
    },
    button: {
      fontWeight: 600,
      textTransform: "none",
    },
    overline: {
      fontWeight: 600,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      fontSize: "0.875rem",
      color: palette.green,
      lineHeight: 1.4,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "smooth",
        },
        body: {
          backgroundColor: "#ffffff",
          color: palette.ink,
          overflowX: "clip",
        },
        img: {
          maxWidth: "100%",
          height: "auto",
        },
        a: {
          color: palette.green,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          minHeight: 44,
          paddingInline: 20,
        },
        sizeLarge: {
          minHeight: 48,
          paddingInline: { xs: 18, sm: 26 },
          fontSize: { xs: "1rem", sm: "1.0625rem" },
        },
        containedPrimary: {
          "&:hover": {
            backgroundColor: palette.greenDark,
          },
        },
        outlinedPrimary: {
          borderWidth: 1.5,
          "&:hover": {
            borderWidth: 1.5,
            backgroundColor: palette.tint,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "medium",
        fullWidth: true,
      },
    },
    MuiSelect: {
      defaultProps: {
        MenuProps: getSelectMenuProps(),
      },
    },
    MuiAutocomplete: {
      defaultProps: {
        slotProps: getAutocompleteSlotProps(),
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          minHeight: 48,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: "#fff",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "#8a9a90",
            borderWidth: 1.5,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.green,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.green,
            borderWidth: 1.5,
          },
        },
        input: {
          paddingTop: 14,
          paddingBottom: 14,
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          fontSize: "0.875rem",
          color: palette.ink,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          border: `1px solid ${palette.line}`,
          boxShadow: "none",
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          color: palette.ink,
          boxShadow: "none",
          borderBottom: `1px solid ${palette.line}`,
        },
      },
    },
  },
});

export { palette };
export default theme;
