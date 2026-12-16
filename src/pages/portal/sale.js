import PortalLayout from "@/modules/portal/components/PortalLayout";
import SaleFlow from "@/modules/portal/components/SaleFlow";

export default function PortalSalePage() {
  return (
    <PortalLayout active="sale">
      <SaleFlow />
    </PortalLayout>
  );
}
