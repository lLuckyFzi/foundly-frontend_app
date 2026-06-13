import { Outlet } from "react-router-dom";
import PublicHeader from "./PublicHeader";
import AuthModal from "@/components/auth/AuthModal";
import { useState } from "react";

const PublicLayout = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans">
      <PublicHeader
        onLogout={() => setIsLoggedIn(false)}
        isLoggedIn={isLoggedIn}
        onTriggerLogin={() => setIsAuthModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-[1440px]">
        <Outlet />
      </main>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleLoginSuccess}
      />
    </div>
  );
};

export default PublicLayout;