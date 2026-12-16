import PortalLayout from "@/modules/portal/components/PortalLayout";
import LoginForm from "@/modules/portal/components/LoginForm";
import { Box } from "@mui/material";

export default function PortalLoginPage() {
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
        <LoginForm />
      </Box>
    </PortalLayout>
  );
}
