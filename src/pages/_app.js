import { ThemeProvider, CssBaseline } from "@mui/material";
import { PortalProvider } from "@/modules/portal/context/PortalContext";
import theme from "@/shared/theme";
import "@fontsource/anton";
import "@fontsource/kaushan-script";
import "@fontsource/bricolage-grotesque/400.css";
import "@fontsource/bricolage-grotesque/500.css";
import "@fontsource/bricolage-grotesque/600.css";
import "@fontsource/bricolage-grotesque/700.css";
import "@/shared/styles/globals.css";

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