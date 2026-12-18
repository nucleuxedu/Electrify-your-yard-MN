import { useEffect } from "react";
import { useRouter } from "next/router";
import { CircularProgress, Stack } from "@mui/material";
import { useAdmin } from "@/modules/admin/context/AdminContext";

export default function AdminIndexPage() {
  const router = useRouter();
  const { token, ready } = useAdmin();

  useEffect(() => {
    if (!ready) return;
    router.replace(token ? "/admin/dashboard" : "/admin/signin");
  }, [ready, token, router]);

  return (
    <Stack
      sx={{
        minHeight: "60vh",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <CircularProgress />
    </Stack>
  );
}
