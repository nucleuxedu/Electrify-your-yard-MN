import PortalLayout from "@/components/portal/PortalLayout";
import LoginForm from "@/components/portal/LoginForm";
import { Box } from "@mui/material";

export default function PortalLoginPage() {
  return (
    <PortalLayout requireAuth={false}>
      <Box sx={{ display:"flex", justifyContent:"center", alignItems:"center",height:"80vh" }}>
        <LoginForm />
      </Box>
    </PortalLayout>
  );
}
