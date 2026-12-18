import { Box } from "@mui/material";
import AdminLayout from "@/modules/admin/components/AdminLayout";
import AdminRegisterForm from "@/modules/admin/components/AdminRegisterForm";

export default function AdminRegisterPage() {
  return (
    <AdminLayout requireAuth={false} maxWidth="md">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: { xs: "flex-start", sm: "center" },
          minHeight: { sm: "80vh" },
        }}
      >
        <AdminRegisterForm />
      </Box>
    </AdminLayout>
  );
}
