import { Customer, PesananWA, WooOrder, PesananWebsite, Komplain, AdsData } from './types';

export const customers: Customer[] = [
  { id: '1', tanggal: '2026-05-06', brand: 'BSB', nama: 'Novidia', noWhatsapp: '62811851361', statusPipeline: 'Lainnya', followUp1Date: '', followUp1Note: '', followUp1Respon: 'Not Send', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '2', tanggal: '2026-05-06', brand: 'BSB', nama: 'RIA', noWhatsapp: '6285795357847', statusPipeline: 'Lainnya', followUp1Date: '', followUp1Note: '', followUp1Respon: 'Not Send', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '3', tanggal: '2026-05-07', brand: 'BSB', nama: 'Salmanazhar', noWhatsapp: '6282144656355', statusPipeline: 'Lainnya', followUp1Date: '2026-06-23', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '4', tanggal: '2026-05-07', brand: 'BSB', nama: 'Yoswendi', noWhatsapp: '6281374228558', statusPipeline: 'Responden', followUp1Date: '2026-06-25', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '5', tanggal: '2026-05-07', brand: 'BSB', nama: 'Allan', noWhatsapp: '62811662544', statusPipeline: 'Responden', followUp1Date: '2026-06-23', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '6', tanggal: '2026-05-07', brand: 'BSB', nama: 'Sales BSB', noWhatsapp: '6285117832747', statusPipeline: 'Lainnya', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '7', tanggal: '2026-05-08', brand: 'BSB', nama: 'Safitri', noWhatsapp: '6285779970679', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '8', tanggal: '2026-05-09', brand: 'BSB', nama: 'Bisnis Keluarga', noWhatsapp: '6281331994436', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Replied', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '9', tanggal: '2026-05-09', brand: 'BSB', nama: 'Mulyani', noWhatsapp: '6281357350507', statusPipeline: 'Responden', followUp1Date: '2026-06-25', followUp1Note: 'Promosi Website', followUp1Respon: 'Replied', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '10', tanggal: '2026-05-09', brand: 'BSB', nama: 'Sita', noWhatsapp: '628127573988', statusPipeline: 'Lainnya', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '11', tanggal: '2026-05-09', brand: 'BSB', nama: 'Art', noWhatsapp: '6282128137070', statusPipeline: 'Lainnya', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '12', tanggal: '2026-05-09', brand: 'BSB', nama: 'Pribadi', noWhatsapp: '6282256698562', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '13', tanggal: '2026-05-09', brand: 'BSB', nama: 'Yani', noWhatsapp: '6282113996660', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '14', tanggal: '2026-05-10', brand: 'BSB', nama: 'NIA', noWhatsapp: '6289637340675', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '15', tanggal: '2026-05-10', brand: 'BSB', nama: 'LUTFI', noWhatsapp: '6285188163410', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '16', tanggal: '2026-05-10', brand: 'BSB', nama: 'Prie S', noWhatsapp: '628111495636', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '17', tanggal: '2026-05-11', brand: 'BSB', nama: 'Sultoni', noWhatsapp: '6282122624908', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '18', tanggal: '2026-05-11', brand: 'BSB', nama: 'Ali Pridho', noWhatsapp: '6283128853111', statusPipeline: 'Responden', followUp1Date: '2026-06-23', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '19', tanggal: '2026-05-11', brand: 'BSB', nama: 'AL Fatih', noWhatsapp: '6285156574943', statusPipeline: 'Reseller Dropshipper', followUp1Date: '2026-06-23', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '20', tanggal: '2026-05-11', brand: 'BSB', nama: 'Nita', noWhatsapp: '6281240369185', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '21', tanggal: '2026-05-11', brand: 'BSB', nama: 'Mrs. Stoicism', noWhatsapp: '628115423299', statusPipeline: 'Responden', followUp1Date: '2026-06-24', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '22', tanggal: '2026-05-12', brand: 'BSB', nama: 'Semongko', noWhatsapp: '6285750432359', statusPipeline: 'Responden', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '23', tanggal: '2026-05-12', brand: 'BSB', nama: 'Chika', noWhatsapp: '628983457893', statusPipeline: 'Reseller Dropshipper', followUp1Date: '2026-06-26', followUp1Note: 'Promosi Website', followUp1Respon: 'Read Only', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '24', tanggal: '2026-06-10', brand: 'BSB', nama: 'Dodi Garnadi', noWhatsapp: '6281316366021', statusPipeline: 'Closing', followUp1Date: '', followUp1Note: '', followUp1Respon: '', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '25', tanggal: '2026-06-20', brand: 'BSB', nama: 'Ihsan Hasbullah', noWhatsapp: '6281320733400', statusPipeline: 'Closing', followUp1Date: '', followUp1Note: '', followUp1Respon: '', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
  { id: '26', tanggal: '2026-05-20', brand: 'BSS', nama: 'Herlambang', noWhatsapp: '628122744582', statusPipeline: 'Responden', followUp1Date: '', followUp1Note: '', followUp1Respon: '', followUp2Date: '', followUp2Note: '', followUp2Respon: '' },
];

export const pesananWA: PesananWA[] = [
  { id: '1', tanggal: '2026-06-10', produk: 'Benih prem labu kuning, sawi caisim, gunting dahan ranting', jumlah: 13, alamat: 'Jl. Rancabentang Timur RT07 RW12, Cibereum, Cimahi Selatan, Kota Cimahi, Jabar 40535', noTelp: '82216220692', ekspedisi: 'SPX', resi: 'SPXID064479588896', total: 'Rp 119.000', status: 'Pesanan Selesai' },
  { id: '2', tanggal: '2026-06-10', produk: 'Prem Kacang Panjang (4), Prem Paprika Mixed (4), Prem Cabe Rawit (1), Paket 5 Cabai, Seledri (2), Pupuk Buah & Daun', jumlah: 15, alamat: 'Rezky Graha 2 Blok B1 No.1, Bulutempte, Bone, Sulsel 92732', noTelp: '81355550880', ekspedisi: '', resi: '', total: '', status: 'GAGAL' },
  { id: '3', tanggal: '2026-06-16', produk: 'Paket 5 Cabe, Prem Kemangi, Bayam Hijau, Pakcoy, Sunflower, Paket 5 Buah Merambat, dll', jumlah: 18, alamat: 'Jl Pengembak No 24, Sanur Kauh, Denpasar Selatan 80228', noTelp: '81356827980', ekspedisi: '', resi: '', total: '', status: 'GAGAL' },
  { id: '4', tanggal: '2026-06-17', produk: 'Pare, Seledri, Kubis, Tomat, Terung, Kangkung, Tomat Cherry, Daun Bawang, Sawi Hijau', jumlah: 9, alamat: 'Perumahan Bumi Adipura, Jln Pinus IX No 42, Bandung', noTelp: '81271130979', ekspedisi: 'SPX', resi: 'SPXID067768988306', total: 'Rp 29.850', status: 'Pengiriman' },
  { id: '5', tanggal: '2026-06-24', produk: 'Prem Bayam Merah (1), Kubis Ungu (2), Ketumbar (2)', jumlah: 5, alamat: 'Jl. Cangkringan Gang Yudhistira, Purwomartani, Kalasan, Sleman, Yogyakarta 55571', noTelp: '85713099027', ekspedisi: 'SPX', resi: 'SPXID067449618326', total: 'Rp 55.000', status: 'Pengiriman' },
  { id: '6', tanggal: '2026-06-27', produk: 'Paket 25 Pemula', jumlah: 1, alamat: 'Ds. Tanjungsari, Sadananya, Ciamis, Jawa Barat 46256', noTelp: '81224665275', ekspedisi: '', resi: '', total: 'Rp 43.000', status: 'Menunggu Pembayaran' },
  { id: '7', tanggal: '2026-06-27', produk: 'Paket 25 Pemula', jumlah: 1, alamat: 'Ds. Saing Prupuk RT03, Batu Engau, Paser, Kaltim', noTelp: '81331715075', ekspedisi: '', resi: '', total: 'Rp 61.000', status: 'Menunggu Pembayaran' },
  { id: '8', tanggal: '2026-07-08', produk: 'Paket 25 Pemula', jumlah: 1, alamat: 'Jl. Pala Timur 3/13, Mejasem Barat, Kramat, Kab.Tegal 52181', noTelp: '8164246570', ekspedisi: 'SPX', resi: 'SPXID066562726987', total: 'Rp 38.500', status: 'Pengiriman' },
];

export const wooOrders: WooOrder[] = [
  { id: '1', tanggal: '2026-05-22', noPesanan: 5793, namaProduk: 'Paket 50 Bibit Sayuran Varian Tanaman Lengkap', sku: '50P-SK', qty: 1, harga: 55000, namaPembeli: 'Afan Test', noHP: '88229975818', alamat: 'Sidorejo, Mliwis, Cepogo', kota: 'Boyolali', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '2', tanggal: '2026-05-22', noPesanan: 5793, namaProduk: 'Paket 25 Macam Benih Sayuran Lengkap', sku: '25P-SP', qty: 1, harga: 30000, namaPembeli: 'Afan Test', noHP: '88229975818', alamat: 'Sidorejo, Mliwis, Cepogo', kota: 'Boyolali', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '3', tanggal: '2026-05-26', noPesanan: 5796, namaProduk: 'Greenbox Magic - Paket Berkebun Mudah', sku: 'PK-BS-GBM', qty: 1, harga: 89000, namaPembeli: 'Bayu Ramadhito', noHP: '81337408735', alamat: 'Dukuh Bulak Banteng, Suropati', kota: 'Surabaya', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '4', tanggal: '2026-05-27', noPesanan: 5797, namaProduk: 'Paket 25 Macam Benih Sayuran Lengkap', sku: '25P-SP', qty: 1, harga: 30000, namaPembeli: 'Susanthy Dewi', noHP: '811128928', alamat: 'Jl. Melati Raya, Jatiwarna, Pondok Melati', kota: 'Bekasi', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '5', tanggal: '2026-05-27', noPesanan: 5797, namaProduk: 'Benih Cabe 10 Macam Cabai Konsumsi', sku: '10P-CK', qty: 1, harga: 15000, namaPembeli: 'Susanthy Dewi', noHP: '811128928', alamat: 'Jl. Melati Raya, Jatiwarna, Pondok Melati', kota: 'Bekasi', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '6', tanggal: '2026-05-29', noPesanan: 5798, namaProduk: 'Polybag Tanaman 500gr 20x20', sku: 'P20-500', qty: 1, harga: 23000, namaPembeli: 'Pepe P', noHP: '87825113706', alamat: 'Karang Duwet, Winong', kota: 'Boyolali', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '7', tanggal: '2026-06-18', noPesanan: 5802, namaProduk: 'Benih Timun Baby F1', sku: 'PRE-SB-TB01', qty: 1, harga: 8000, namaPembeli: 'Dodi Garnadi', noHP: '81316366021', alamat: 'Balai Perbenihan, Pakem, Sleman', kota: 'Sleman', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '8', tanggal: '2026-06-18', noPesanan: 5802, namaProduk: 'Benih Cabe Rawit Hijau Unggul', sku: 'PRE-C-RH01', qty: 1, harga: 8000, namaPembeli: 'Dodi Garnadi', noHP: '81316366021', alamat: 'Balai Perbenihan, Pakem, Sleman', kota: 'Sleman', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
  { id: '9', tanggal: '2026-06-20', noPesanan: 5803, namaProduk: 'Paket 5 Selada + Paket 4 Paprika', sku: '5P-SEL', qty: 1, harga: 18500, namaPembeli: 'Ihsan Hasbullah', noHP: '6281320733400', alamat: 'Kp. Panyingkiran, Harumansari, Kadungora', kota: 'Garut', metodePembayaran: 'Xendit', statusPembayaran: 'Pending', statusPesanan: 'pending', resi: '', noteAdmin: '' },
];

export const pesananWebsite: PesananWebsite[] = [
  { id: '1', tanggal: '2026-05-15', noPesanan: '5777', namaProduk: 'Paket 25 Macam Benih Sayuran', qty: 1, harga: 30000, namaPembeli: 'Dien Nadhif Rajih Ibrahim', kota: 'Pacitan, Jawa Timur', statusPesanan: 'Sedang Diproses', ekspedisi: 'TIKI - ECO', noResi: '' },
  { id: '2', tanggal: '2026-05-15', noPesanan: '5779', namaProduk: 'Paket 5 Benih 30 Hari Panen', qty: 1, harga: 8000, namaPembeli: 'Dien Nadhif Rajih Ibrahim', kota: 'Pacitan, Jawa Timur', statusPesanan: 'Sedang Diproses', ekspedisi: 'TIKI - ECO', noResi: '' },
  { id: '3', tanggal: '2026-05-17', noPesanan: '5780', namaProduk: 'Paket 25 Macam Benih Sayuran', qty: 1, harga: 30000, namaPembeli: 'Lala Nurlaila', kota: 'Tasikmalaya', statusPesanan: 'Sedang Diproses', ekspedisi: 'TIKI - ECO', noResi: '' },
  { id: '4', tanggal: '2026-05-08', noPesanan: '5743', namaProduk: 'Paket 25 Macam Benih Sayuran', qty: 1, harga: 30000, namaPembeli: 'Yos Wendi', kota: 'Padang', statusPesanan: 'Sedang Diproses', ekspedisi: 'TIKI - REG', noResi: '' },
  { id: '5', tanggal: '2026-05-28', noPesanan: '5797', namaProduk: 'Paket 25 Macam Benih Sayuran + Paket 10 Cabe Konsumsi', qty: 2, harga: 45000, namaPembeli: 'Susanthy Dewi Nurbany', kota: 'Bekasi, Jawa Barat', statusPesanan: 'Sedang Diproses', ekspedisi: 'JNT - EZ', noResi: '' },
  { id: '6', tanggal: '2026-06-20', noPesanan: '5803', namaProduk: 'Paket 5 Selada + Paket 4 Paprika', qty: 2, harga: 18500, namaPembeli: 'Ihsan Hasbullah', kota: 'Garut', statusPesanan: 'Pesanan Selesai', ekspedisi: 'JNT - EZ', noResi: '1359353554' },
];

export const komplains: Komplain[] = [
  { id: '1', bulan: 'Juni', tanggalPesan: '2026-06-20', tanggalKomplain: '2026-06-22', noResi: '#5803', problem: 'Beli paket benih selada dikirim benih semangka', solving: 'Refund', inisialPacking: 'H', totalKomplain: 1, lastAction: 'Selesai' },
];

export const adsData: AdsData[] = [
  { tanggal: 'Mei (Total)', leadWebMasuk: 13, closingWeb: 8, closingRateWeb: 61.5, nominalClosingWeb: 1415300, costPerLeadWeb: 89007, costPerAcquisitionWeb: 144637, leadWAMasuk: 69, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 16770, costPerAcquisitionWA: 0 },
  { tanggal: '1 Jun', leadWebMasuk: 0, closingWeb: 0, closingRateWeb: 0, nominalClosingWeb: 0, costPerLeadWeb: 0, costPerAcquisitionWeb: 0, leadWAMasuk: 0, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 0, costPerAcquisitionWA: 0 },
  { tanggal: '5 Jun', leadWebMasuk: 1, closingWeb: 0, closingRateWeb: 0, nominalClosingWeb: 28000, costPerLeadWeb: 319579, costPerAcquisitionWeb: 0, leadWAMasuk: 2, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 159790, costPerAcquisitionWA: 0 },
  { tanggal: '8 Jun', leadWebMasuk: 1, closingWeb: 1, closingRateWeb: 100, nominalClosingWeb: 66000, costPerLeadWeb: 103063, costPerAcquisitionWeb: 103063, leadWAMasuk: 1, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 103063, costPerAcquisitionWA: 0 },
  { tanggal: '9 Jun', leadWebMasuk: 3, closingWeb: 1, closingRateWeb: 33.3, nominalClosingWeb: 78000, costPerLeadWeb: 46133, costPerAcquisitionWeb: 138400, leadWAMasuk: 5, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 27680, costPerAcquisitionWA: 0 },
  { tanggal: '10 Jun', leadWebMasuk: 1, closingWeb: 0, closingRateWeb: 0, nominalClosingWeb: 0, costPerLeadWeb: 95034, costPerAcquisitionWeb: 0, leadWAMasuk: 3, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 31678, costPerAcquisitionWA: 0 },
  { tanggal: '11 Jun', leadWebMasuk: 0, closingWeb: 0, closingRateWeb: 0, nominalClosingWeb: 0, costPerLeadWeb: 0, costPerAcquisitionWeb: 0, leadWAMasuk: 5, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 0, costPerAcquisitionWA: 0 },
  { tanggal: '12 Jun', leadWebMasuk: 0, closingWeb: 0, closingRateWeb: 0, nominalClosingWeb: 0, costPerLeadWeb: 0, costPerAcquisitionWeb: 0, leadWAMasuk: 4, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 0, costPerAcquisitionWA: 0 },
  { tanggal: '15 Jun', leadWebMasuk: 2, closingWeb: 2, closingRateWeb: 100, nominalClosingWeb: 83000, costPerLeadWeb: 0, costPerAcquisitionWeb: 0, leadWAMasuk: 4, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 0, costPerAcquisitionWA: 0 },
  { tanggal: '16 Jun', leadWebMasuk: 0, closingWeb: 0, closingRateWeb: 0, nominalClosingWeb: 0, costPerLeadWeb: 0, costPerAcquisitionWeb: 0, leadWAMasuk: 12, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 0, costPerAcquisitionWA: 0 },
  { tanggal: '17 Jun', leadWebMasuk: 1, closingWeb: 1, closingRateWeb: 100, nominalClosingWeb: 39000, costPerLeadWeb: 0, costPerAcquisitionWeb: 0, leadWAMasuk: 9, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 0, costPerAcquisitionWA: 0 },
  { tanggal: '22 Jun', leadWebMasuk: 1, closingWeb: 0, closingRateWeb: 0, nominalClosingWeb: 930000, costPerLeadWeb: 0, costPerAcquisitionWeb: 0, leadWAMasuk: 0, closingWA: 0, closingRateWA: 0, nominalClosingWA: 0, costPerLeadWA: 0, costPerAcquisitionWA: 0 },
];

export function formatRupiah(num: number): string {
  if (!num || num === 0) return 'Rp 0';
  return 'Rp ' + num.toLocaleString('id-ID');
}

export function getStatusColor(status: string): string {
  const s = status.toLowerCase();
  if (s.includes('selesai') || s.includes('closing')) return 'bg-emerald-100 text-emerald-800';
  if (s.includes('proses') || s.includes('pengiriman')) return 'bg-blue-100 text-blue-800';
  if (s.includes('pending') || s.includes('menunggu')) return 'bg-amber-100 text-amber-800';
  if (s.includes('gagal') || s.includes('batal')) return 'bg-red-100 text-red-800';
  return 'bg-gray-100 text-gray-800';
}

export function getPipelineColor(status: string): string {
  const s = status.toLowerCase();
  if (s.includes('closing')) return 'bg-emerald-100 text-emerald-800';
  if (s.includes('responden')) return 'bg-blue-100 text-blue-800';
  if (s.includes('reseller') || s.includes('dropship')) return 'bg-purple-100 text-purple-800';
  if (s.includes('komplain')) return 'bg-red-100 text-red-800';
  return 'bg-gray-100 text-gray-800';
}
