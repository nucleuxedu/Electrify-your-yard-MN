import { useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { Alert, Box, Container } from "@mui/material";
import { usePortal } from "@/modules/portal/context/PortalContext";
import PortalHeader from "@/modules/portal/components/PortalHeader";

export default function PortalLayout({
  children,
  active,
  requireAuth = true,
  maxWidth,
}) {
  const router = useRouter();
  const { token, ready, problem } = usePortal();

  useEffect(() => {
    if (!ready) return;
    if (requireAuth && !token) {
      router.replace("/portal/signin");
    } else if (!requireAuth && token) {
      router.replace("/portal/sale");
    }
  }, [ready, token, requireAuth, router]);

  if (!ready && requireAuth) return null;
  if (ready && requireAuth && !token) return null;
  if (ready && !requireAuth && token) return null;

  return (
    <>
      <Head>
        <title>Retailer portal | Electrify Your Yard MN</title>
      </Head>
      <Box sx={{ minHeight: "100vh", bgcolor: "background.soft" }}>
        {requireAuth && <PortalHeader active={active} />}
        <Container
          maxWidth={maxWidth || (requireAuth ? "md" : "sm")}
          sx={{
            px: { xs: 2, sm: 3 },
            py: requireAuth
              ? { xs: 2.5, sm: 3.5 }
              : { xs: 5, sm: 9 },
            pb: { xs: 5, sm: 8 },
          }}
        >
          {requireAuth && problem && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {problem}
            </Alert>
          )}
          {children}
        </Container>
      </Box>
    </>
  );
}
