import { Box } from "@mui/material";
import AdminLayout from "@/modules/admin/components/AdminLayout";
import ResetPasswordForm from "@/shared/components/ResetPasswordForm";

export default function AdminResetPasswordPage() {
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
        <ResetPasswordForm
          title="Reset password"
          description="Choose a new password for your admin account."
          signInHref="/admin/signin"
          signInLabel="Back to admin sign in"
        />
      </Box>
    </AdminLayout>
  );
}
