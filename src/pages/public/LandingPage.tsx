import { useState } from "react";
import { Input, Select, Button, Tag, Empty, Dropdown } from "antd";
import {
  Search,
  MapPin,
  Clock,
  Plus,
  PackageOpen,
  Filter
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const mockItems = [
  {
    id: 1,
    type: "HILANG",
    name: "Earphone Wireless Lenovo",
    category: "Elektronik",
    location: "Meja Lorong Laboratorium",
    time: "11 Apr 2026 • 12:04 WIB",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=600&auto=format&fit=crop",
    status: "PROSES",
  },
  {
    id: 2,
    type: "TEMUAN",
    name: "Tumbler Hitam 330ml",
    category: "Lainnya",
    location: "Kelas B116 depan meja",
    time: "27 Mar 2026 • 09:15 WIB",
    image: null,
    status: "MENUNGGU",
  },
  {
    id: 3,
    type: "HILANG",
    name: "Kunci Motor Honda + Gantungan",
    category: "Aksesoris",
    location: "Sekitaran Parkiran SC",
    time: "10 Apr 2026 • 16:30 WIB",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=600&auto=format&fit=crop",
    status: "PROSES",
  },
  {
    id: 4,
    type: "HILANG",
    name: "Dompet Kulit Coklat",
    category: "Dokumen",
    location: "Kantin Kampus 1",
    time: "09 Apr 2026 • 13:00 WIB",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=600&auto=format&fit=crop",
    status: "SELESAI",
  },
];

const LandingPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const getStatusColor = (status: string) => {
    switch (status.toUpperCase()) {
      case "PROSES":
        return "processing";
      case "MENUNGGU":
        return "warning";
      case "SELESAI":
        return "success";
      default:
        return "default";
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F9FAFB] pb-24 md:pb-12">

      <section className="bg-white px-6 py-10 shadow-sm md:py-16">
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-800 md:text-4xl">
            Pusat Penemuan Barang <span className="text-[#0D9488] font-bold">UNIBI</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-gray-500 md:text-base">
            Platform pintar untuk membantu warga kampus melaporkan, mencari, dan mencocokkan barang hilang atau temuan secara cepat dan terpusat.
          </p>

          <div className="hidden justify-center gap-4 md:flex">
            <Button
              size="large"
              icon={<PackageOpen size={18} />}
              className="h-12 rounded-xl border-gray-300 px-8 font-medium text-gray-700 hover:border-[#0D9488] hover:text-[#0D9488]"
              onClick={() => navigate('/report-found-item/create')}
            >
              Lapor Temuan
            </Button>
            <Button
              type="primary"
              size="large"
              icon={<Plus size={18} />}
              className="h-12 rounded-xl bg-red-500! px-8 font-medium hover:bg-teal-700 shadow-md shadow-teal-500/20"
              onClick={() => navigate('/report-lost-item/create')}
            >
              Lapor Kehilangan
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-6xl px-6">

        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Daftar Barang</h2>
          <div className="flex w-full gap-3 md:w-auto">
            <Input
              size="large"
              placeholder="Cari nama barang..."
              prefix={<Search size={18} className="text-gray-400" />}
              className="rounded-xl w-full md:w-72"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Select
              size="large"
              defaultValue="semua"
              className="w-32 rounded-xl"
              suffixIcon={<Filter size={16} />}
              options={[
                { value: 'semua', label: 'Semua' },
                { value: 'hilang', label: 'Hilang' },
                { value: 'temuan', label: 'Temuan' },
              ]}
            />
          </div>
        </div>

        {mockItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {mockItems.map((item) => (
              <div
                key={item.id}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                onClick={() => console.log("Navigate to detail", item.id)}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center text-gray-400">
                      <PackageOpen size={40} strokeWidth={1} />
                      <span className="mt-2 text-xs">Tanpa Foto</span>
                    </div>
                  )}

                  <div className="absolute left-3 top-3">
                    <Tag
                      className="m-0 rounded-md border-none px-3 py-1 font-semibold shadow-sm"
                      color={item.type === "HILANG" ? "error" : "success"}
                    >
                      {item.type}
                    </Tag>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-3 flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 text-base font-semibold leading-snug text-gray-800">
                      {item.name}
                    </h3>
                    <Tag 
                      color={getStatusColor(item.status)}
                      className="m-0 h-fit shrink-0 rounded-md border-none px-2 py-0.5 text-[11px] font-bold tracking-wide"
                    >
                      {item.status}
                    </Tag>
                  </div>

                  <div className="mt-auto flex flex-col gap-2 text-sm text-gray-500">
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="mt-0.5 shrink-0 text-gray-400" />
                      <span className="line-clamp-1">{item.location}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock size={16} className="mt-0.5 shrink-0 text-gray-400" />
                      <span>{item.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex min-h-[40vh] items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white">
            <Empty description={<span className="text-gray-400">Belum ada data barang</span>} />
          </div>
        )}
      </section>

      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <Dropdown
          trigger={['click']}
          placement="topLeft"
          menu={{
            items: [
              {
                key: '1',
                label: <span className="font-medium text-red-500 group-hover:text-white">Lapor Kehilangan</span>,
                icon: <Search size={16} className="text-red-500 group-hover:text-white" />,
                onClick: () => navigate('/report-lost-item/create'),
                className: "py-3 px-4 hover:bg-red-500! group",
              },
              {
                key: '2',
                label: <span className="font-medium text-gray-700">Lapor Temuan</span>,
                icon: <PackageOpen size={16} className="text-[#0D9488]" />,
                onClick: () => navigate('/report-found-item/create'),
                className: "py-3 px-4",
              },
            ]
          }}
        >
          <button className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0D9488] text-white shadow-lg shadow-teal-600/30 transition-transform active:scale-95">
            <Plus size={28} strokeWidth={2.5} className="text-white" />
          </button>
        </Dropdown>
      </div>

    </div>
  );
};

export default LandingPage;