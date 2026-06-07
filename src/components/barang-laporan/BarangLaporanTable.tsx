import { Button, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Eye } from "lucide-react";
import { memo, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import StatusBadge from "@/components/barang-laporan/StatusBadge";
import type { BarangLaporan } from "@/types/barangLaporan";

type BarangLaporanTableProps = {
  items: BarangLaporan[];
};

const BarangLaporanTable = ({ items }: BarangLaporanTableProps) => {
  const navigate = useNavigate();

  const columns = useMemo<ColumnsType<BarangLaporan>>(
    () => [
      {
        title: "Nama Pelapor",
        dataIndex: "namaPelapor",
        key: "namaPelapor",
      },
      {
        title: "Nama Barang",
        dataIndex: "namaBarang",
        key: "namaBarang",
      },
      {
        title: "No Telepon",
        dataIndex: "noTelepon",
        key: "noTelepon",
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        align: "center",
        render: (_, item) => <StatusBadge status={item.status} />,
      },
      {
        title: "Aksi",
        key: "aksi",
        render: (_, item) => (
          <Button
            className="foundly-detail-button"
            icon={<Eye size={15} />}
            type="text"
            onClick={() => navigate(`/barang-laporan/${item.id}`)}
          >
            Detail
          </Button>
        ),
      },
    ],
    [navigate]
  );

  return (
    <Table<BarangLaporan>
      className="foundly-barang-table"
      columns={columns}
      dataSource={items}
      pagination={false}
      rowKey="id"
    />
  );
};

export default memo(BarangLaporanTable);
