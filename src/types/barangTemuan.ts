export type BarangTemuanStatus = "MENUNGGU" | "PROSES" | "COCOK";

export interface BarangTemuan {
  id: string;
  namaBarang: string;
  kategori: string;
  lokasi: string;
  tanggal: string;
  waktu: string;
  status: BarangTemuanStatus;
  deskripsi: string;
  image: string;
}
