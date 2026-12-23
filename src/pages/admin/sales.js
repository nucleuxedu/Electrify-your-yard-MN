import AdminLayout from "@/modules/admin/components/AdminLayout";
import RetailerSalesPage from "@/modules/admin/components/RetailerSalesPage";

export default function AdminSalesPage() {
  return (
    <AdminLayout active="sales">
      <RetailerSalesPage />
    </AdminLayout>
  );
}
