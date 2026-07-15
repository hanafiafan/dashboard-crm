export interface Customer {
  id: string;
  tanggal: string;
  brand: string;
  nama: string;
  noWhatsapp: string;
  statusPipeline: string;
  followUp1Date: string;
  followUp1Note: string;
  followUp1Respon: string;
  followUp2Date: string;
  followUp2Note: string;
  followUp2Respon: string;
}

export interface DataCustomer {
  id: string;
  brand: string;
  tanggal: string;
  nama: string;
  noWhatsapp: string;
  needs: string;
}

export interface PesananWA {
  id: string;
  tanggal: string;
  produk: string;
  jumlah: number;
  alamat: string;
  noTelp: string;
  ekspedisi: string;
  resi: string;
  total: string;
  status: string;
}

export interface PesananWebsite {
  id: string;
  tanggal: string;
  noPesanan: string;
  namaProduk: string;
  qty: number;
  harga: number;
  namaPembeli: string;
  kota: string;
  statusPesanan: string;
  ekspedisi: string;
  noResi: string;
}

export interface WooOrder {
  id: string;
  tanggal: string;
  noPesanan: number;
  namaProduk: string;
  sku: string;
  qty: number;
  harga: number;
  namaPembeli: string;
  noHP: string;
  alamat: string;
  kota: string;
  metodePembayaran: string;
  statusPembayaran: string;
  statusPesanan: string;
  resi: string;
  noteAdmin: string;
}

export interface Komplain {
  id: string;
  bulan: string;
  tanggalPesan: string;
  tanggalKomplain: string;
  noResi: string;
  problem: string;
  solving: string;
  inisialPacking: string;
  totalKomplain: number;
  lastAction: string;
}

export interface AdsData {
  tanggal: string;
  leadWebMasuk: number;
  closingWeb: number;
  closingRateWeb: number;
  nominalClosingWeb: number;
  costPerLeadWeb: number;
  costPerAcquisitionWeb: number;
  leadWAMasuk: number;
  closingWA: number;
  closingRateWA: number;
  nominalClosingWA: number;
  costPerLeadWA: number;
  costPerAcquisitionWA: number;
}

export interface Broadcast {
  id: string;
  tanggal: string;
  jam: string;
  jumlahCustomer: number;
  segmentasi: string;
  isi: string;
  nama: string;
  noWhatsapp: string;
  needs: string;
  status: string;
  waktuKirim: string;
}

export type TabKey = 'overview' | 'customers' | 'data-customer' | 'orders-wa' | 'orders-web' | 'woocommerce' | 'complaints' | 'ads' | 'broadcast';
