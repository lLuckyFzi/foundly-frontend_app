import { useParams, useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { ChevronLeft } from "lucide-react";

import MatchScoreHeader from "./Partials/MatchScoreHeader";
import LostItemDetailCard from "./Partials/LostItemDetailCard";
import FoundItemDetailCard from "./Partials/FoundItemDetailCard";

const { Text } = Typography

const DetailVerifikasiPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const mockMatchSession = {
    idVerifikasi: id || "V-1001",
    skorKemiripan: 92,
    lostReport: {
      pelapor: "Lucky Fauzi",
      namaBarang: "Earphone Wireless Lenovo",
      kategori: "Elektronik",
      tanggal: "2026-07-08",
      waktu: "15:30 WIB",
      lokasi: "Tertinggal di Perpustakaan Lantai 1, dekat meja komputer nomor 4",
      deskripsi: "Warna hitam matte, ada stiker kecil lambang github di case pengisian daya bagian belakang.",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&auto=format&fit=crop"
    },
    foundReport: {
      penemu: "Petugas Sarpras",
      namaBarang: "Earphone TWS Lenovo Bluetooth",
      kategori: "Elektronik",
      tanggal: "2026-07-09",
      waktu: "09:15 WIB",
      lokasi: "Ditemukan di lorong meja laboratorium komputer gedung SC lantai 2",
      deskripsi: "Kondisi mulus, warna hitam, ada bekas tempelan stiker persegi di case bagian belakang.",
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&auto=format&fit=crop"
    }
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500 flex flex-col gap-6">
      
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3 mt-1">
          <Button
            type="text"
            icon={<ChevronLeft size={20} className="text-[#1B2559]" />}
            onClick={() => navigate(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-gray-100 shadow-sm hover:bg-gray-50"
          />
          <Text className="m-0! text-[26px]! font-bold! leading-none! text-[#1B2559]!">
            Review Validasi Pencocokan
          </Text>
        </div>
      </div>

      <MatchScoreHeader 
        idVerifikasi={mockMatchSession.idVerifikasi} 
        skor={mockMatchSession.skorKemiripan} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full items-stretch">
        <LostItemDetailCard data={mockMatchSession.lostReport} />
        <FoundItemDetailCard data={mockMatchSession.foundReport} />
      </div>

    </div>
  );
};

export default DetailVerifikasiPage;