import { Box } from "@mui/material";
import PortalLayout from "@/modules/portal/components/PortalLayout";
import ResetPasswordForm from "@/shared/components/ResetPasswordForm";

export default function PortalResetPasswordPage() {
  return (
    <PortalLayout requireAuth={false}>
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
          description="Choose a new password for your retailer account."
          signInHref="/portal/signin"
          signInLabel="Back to retailer sign in"
        />
      </Box>
    </PortalLayout>
  );
}
