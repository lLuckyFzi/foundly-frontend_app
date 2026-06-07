import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";

import FoundItemInstructionsModal from "@/components/public/FoundItemInstructionsModal";
import PublicPageShell from "@/components/public/PublicPageShell";
import ReportActionCard from "@/components/public/ReportActionCard";
import UnibiLogo from "@/components/public/UnibiLogo";

const LandingPage = () => {
  const [isInstructionsOpen, setIsInstructionsOpen] = useState(false);
  const navigate = useNavigate();

  const openInstructions = useCallback(() => {
    setIsInstructionsOpen(true);
  }, []);

  const closeInstructions = useCallback(() => {
    setIsInstructionsOpen(false);
  }, []);

  const goToLostItemReport = useCallback(() => {
    navigate("/report-lost-item/create");
  }, [navigate]);

  return (
    <PublicPageShell headerLeft={<UnibiLogo />}>
      <section className="mx-auto flex min-h-[720px] max-w-5xl flex-col items-center justify-center pb-28 text-center">
        <h1 className="m-0 text-6xl font-bold tracking-wide text-[#49aaa8]">
          FOUNDLY
        </h1>
        <p className="mt-8 max-w-3xl text-xl leading-8 text-[#666666]">
          Welcome to Foundy, Foundly adalah platform pusat penemuan barang
          cerdas berbasis web responsive yang dirancang untuk membantu{" "}
          <strong>warga kampus UNIBI</strong> melaporkan, mencari, dan mengelola
          pengembalian barang hilang maupun barang temuan secara efisien dan
          terpusat.
        </p>
        <div className="mt-24 flex flex-col items-center justify-center gap-20 md:flex-row">
          <ReportActionCard
            description="Daftarkan barang yang Anda temukan dan segera serahkan ke ruangan Sarpras kampus."
            title="Lapor Barang Temuan"
            variant="found"
            onClick={openInstructions}
          />
          <ReportActionCard
            description="Laporkan barang Anda yang hilang agar sistem dapat membantu melakukan pencocokan otomatis."
            title="Lapor Barang Hilang"
            variant="lost"
            onClick={goToLostItemReport}
          />
        </div>
      </section>
      <FoundItemInstructionsModal
        open={isInstructionsOpen}
        onClose={closeInstructions}
      />
    </PublicPageShell>
  );
};

export default LandingPage;
