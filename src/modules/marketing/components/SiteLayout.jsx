import Head from "next/head";
import { Box } from "@mui/material";
import SiteHeader from "@/modules/marketing/components/SiteHeader";
import SiteFooter from "@/modules/marketing/components/SiteFooter";
import SmoothScroll from "@/modules/marketing/components/SmoothScroll";

export default function SiteLayout({ children }) {
  return (
    <SmoothScroll>
      <Head>
        <title>
          VoltYard MN — Minnesota Electric Landscaping Grant | 75% off electric
          lawn &amp; snow equipment
        </title>
      </Head>
      <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <SiteHeader />
        <Box component="main" sx={{ flex: 1 }}>
          {children}
        </Box>
        <SiteFooter />
      </Box>
    </SmoothScroll>
  );
}