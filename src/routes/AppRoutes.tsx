import { Navigate, Route, Routes } from "react-router-dom";

import Dashboard from "@/pages/Dashboard";

import BarangLaporanPage from "@/pages/barang-laporan/BarangLaporanPage";
import DetailBarangLaporanPage from "@/pages/barang-laporan/DetailBarangLaporanPage";

import BarangTemuanPage from "@/pages/barang-temuan/BarangTemuanPage";
import CreateBarangTemuanPage from "@/pages/barang-temuan/CreateBarangTemuanPage";
import DetailBarangTemuanPage from "@/pages/barang-temuan/DetailBarangTemuanPage";

import LandingPage from "@/pages/public/LandingPage";
import LostItemReportCreatePage from "@/pages/public/LostItemReportCreatePage";
import ReportHistoryPage from "@/pages/public/ReportHistoryPage";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/report-lost-item/create"
        element={<LostItemReportCreatePage />}
      />
      <Route
        path="/report-history"
        element={<ReportHistoryPage />}
      />

      {/* Dashboard */}
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Barang Temuan */}
      <Route
        path="/barang-temuan"
        element={<BarangTemuanPage />}
      />
      <Route
        path="/barang-temuan/create"
        element={<CreateBarangTemuanPage />}
      />
      <Route
        path="/barang-temuan/:id"
        element={<DetailBarangTemuanPage />}
      />

      {/* Barang Laporan */}
      <Route
        path="/barang-laporan"
        element={<BarangLaporanPage />}
      />
      <Route
        path="/barang-laporan/:id"
        element={<DetailBarangLaporanPage />}
      />

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
};

export default AppRoutes;