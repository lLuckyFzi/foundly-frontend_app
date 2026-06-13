import { useState } from "react";
import { Modal, Form, Input, Button, Tabs, message } from "antd";
import { User, Lock, Fingerprint } from "lucide-react";

type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
};

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [activeTab, setActiveTab] = useState("login");
  const [isLoading, setIsLoading] = useState(false);

  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();

  const handleLogin = async (values: any) => {
    setIsLoading(true);
    try {
      console.log("Login Payload:", values);
      setTimeout(() => {
        message.success("Berhasil masuk ke portal!");
        setIsLoading(false);
        onSuccess();
        onClose();
        loginForm.resetFields();
      }, 1500);
    } catch (error) {
      setIsLoading(false);
      message.error("Gagal masuk. Periksa kembali kredensial Anda.");
    }
  };

  const handleRegister = async (values: any) => {
    setIsLoading(true);
    try {
      console.log("Register Payload:", values);
      setTimeout(() => {
        message.success("Pendaftaran berhasil! Silakan masuk.");
        setIsLoading(false);
        setActiveTab("login");
        registerForm.resetFields();
      }, 1500);
    } catch (error) {
      setIsLoading(false);
      message.error("Pendaftaran gagal.");
    }
  };

  const tabItems = [
    {
      key: "login",
      label: <span className="px-4 text-base font-medium">Masuk</span>,
      children: (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="mb-6 mt-2 text-center">
            <h3 className="text-xl font-bold text-gray-800">Selamat Datang Kembali</h3>
            <p className="mt-1 text-sm text-gray-500">
              Gunakan akun portal Eureka UNIBI Anda untuk masuk.
            </p>
          </div>

          <Form form={loginForm} layout="vertical" onFinish={handleLogin} requiredMark={false}>
            <Form.Item
              name="npm"
              rules={[{ required: true, message: "NPM wajib diisi" }]}
            >
              <Input
                size="large"
                prefix={<Fingerprint size={18} className="mr-2 text-gray-400" />}
                placeholder="NPM Mahasiswa / NIK Pegawai"
                className="h-12 rounded-xl text-[15px]"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "Kata sandi wajib diisi" }]}
              className="mb-8"
            >
              <Input.Password
                size="large"
                prefix={<Lock size={18} className="mr-2 text-gray-400" />}
                placeholder="Kata Sandi"
                className="h-12 rounded-xl text-[15px]"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={isLoading}
              className="h-12 w-full rounded-xl bg-[#0D9488] text-[15px] font-semibold shadow-md shadow-teal-500/20 hover:bg-teal-700"
            >
              Masuk Sekarang
            </Button>
          </Form>
        </div>
      ),
    },
    {
      key: "register",
      label: <span className="px-4 text-base font-medium">Daftar Akun</span>,
      children: (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="mb-6 mt-2 text-center">
            <h3 className="text-xl font-bold text-gray-800">Buat Akun Foundly</h3>
            <p className="mt-1 text-sm text-gray-500">
              Daftarkan identitas Anda untuk mulai melaporkan barang.
            </p>
          </div>

          <Form form={registerForm} layout="vertical" onFinish={handleRegister} requiredMark={false}>
            <Form.Item
              name="npm"
              rules={[{ required: true, message: "NPM wajib diisi" }]}
              className="mb-4"
            >
              <Input
                size="large"
                prefix={<Fingerprint size={18} className="mr-2 text-gray-400" />}
                placeholder="NPM Mahasiswa"
                className="h-12 rounded-xl text-[15px]"
              />
            </Form.Item>

            <Form.Item
              name="name"
              rules={[{ required: true, message: "Nama lengkap wajib diisi" }]}
              className="mb-4"
            >
              <Input
                size="large"
                prefix={<User size={18} className="mr-2 text-gray-400" />}
                placeholder="Nama Lengkap"
                className="h-12 rounded-xl text-[15px]"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "Kata sandi wajib dibuat" }]}
              className="mb-8"
            >
              <Input.Password
                size="large"
                prefix={<Lock size={18} className="mr-2 text-gray-400" />}
                placeholder="Buat Kata Sandi"
                className="h-12 rounded-xl text-[15px]"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={isLoading}
              className="h-12 w-full rounded-xl bg-gray-800 text-[15px] font-semibold text-white shadow-md hover:bg-gray-700"
            >
              Daftar Sekarang
            </Button>
          </Form>
        </div>
      ),
    },
  ];

  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      footer={null}
      centered
      width={420}
      destroyOnHidden
      mask={{ closable: !isLoading }}
      closable={!isLoading}
      className="foundly-auth-modal p-0!"
    >
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        centered
        items={tabItems}
        className="[&_.ant-tabs-nav]:mb-2"
      />
    </Modal>
  );
};

export default AuthModal;