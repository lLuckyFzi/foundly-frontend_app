import { useState } from "react";
import VerifikasiFilter from "./Partials/VerifikasiFilter";
import VerifikasiTable from "./Partials/VerifikasiTable";
import { useGetPendingVerificationsQuery } from "@/hooks/queries/admin/useVerificationQueries";

const VerifikasiPage = () => {
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");
  const [date, setDate] = useState<string | null>(null);

  const {
    data,
    isLoading,
  } = useGetPendingVerificationsQuery();

  console.log("Verification API:", data);

  const verificationData =
    data?.data?.map((item: any) => ({
      id: item.id_pencocokan,

      pelapor:
        item.barang_hilang?.user?.nama,

      penemu:
        item.barang_temuan?.user?.nama ||
        "Tanpa Identitas",

      skor:
        item.tingkat_kemiripan,

      tanggal:
        new Date(),

      status:
        item.tingkat_kemiripan >= 80
          ? "COCOK"
          : item.tingkat_kemiripan >= 50
          ? "EVALUASI"
          : "TIDAK COCOK",
    })) || [];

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
        onDateChange={(_, dateString) =>
          setDate(
            Array.isArray(dateString)
              ? dateString[0]
              : dateString
          )
        }
      />

      <VerifikasiTable
        data={verificationData}
        loading={isLoading}
      />
    </div>
  );
};

export default VerifikasiPage;