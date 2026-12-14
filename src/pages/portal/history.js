import PortalLayout from "@/components/portal/PortalLayout";
import HistoryList from "@/components/portal/HistoryList";

export default function PortalHistoryPage() {
  return (
    <PortalLayout active="history">
      <HistoryList />
    </PortalLayout>
  );
}
