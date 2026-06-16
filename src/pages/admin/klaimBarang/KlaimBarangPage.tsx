import { useState } from "react";
import KlaimBarangFilter from "./Partials/KlaimBarangFilter";
import KlaimBarangTable from "./Partials/KlaimBarangTable";
import DetailKlaimModal from "./Partials/DetailKlaimModal";
import { useGetClaimHistoryQuery } from "@/hooks/queries/admin/useRiwayatQueries";


  const KlaimBarangPage = () => {
  const { data, isLoading } = useGetClaimHistoryQuery();

console.log("Riwayat:", data);
  const historyData =
    data?.data?.map(
      (item: any) => ({
        id: item.id_klaim,

        namaPetugas:
          "Petugas Sarpras",

        namaPelapor:
          item.user?.nama,

        namaBarang:
          item.barang_temuan
            ?.nama_barang,

        tanggal:
          item.waktu_pengambilan,

        waktu:
          item.waktu_pengambilan,

        status:
          item.status,

        image:
          item.bukti_klaim
            ? `http://localhost:3000${item.bukti_klaim}`
            : null,

        email:
          item.user?.email,

        kontak:
          item.user?.kontak,

        kategori:
          item.barang_temuan
            ?.kategori,
      })
    ) || [];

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
        data={historyData}
        loading={isLoading}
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