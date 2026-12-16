import PortalLayout from "@/modules/portal/components/PortalLayout";
import HistoryList from "@/modules/portal/components/HistoryList";

export default function PortalHistoryPage() {
  return (
    <PortalLayout active="history">
      <HistoryList />
    </PortalLayout>
  );
}
