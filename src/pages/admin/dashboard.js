import AdminLayout from "@/modules/admin/components/AdminLayout";
import Dashboard from "@/modules/admin/components/Dashboard";

export default function AdminDashboardPage() {
  return (
    <AdminLayout active="dashboard">
      <Dashboard />
    </AdminLayout>
  );
}
