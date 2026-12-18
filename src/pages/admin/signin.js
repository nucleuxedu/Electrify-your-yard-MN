import { Box } from "@mui/material";
import AdminLayout from "@/modules/admin/components/AdminLayout";
import AdminLoginForm from "@/modules/admin/components/AdminLoginForm";

export default function AdminSignInPage() {
  return (
    <AdminLayout requireAuth={false}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: { xs: "flex-start", sm: "center" },
          minHeight: { sm: "80vh" },
        }}
      >
        <AdminLoginForm />
      </Box>
    </AdminLayout>
  );
}
