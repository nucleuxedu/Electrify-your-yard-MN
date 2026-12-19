import AdminLayout from "@/modules/admin/components/AdminLayout";
import CouponsPage from "@/modules/admin/components/CouponsPage";

export default function AdminCouponsPage() {
  return (
    <AdminLayout active="coupons">
      <CouponsPage />
    </AdminLayout>
  );
}
