import { useParams, useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { ChevronLeft } from "lucide-react";
import DetailReportInfo from "./Partials/DetailReportInfo";
import DetailReportImage from "./Partials/DetailReportImage";

const { Text } = Typography

const DetailBarangLaporanPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const mockDetailReport = {
    id: id || "L-1024",
    namaBarang: "Laptop Asus ROG",
    kategori: "Elektronik",
    namaPelapor: "Lucky Fauzi",
    nomorKontak: "0815-5746-47XX",
    tanggal: "2026-07-08",
    waktu: "15:30 WIB",
    lokasi: "Tertinggal di Perpustakaan Lantai 1, dekat meja komputer nomor 4",
    deskripsiTambahan: "Warna hitam, ada stiker Github dan Vercel di cover belakang. Di dalam tasnya ada charger ori dan mouse wireless Logitech.",
    status: "PROSES",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?q=80&w=800&auto=format&fit=crop",
  };

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-500 flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-gray-100 pb-5">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 mt-1">
            <Button
              type="text"
              icon={<ChevronLeft size={20} className="text-[#1B2559]" />}
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-gray-100 shadow-sm hover:bg-gray-50"
            />
            <Text className="m-0! text-[26px]! font-bold! leading-none! text-[#1B2559]!">
              Detail Laporan - {mockDetailReport.id}
            </Text>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
        <div className="lg:col-span-7 xl:col-span-8 w-full">
          <DetailReportInfo item={mockDetailReport} />
        </div>
        <div className="lg:col-span-5 xl:col-span-4 w-full">
          <DetailReportImage imageUrl={mockDetailReport.image} itemName={mockDetailReport.namaBarang} />
        </div>
      </div>
    </div>
  );
};

export default DetailBarangLaporanPage;