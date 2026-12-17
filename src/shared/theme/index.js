import { createTheme } from "@mui/material/styles";
import {
  getAutocompleteSlotProps,
  getSelectMenuProps,
} from "@/shared/lib/select-menu";

const palette = {
  forest: "#1B5E20",
  green: "#2E7D32",
  electric: "#4E8A21",
  lime: "#8BC34A",
  limeStroke: "#7CB342",
  navy: "#0F2A4A",
  navyDeep: "#0B1D33",
  muted: "#3D4F63",
  mint: "#EBF3EA",
  page: "#F6F9F1",
  coral: "#E0735A",
  white: "#FFFFFF",
};

const fontBody = '"Bricolage Grotesque", system-ui, sans-serif';
const fontDisplay = '"Anton", Impact, sans-serif';
const fontScript = '"Kaushan Script", cursive';

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: palette.forest,
      light: palette.lime,
      dark: palette.navy,
      contrastText: palette.white,
    },
    secondary: {
      main: palette.navy,
      contrastText: palette.white,
    },
    error: {
      main: "#d32f2f",
    },
    background: {
      default: palette.page,
      paper: palette.white,
      soft: palette.mint,
      tint: palette.mint,
      navy: palette.navyDeep,
    },
    text: {
      primary: palette.navy,
      secondary: palette.muted,
      muted: palette.muted,
    },
    divider: "rgba(15, 42, 74, 0.14)",
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: fontBody,
    h1: {
      fontFamily: fontDisplay,
      fontWeight: 400,
      textTransform: "uppercase",
      lineHeight: 0.92,
      letterSpacing: "0.005em",
    },
    h2: {
      fontFamily: fontDisplay,
      fontWeight: 400,
      textTransform: "uppercase",
      lineHeight: 0.95,
      letterSpacing: "0.005em",
    },
    h3: {
      fontFamily: fontDisplay,
      fontWeight: 400,
      textTransform: "uppercase",
      lineHeight: 1.05,
    },
    h4: {
      fontFamily: fontDisplay,
      fontWeight: 400,
      textTransform: "uppercase",
      lineHeight: 1.1,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6,
      color: palette.muted,
    },
    body2: {
      fontSize: "0.9375rem",
      lineHeight: 1.55,
      color: palette.muted,
    },
    button: {
      fontFamily: fontBody,
      fontWeight: 700,
      textTransform: "none",
    },
    overline: {
      fontWeight: 700,
      letterSpacing: "0.2em",
      textTransform: "uppercase",
      fontSize: "0.75rem",
      color: palette.green,
      lineHeight: 1.4,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: "auto",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        },
        "html::-webkit-scrollbar, body::-webkit-scrollbar": {
          display: "none",
          width: 0,
          height: 0,
        },
        body: {
          backgroundColor: palette.page,
          color: palette.navy,
          overflowX: "hidden",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        },
        "::selection": {
          backgroundColor: palette.lime,
          color: palette.navyDeep,
        },
        img: {
          display: "block",
          maxWidth: "100%",
        },
        a: {
          color: "inherit",
          textDecoration: "none",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 9999,
          fontWeight: 700,
          minHeight: 44,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "medium",
        fullWidth: true,
      },
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 32,
            backgroundColor: palette.white,
            fontFamily: fontBody,
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: palette.green,
              borderWidth: 2,
            },
          },
          "& .MuiInputLabel-root.Mui-focused": {
            color: palette.green,
          },
        },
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
          fontFamily: fontBody,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 32,
          backgroundColor: palette.white,
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.navy,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: palette.green,
            borderWidth: 2,
          },
        },
        input: {
          paddingTop: 16.5,
          paddingBottom: 16.5,
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontFamily: fontBody,
          color: palette.muted,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: "999px !important",
          border: `1.5px solid ${palette.navy} !important`,
          margin: "0 !important",
          textTransform: "none",
          fontWeight: 600,
          fontSize: 14,
          color: palette.navy,
          "&.Mui-selected, &.Mui-selected:hover": {
            backgroundColor: `${palette.forest} !important`,
            color: `${palette.white} !important`,
            borderColor: `${palette.forest} !important`,
          },
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        root: {
          gap: 8,
          flexWrap: "wrap",
        },
        grouped: {
          borderRadius: "999px !important",
          border: `1.5px solid ${palette.navy} !important`,
          margin: "0 !important",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          boxShadow: "none",
          border: "none",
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
  },
});

export { palette, fontBody, fontDisplay, fontScript };
export default theme;
