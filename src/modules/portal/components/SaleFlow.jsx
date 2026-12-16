import { usePortal } from "@/modules/portal/context/PortalContext";
import CodeStep from "@/modules/portal/components/CodeStep";
import SaleStep from "@/modules/portal/components/SaleStep";
import InvoiceStep from "@/modules/portal/components/InvoiceStep";
import DoneStep from "@/modules/portal/components/DoneStep";

export default function SaleFlow() {
  const { coupon, sale } = usePortal();

  if (sale?.status === "purchased") return <DoneStep />;
  if (sale) return <InvoiceStep />;
  if (coupon) return <SaleStep />;
  return <CodeStep />;
}
