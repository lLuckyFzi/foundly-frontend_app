import { useState } from "react";
import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import AdminSider from "./Partials/AdminSider";
import AdminHeader from "./Partials/AdminHeader";
import AuthModal from "@/components/auth/AuthModal";

const { Content } = Layout;

const AdminLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(!isLoggedIn);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAuthModalOpen(true);
  };

  return (
    <Layout className="min-h-screen bg-[#F4F7FE] font-sans">
      <AdminSider collapsed={collapsed} />
      
      <Layout className="flex flex-col">
        <AdminHeader 
          collapsed={collapsed} 
          setCollapsed={setCollapsed} 
          onLogout={handleLogout} 
        />
        
        <Content className="p-6 md:p-8 max-w-[1600px] w-full mx-auto">
          <Outlet context={{ isLoggedIn }} />
        </Content>
      </Layout>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false)
        }}
        onSuccess={handleLoginSuccess}
      />
    </Layout>
  );
};

export default AdminLayout;