import { ThemeProvider, CssBaseline } from "@mui/material";
import { PortalProvider } from "@/components/portal/PortalContext";
import theme from "@/theme";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@/styles/globals.css";

export default function App({ Component, pageProps }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <PortalProvider>
        <Component {...pageProps} />
      </PortalProvider>
    </ThemeProvider>
  );
}
