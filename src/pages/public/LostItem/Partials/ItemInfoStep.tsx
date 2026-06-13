import { Form, Input, Select } from "antd";

const { Option } = Select;

const ItemInfoStep = () => {
  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-4 pt-2 md:grid-cols-2">
      <Form.Item
        name="namaBarang"
        label={<span className="font-medium text-gray-600">Nama Barang</span>}
        rules={[{ required: true, message: "Nama barang wajib diisi" }]}
      >
        <Input size="large" placeholder="Contoh: Sepatu NB, Tumbler" className="rounded-lg" />
      </Form.Item>

      <Form.Item
        name="kategori"
        label={<span className="font-medium text-gray-600">Kategori</span>}
      >
        <Select size="large" placeholder="Pilih Kategori" className="rounded-lg">
          <Option value="elektronik">Elektronik</Option>
          <Option value="dokumen">Dokumen</Option>
        </Select>
      </Form.Item>

      <Form.Item
        name="lokasiHilang"
        label={<span className="font-medium text-gray-600">Perkiraan Lokasi Kehilangan</span>}
        className="col-span-1 md:col-span-2"
      >
        <Input size="large" placeholder="Sekitar gedung SC..." className="rounded-lg" />
      </Form.Item>
    </div>
  );
};

export default ItemInfoStep;