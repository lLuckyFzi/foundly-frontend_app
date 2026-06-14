import { Tag, Button, Tooltip, Progress } from "antd";
import { Eye } from "lucide-react";
import dayjs from "dayjs";

export const getVerifikasiColumns = (navigate: (path: string) => void) => [
  {
    title: "PELAPOR",
    dataIndex: "pelapor",
    key: "pelapor",
    sorter: (a: any, b: any) => a.pelapor.localeCompare(b.pelapor),
    className: "font-bold text-[#1B2559] text-[15px]",
  },
  {
    title: "PENEMU",
    dataIndex: "penemu",
    key: "penemu",
    render: (text: string | null) => {
      if (!text) {
        return <span className="italic text-[#A3AED0]">Tanpa Identitas</span>;
      }
      return <span className="font-medium text-[#1B2559]">{text}</span>;
    },
  },
  {
    title: "SKOR KEMIRIPAN (ML)",
    dataIndex: "skor",
    key: "skor",
    sorter: (a: any, b: any) => a.skor - b.skor,
    render: (skor: number) => {
      let strokeColor = "#EE5D50";
      if (skor >= 80) strokeColor = "#05CD99";
      else if (skor >= 50) strokeColor = "#FFB547";

      return (
        <div className="w-[120px]">
          <Progress 
            percent={skor} 
            size="small" 
            strokeColor={strokeColor}
            format={(percent) => <span className="text-xs font-bold text-[#1B2559]">{percent}%</span>}
          />
        </div>
      );
    },
  },
  {
    title: "TANGGAL DETEKSI",
    dataIndex: "tanggal",
    key: "tanggal",
    sorter: (a: any, b: any) => new Date(a.tanggal).getTime() - new Date(b.tanggal).getTime(),
    render: (text: string) => (
      <span className="font-medium text-[#A3AED0]">
        {dayjs(text).format("DD MMM YYYY")}
      </span>
    ),
  },
  {
    title: "STATUS ML",
    dataIndex: "status",
    key: "status",
    render: (status: string) => {
      let color = "default";
      if (status === "COCOK") color = "success";
      if (status === "EVALUASI") color = "warning";
      if (status === "TIDAK COCOK") color = "error";

      return (
        <Tag color={color} className="m-0 rounded-md border-none px-3 py-1 font-bold tracking-wide">
          {status}
        </Tag>
      );
    },
  },
  {
    title: "AKSI",
    key: "aksi",
    render: (_: any, record: any) => (
      <Tooltip title="Lihat Detail Kecocokan">
        <Button
          type="text"
          icon={<Eye size={20} className="text-[#A3AED0] transition-colors hover:text-[#0D9488]" />}
          onClick={() => navigate(`/verifikasi/${record.id}`)}
          className="flex items-center justify-center"
        />
      </Tooltip>
    ),
  },
];