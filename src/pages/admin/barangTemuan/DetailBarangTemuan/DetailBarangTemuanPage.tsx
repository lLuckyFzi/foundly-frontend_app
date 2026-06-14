import { useParams, useNavigate } from "react-router-dom";
import { Button, Typography } from "antd";
import { ChevronLeft } from "lucide-react";
import DetailItemInfo from "./Partials/DetailItemInfo";
import DetailItemImage from "./Partials/DetailItemImage";

const { Text } = Typography

const DetailBarangTemuanPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const mockDetailItem = {
    id: id || "T-2041",
    namaBarang: "Earphone Wireless Lenovo",
    kategori: "Elektronik",
    tanggal: "2026-07-07",
    waktu: "12:04 WIB",
    lokasi: "Meja Lorong Laboratorium Komputer Gedung SC Lantai 2 Kampus Utama",
    deskripsiTambahan: "Warna hitam matte, ada goresan tipis di bagian case pengisi daya sebelah kiri. Di dalam case terdapat stiker inisial huruf 'L'.",
    status: "MENUNGGU",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop",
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
              Detail Barang Temuan - {mockDetailItem.id}
            </Text>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start w-full">
        
        <div className="lg:col-span-7 xl:col-span-8 w-full">
          <DetailItemInfo item={mockDetailItem} />
        </div>

        <div className="lg:col-span-5 xl:col-span-4 w-full">
          <DetailItemImage imageUrl={mockDetailItem.image} itemName={mockDetailItem.namaBarang} />
        </div>

      </div>

    </div>
  );
};

export default DetailBarangTemuanPage;