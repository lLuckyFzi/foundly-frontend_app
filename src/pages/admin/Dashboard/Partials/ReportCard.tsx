import { Button } from "antd";
import { FileText } from "lucide-react";

const ReportCard = () => {
    return (
        <>
            <div className="flex min-h-[240px] flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4">
                    {/* Box Icon dipoles dengan warna teal soft yang serasi */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8F8F6]">
                        <FileText size={22} className="text-[#11998E]" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 m-0">
                        Laporkan Barang Temuan
                    </h3>
                </div>

                <p className="mt-4 text-[14px] leading-relaxed text-gray-500 max-w-xl">
                    Catat barang temuan dari pihak kampus maupun lingkungan sekitar agar dapat
                    membantu pemilik menemukan kembali barang yang hilang.
                </p>

                <div className="mt-auto flex justify-end">
                    <Button
                        type="primary"
                        size="large"
                        className="h-11 rounded-xl bg-[#11998E] hover:bg-teal-700 border-none font-medium px-6 shadow-sm shadow-teal-500/10"
                    >
                        Buat Laporan
                    </Button>
                </div>
            </div>
        </>
    );
};

export default ReportCard;