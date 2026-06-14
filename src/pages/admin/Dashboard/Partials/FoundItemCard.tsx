import { useState } from "react";
import { Tag, Button, message } from "antd";
import ClaimReportModal, { type ClaimReportData } from "./ClaimReportModal";

const mockFoundItems = [
  {
    id: 1,
    name: "Earphone Wireless Lenovo",
    description: "Ditemukan di Meja Lorong Laboratorium",
    status: "COCOK",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Tumbler Hitam 330ml",
    description: "Ditemukan di Kelas B116 depan meja dosen",
    status: "MENUNGGU",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Kunci Motor Honda + Gantungan",
    description: "Ditemukan di sekitaran Parkiran SC",
    status: "COCOK",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=600&auto=format&fit=crop",
  },
];

const FoundItemCard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ClaimReportData | null>(null);

  const handleBuatLaporan = (item: typeof mockFoundItems[0]) => {
    setSelectedItem({
      namaPetugas: "Petugas Sarpras", 
      namaPelapor: "Lucky Fauzi", 
      namaBarang: item.name,
      tanggalKlaim: new Date().toLocaleDateString("id-ID").replace(/\//g, "-"),
      waktuKlaim: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB",
      image: item.image,
    });
    setIsModalOpen(true);
  };

  const handleSaveKlaim = () => {
    message.success("Laporan klaim berhasil disimpan!");
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  return (
    <div className="flex min-h-[320px] flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="m-0 text-lg font-bold text-gray-800">
          Barang Ditemukan
        </h3>
        <span className="rounded-full bg-[#E8F8F6] px-3 py-1 text-sm font-medium text-[#11998E]">
          {mockFoundItems.length} barang ditemukan
        </span>
      </div>

      <div className="flex flex-col gap-5 overflow-y-auto pr-1">
        {mockFoundItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border-b border-gray-50 pb-4 last:border-b-0 last:pb-0"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-16 w-16 shrink-0 rounded-xl border border-gray-100 object-cover"
            />

            <div className="min-w-0 flex-1">
              <h4 className="m-0 truncate text-[15px] font-semibold text-gray-800">
                {item.name}
              </h4>
              <p className="m-0 mt-0.5 line-clamp-2 leading-relaxed text-sm text-gray-500">
                {item.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
              <Tag
                color={item.status === "COCOK" ? "success" : "warning"}
                className="m-0 rounded-md border-none px-2.5 py-0.5 font-semibold"
              >
                {item.status}
              </Tag>
              
              {/* Conditional Rendering Button */}
              {item.status === "COCOK" && (
                <Button 
                  type="primary" 
                  size="small"
                  onClick={() => handleBuatLaporan(item)}
                  className="h-7 rounded-md border-none bg-[#11998E] px-3 text-[12px] font-medium hover:bg-teal-700"
                >
                  Buat Laporan
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      <ClaimReportModal
        open={isModalOpen}
        claimData={selectedItem}
        onCancel={() => {
          setIsModalOpen(false);
          setSelectedItem(null);
        }}
        onSave={handleSaveKlaim}
      />
    </div>
  );
};

export default FoundItemCard;