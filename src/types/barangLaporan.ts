export type BarangLaporanStatus =
  | "PROSES"
  | "DITEMUKAN"
  | "TIDAK_DITEMUKAN"
  | "SELESAI";

export interface BarangLaporan {
  id: string;
  namaPelapor: string;
  namaBarang: string;
  noTelepon: string;
  lokasiKehilangan: string;
  kategori: string;
  tanggal: string;
  waktu: string;
  status: BarangLaporanStatus;
  deskripsi: string;
  image: string;
}
