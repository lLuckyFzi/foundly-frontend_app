import { Modal, Form, Input, Tag } from "antd";

type DetailKlaimModalProps = {
  open: boolean;
  onClose: () => void;
  data: any | null;
};

const DetailKlaimModal = ({ open, onClose, data }: DetailKlaimModalProps) => {
  if (!data) return null;

  return (
    <Modal
      centered
      open={open}
      onCancel={onClose}
      footer={null}
      width={800}
      destroyOnHidden
    >
      <div className="flex flex-col">
        <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-4">
          <h2 className="m-0 text-xl font-bold text-[#1B2559] uppercase tracking-wide">
            Detail Laporan Klaim
          </h2>
          <Tag color="success" className="m-0 rounded-md border-none mr-12! px-3 py-1 font-bold">
            SUDAH DIAMBIL
          </Tag>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          
          <div className="w-full md:w-[45%] shrink-0">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-gray-100 bg-gray-50 shadow-inner">
              {data.image ? (
                <img 
                  src={data.image} 
                  alt="Bukti Pengambilan" 
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm font-medium text-gray-400">
                  Tidak ada foto bukti
                </div>
              )}
            </div>
          </div>

          <div className="w-full md:w-[55%] pt-2">
            <Form
              layout="vertical"
              className="[&_.ant-form-item-label_label]:font-medium [&_.ant-form-item-label_label]:text-[#475569] [&_.ant-form-item]:mb-5"
            >
              <Form.Item label="Nama Petugas">
                <Input 
                  size="large" 
                  value={data.namaPetugas} 
                  readOnly 
                  className="rounded-xl bg-white text-[#1B2559] font-medium border-gray-200" 
                />
              </Form.Item>

              <Form.Item label="Nama Pelapor">
                <Input 
                  size="large" 
                  value={data.namaPelapor} 
                  readOnly 
                  className="rounded-xl bg-white text-[#1B2559] font-medium border-gray-200" 
                />
              </Form.Item>

              <Form.Item label="Nama Barang">
                <Input 
                  size="large" 
                  value={data.namaBarang} 
                  readOnly 
                  className="rounded-xl bg-white text-[#1B2559] font-medium border-gray-200" 
                />
              </Form.Item>

              <Form.Item label="Tanggal & Waktu Klaim" className="mb-0">
                <div className="flex gap-4">
                  <Input 
                    size="large" 
                    value={data.tanggal} 
                    readOnly 
                    className="w-1/2 rounded-xl bg-white text-[#1B2559] font-medium border-gray-200" 
                  />
                  <Input 
                    size="large" 
                    value={data.waktu} 
                    readOnly 
                    className="w-1/2 rounded-xl bg-white text-[#1B2559] font-medium border-gray-200" 
                  />
                </div>
              </Form.Item>
            </Form>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DetailKlaimModal;