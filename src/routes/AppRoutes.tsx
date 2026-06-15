import { Navigate, Route, Routes } from "react-router-dom";

import PublicLayout from "@/layout/public/PublicLayout";
import AdminLayout from "@/layout/admin/AdminLayout";

import LandingPage from "@/pages/public/LandingPage";
import ReportHistoryPage from "@/pages/public/ReportHistoryPage";
import CreateLostItem from "@/pages/public/LostItem/CreateLostItem";

import Dashboard from "@/pages/Dashboard";
import BarangLaporanPage from "@/pages/barang-laporan/BarangLaporanPage";
import DetailBarangLaporanPage from "@/pages/barang-laporan/DetailBarangLaporanPage";
import BarangTemuanPage from "@/pages/barang-temuan/BarangTemuanPage";
import CreateBarangTemuanPage from "@/pages/barang-temuan/CreateBarangTemuanPage";
import DetailBarangTemuanPage from "@/pages/barang-temuan/DetailBarangTemuanPage";
import CreateFoundItem from "@/pages/public/FoundItem/CreateFoundItem";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>

      <Route element={<PublicLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/report-lost-item/create" element={<CreateLostItem />} />
        <Route path="/report-found-item/create" element={<CreateFoundItem />} />
        <Route path="/report-history" element={<ReportHistoryPage />} />
      </Route>

      {/* NOTES: gunakan path="/admin" di Route bawah ini agar prefix URL nya rapih (contoh: /admin/dashboard) */}
      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        <Route element={<AdminLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/barang-temuan" element={<BarangTemuanPage />} />
          <Route path="/barang-temuan/create" element={<CreateBarangTemuanPage />} />
          <Route path="/barang-temuan/:id" element={<DetailBarangTemuanPage />} />

          <Route path="/barang-laporan" element={<BarangLaporanPage />} />
          <Route path="/barang-laporan/:id" element={<DetailBarangLaporanPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
};

export default AppRoutes;