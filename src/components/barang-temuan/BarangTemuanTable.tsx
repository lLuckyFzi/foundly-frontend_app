import { Button, Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Eye } from "lucide-react";
import { memo, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import StatusBadge from "@/components/barang-temuan/StatusBadge";
import type { BarangTemuan } from "@/types/barangTemuan";

type BarangTemuanTableProps = {
  items: BarangTemuan[];
};

const BarangTemuanTable = ({ items }: BarangTemuanTableProps) => {
  const navigate = useNavigate();

  const columns = useMemo<ColumnsType<BarangTemuan>>(
    () => [
      {
        title: "Nama Barang",
        dataIndex: "namaBarang",
        key: "namaBarang",
        width: "20%",
      },
      {
        title: "Tanggal ditemukan",
        dataIndex: "tanggal",
        key: "tanggal",
        width: "20%",
      },
      {
        title: "Lokasi Barang",
        dataIndex: "lokasi",
        key: "lokasi",
        ellipsis: true,
        width: "24%",
      },
      {
        title: "Status",
        dataIndex: "status",
        key: "status",
        align: "center",
        width: "20%",
        render: (_, item) => <StatusBadge status={item.status} />,
      },
      {
        title: "Aksi",
        key: "aksi",
        width: "16%",
        render: (_, item) => (
          <Button
            className="foundly-detail-button"
            icon={<Eye size={17} />}
            type="text"
            onClick={() => navigate(`/barang-temuan/${item.id}`)}
          >
            Detail
          </Button>
        ),
      },
    ],
    [navigate]
  );

  return (
    <Table<BarangTemuan>
      className="foundly-barang-table"
      columns={columns}
      dataSource={items}
      pagination={false}
      rowKey="id"
    />
  );
};

export default memo(BarangTemuanTable);
