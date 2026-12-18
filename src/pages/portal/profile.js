import PortalLayout from "@/modules/portal/components/PortalLayout";
import RetailerProfile from "@/modules/portal/components/RetailerProfile";

export default function PortalProfilePage() {
  return (
    <PortalLayout active="profile">
      <RetailerProfile />
    </PortalLayout>
  );
}
