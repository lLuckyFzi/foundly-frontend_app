import { useState } from "react";
import BarangLaporanFilter from "./Partials/BarangLaporanFilter";
import BarangLaporanTable from "./Partials/BarangLaporanTable";

const mockDataLaporan = [
    {
        id: "L-1024",
        namaBarang: "Laptop Asus ROG",
        kategori: "Elektronik",
        namaPelapor: "Lucky Fauzi",
        tanggal: "2026-07-08",
        lokasi: "Perpustakaan Lantai 1",
        status: "PROSES",
    },
    {
        id: "L-1025",
        namaBarang: "Dompet Kulit Coklat",
        kategori: "Dokumen",
        namaPelapor: "Ahmad Rizky",
        tanggal: "2026-07-07",
        lokasi: "Kantin Gedung B",
        status: "DITEMUKAN",
    },
    {
        id: "L-1026",
        namaBarang: "Kunci Motor Honda",
        kategori: "Aksesoris",
        namaPelapor: "Siti Nurhaliza",
        tanggal: "2026-07-05",
        lokasi: "Parkiran Motor Depan",
        status: "SELESAI",
    },
];

const BarangLaporanPage = () => {
    const [searchText, setSearchText] = useState("");
    const [category, setCategory] = useState("semua");
    const [date, setDate] = useState<string | null>(null);

    return (
        <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="mb-6 flex flex-col gap-1">
                <h1 className="m-0 text-[34px] font-bold leading-tight text-[#1B2559]">
                    Data Barang Laporan
                </h1>
            </div>

            <BarangLaporanFilter
                onSearch={setSearchText}
                onCategoryChange={setCategory}
                onDateChange={(_, dateString) => setDate(Array.isArray(dateString) ? dateString[0] : dateString)}
            />

            <BarangLaporanTable data={mockDataLaporan} />
        </div>
    );
};

export default BarangLaporanPage;