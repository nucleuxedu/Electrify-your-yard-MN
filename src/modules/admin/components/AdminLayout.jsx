import { useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { Box, Container } from "@mui/material";
import { useAdmin } from "@/modules/admin/context/AdminContext";
import AdminHeader from "@/modules/admin/components/AdminHeader";

export default function AdminLayout({
  children,
  active,
  requireAuth = true,
  maxWidth,
}) {
  const router = useRouter();
  const { token, ready } = useAdmin();

  useEffect(() => {
    if (!ready) return;
    if (requireAuth && !token) {
      router.replace("/admin/signin");
    } else if (!requireAuth && token) {
      router.replace("/admin/dashboard");
    }
  }, [ready, token, requireAuth, router]);

  if (!ready && requireAuth) return null;
  if (ready && requireAuth && !token) return null;
  if (ready && !requireAuth && token) return null;

  return (
    <>
      <Head>
        <title>Admin | Electrify Your Yard MN</title>
      </Head>
      <Box sx={{ minHeight: "100vh", bgcolor: "background.soft" }}>
        {requireAuth && <AdminHeader active={active} />}
        <Container
          maxWidth={maxWidth || (requireAuth ? "lg" : "sm")}
          sx={{
            px: { xs: 2, sm: 3 },
            py: requireAuth
              ? { xs: 2.5, sm: 3.5 }
              : { xs: 5, sm: 9 },
            pb: { xs: 5, sm: 8 },
          }}
        >
          {children}
        </Container>
      </Box>
    </>
  );
}
