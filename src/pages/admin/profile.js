import AdminLayout from "@/modules/admin/components/AdminLayout";
import AdminProfile from "@/modules/admin/components/AdminProfile";

export default function AdminProfilePage() {
  return (
    <AdminLayout active="profile">
      <AdminProfile />
    </AdminLayout>
  );
}
