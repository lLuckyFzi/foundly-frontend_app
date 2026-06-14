import { useState } from "react";
import BarangTemuanFilter from "./Partials/BarangTemuanFilter";
import BarangTemuanTable from "./Partials/BarangTemuanTable";

// --- MOCK DATA ---
const mockData = [
  {
    id: "T-2041",
    namaBarang: "Earphone Wireless Lenovo",
    kategori: "Elektronik",
    tanggal: "2026-07-07",
    lokasi: "Meja Lorong Laboratorium Gedung SC Lantai 2",
    status: "MENUNGGU",
  },
  {
    id: "T-2042",
    namaBarang: "Tumbler Hitam 330ml",
    kategori: "Lainnya",
    tanggal: "2026-07-06",
    lokasi: "Kelas B116 depan meja dosen",
    status: "TERSIMPAN",
  },
  {
    id: "T-2043",
    namaBarang: "Kunci Motor Honda + Gantungan",
    kategori: "Aksesoris",
    tanggal: "2026-07-05",
    lokasi: "Sekitaran Parkiran SC Area Utara",
    status: "COCOK",
  },
];

const BarangTemuanPage = () => {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("semua");
  const [date, setDate] = useState<string | null>(null);

  const handleSearch = (value: string) => setSearchText(value);
  const handleCategoryChange = (value: string) => setCategory(value);
  const handleDateChange = (_: any, dateString: string | null) => {
    setDate(Array.isArray(dateString) ? dateString[0] : dateString);
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
      
      <div className="mb-6 flex flex-col gap-1">
        <h1 className="m-0 text-[34px] font-bold leading-tight text-[#1B2559]">
          Data Barang Temuan
        </h1>
      </div>

      <BarangTemuanFilter
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        onDateChange={handleDateChange}
      />

      <BarangTemuanTable data={mockData} />

    </div>
  );
};

export default BarangTemuanPage;