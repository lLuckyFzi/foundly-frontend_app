import { useState } from "react";
import KlaimBarangFilter from "./Partials/KlaimBarangFilter";
import KlaimBarangTable from "./Partials/KlaimBarangTable";
import DetailKlaimModal from "./Partials/DetailKlaimModal";

// --- MOCK DATA ---
const mockDataKlaim = [
  {
    id: "K-001",
    namaPetugas: "Rohman",
    namaPelapor: "Lucky Fauzi",
    namaBarang: "Earphone Wireless Lenovo",
    tanggal: "2026-04-15",
    waktu: "12:04 WIB",
    status: "SUDAH DIAMBIL",
    image: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?q=80&w=600&auto=format&fit=crop", // Placeholder wajah pengambil
  },
  {
    id: "K-002",
    namaPetugas: "Siti Sarah",
    namaPelapor: "Ahmad Rizky",
    namaBarang: "Dompet Kulit Coklat",
    tanggal: "2026-04-14",
    waktu: "09:30 WIB",
    status: "SUDAH DIAMBIL",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "K-003",
    namaPetugas: "Rohman",
    namaPelapor: "Dzikri Ibrahim",
    namaBarang: "Kunci Motor Honda",
    tanggal: "2026-04-12",
    waktu: "16:45 WIB",
    status: "SUDAH DIAMBIL",
    image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop",
  },
];

const KlaimBarangPage = () => {
  const [searchText, setSearchText] = useState("");
  const [date, setDate] = useState<string | null>(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedKlaim, setSelectedKlaim] = useState<any | null>(null);

  const handleViewDetail = (record: any) => {
    setSelectedKlaim(record);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedKlaim(null), 300);
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      <div className="mb-6 flex flex-col gap-1">
        <p className="m-0 text-[14px] font-medium text-[#707EAE]">
          Pages / Daftar Riwayat
        </p>
        <h1 className="m-0 text-[34px] font-bold leading-tight text-[#1B2559]">
          Riwayat Klaim Barang
        </h1>
      </div>

      {/* FILTER BAR SECTION */}
      <KlaimBarangFilter
        onSearch={setSearchText}
        onDateChange={(_, dateString) => setDate(Array.isArray(dateString) ? dateString[0] : dateString)}
      />

      <KlaimBarangTable 
        data={mockDataKlaim} 
        onViewDetail={handleViewDetail} 
      />

      <DetailKlaimModal 
        open={isModalOpen} 
        data={selectedKlaim} 
        onClose={handleCloseModal} 
      />

    </div>
  );
};

export default KlaimBarangPage;