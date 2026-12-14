import PortalLayout from "@/components/portal/PortalLayout";
import LoginForm from "@/components/portal/LoginForm";

export default function PortalLoginPage() {
  return (
    <PortalLayout requireAuth={false}>
      <LoginForm />
    </PortalLayout>
  );
}
