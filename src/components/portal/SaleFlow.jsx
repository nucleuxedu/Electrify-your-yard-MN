import { usePortal } from "@/components/portal/PortalContext";
import CodeStep from "@/components/portal/CodeStep";
import SaleStep from "@/components/portal/SaleStep";
import InvoiceStep from "@/components/portal/InvoiceStep";
import DoneStep from "@/components/portal/DoneStep";

export default function SaleFlow() {
  const { coupon, sale } = usePortal();

  if (sale?.status === "purchased") return <DoneStep />;
  if (sale) return <InvoiceStep />;
  if (coupon) return <SaleStep />;
  return <CodeStep />;
}
