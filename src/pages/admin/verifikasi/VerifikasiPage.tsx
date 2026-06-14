import { useState } from "react";
import VerifikasiFilter from "./Partials/VerifikasiFilter";
import VerifikasiTable from "./Partials/VerifikasiTable";

// --- MOCK DATA ---
const mockDataVerifikasi = [
  {
    id: "V-1001",
    pelapor: "Lucky Fauzi",
    penemu: "Petugas Sarpras",
    skor: 92,
    tanggal: "2026-07-09",
    status: "COCOK",
  },
  {
    id: "V-1002",
    pelapor: "Ahmad Rizky",
    penemu: null,
    skor: 68,
    tanggal: "2026-07-08",
    status: "EVALUASI",
  },
  {
    id: "V-1003",
    pelapor: "Siti Nurhaliza",
    penemu: "Budi Santoso",
    skor: 35,
    tanggal: "2026-07-07",
    status: "TIDAK COCOK",
  },
  {
    id: "V-1004",
    pelapor: "Dzikri Ibrahim",
    penemu: null,
    skor: 85,
    tanggal: "2026-07-06",
    status: "COCOK",
  },
];

const VerifikasiPage = () => {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");
  const [date, setDate] = useState<string | null>(null);

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="m-0 text-[34px] font-bold leading-tight text-[#1B2559]">
          Verifikasi Pencocokan Barang
        </h1>
      </div>

      <VerifikasiFilter
        onSearch={setSearchText}
        onStatusChange={setStatusFilter}
        onDateChange={(_, dateString) => setDate(Array.isArray(dateString) ? dateString[0] : dateString)}
      />

      <VerifikasiTable data={mockDataVerifikasi} />

    </div>
  );
};

export default VerifikasiPage;