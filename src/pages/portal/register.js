import PortalLayout from "@/modules/portal/components/PortalLayout";
import RegisterForm from "@/modules/portal/components/RegisterForm";
import { Box } from "@mui/material";

export default function PortalRegisterPage() {
  return (
    <PortalLayout requireAuth={false} maxWidth="md">
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: { xs: "flex-start", sm: "center" },
          minHeight: { sm: "80vh" },
        }}
      >
        <RegisterForm />
      </Box>
    </PortalLayout>
  );
}
