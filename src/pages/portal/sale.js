import PortalLayout from "@/components/portal/PortalLayout";
import SaleFlow from "@/components/portal/SaleFlow";

export default function PortalSalePage() {
  return (
    <PortalLayout active="sale">
      <SaleFlow />
    </PortalLayout>
  );
}
