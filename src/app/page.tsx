'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, Area, AreaChart,
} from 'recharts';
import {
  LayoutDashboard, Users, MessageCircle, Globe, ShoppingCart, AlertTriangle,
  BarChart3, RefreshCw, Sprout, Target, Smartphone, Handshake, Wallet,
  ChevronLeft, ChevronRight, TrendingUp, Package, CheckCircle2, Clock,
  XCircle, ShieldAlert, CalendarDays, Menu, Search, Radio, UserCheck,
} from 'lucide-react';
import StatCard from '@/components/StatCard';
import DataTable from '@/components/DataTable';
import { FormModal, DeleteConfirm } from '@/components/FormModal';
import type { FormField } from '@/components/FormModal';
import { formatRupiah, getStatusColor, getPipelineColor } from '@/lib/data';
import { writeSheet } from '@/lib/sheets';
import type { Customer, DataCustomer, PesananWA, WooOrder, PesananWebsite, Komplain, AdsData, Broadcast, TabKey } from '@/lib/types';

const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || '';
const CHART_COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#6366f1', '#14b8a6', '#f97316'];

const TABS: { key: TabKey; label: string; icon: React.ReactNode }[] = [
  { key: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-[18px] h-[18px]" /> },
  { key: 'customers', label: 'Database Customer', icon: <Users className="w-[18px] h-[18px]" /> },
  { key: 'orders-wa', label: 'Pesanan WhatsApp', icon: <MessageCircle className="w-[18px] h-[18px]" /> },
  { key: 'orders-web', label: 'Pesanan Website', icon: <Globe className="w-[18px] h-[18px]" /> },
  { key: 'woocommerce', label: 'WooCommerce', icon: <ShoppingCart className="w-[18px] h-[18px]" /> },
  { key: 'complaints', label: 'Komplain', icon: <AlertTriangle className="w-[18px] h-[18px]" /> },
  { key: 'ads', label: 'Data Ads', icon: <BarChart3 className="w-[18px] h-[18px]" /> },
  { key: 'broadcast', label: 'Broadcast', icon: <Radio className="w-[18px] h-[18px]" /> },
  { key: 'data-customer', label: 'Data Customer', icon: <UserCheck className="w-[18px] h-[18px]" /> },
];

// ── Form field definitions (used for CRUD modals) ──────────────────────────

const CUSTOMER_FIELDS: FormField[] = [
  { key: 'tanggal', label: 'Tanggal', type: 'date', sheetKey: 'TANGGAL', required: true },
  { key: 'brand', label: 'Brand', type: 'select', sheetKey: 'BRAND', required: true, options: ['BSB', 'BSS', 'BSSM', 'BSJT'] },
  { key: 'nama', label: 'Nama Customer', type: 'text', sheetKey: 'NAMA CUSTOMER', required: true },
  { key: 'noWhatsapp', label: 'No. WhatsApp', type: 'text', sheetKey: 'NO. WHATSAPP', required: true },
  { key: 'statusPipeline', label: 'Status Pipeline', type: 'select', sheetKey: 'STATUS PIPELINE', required: true, options: ['Responden', 'Closing', 'Reseller Dropshipper', 'Komplain', 'Lainnya'] },
  { key: 'followUp1Date', label: 'Follow Up 1', type: 'date', sheetKey: 'Follow Up 1' },
  { key: 'followUp1Note', label: 'Note FU1', type: 'text', sheetKey: 'NOTE FU1' },
  { key: 'followUp1Respon', label: 'Respon FU1', type: 'select', sheetKey: 'RESPON FU1', options: ['Not Send', 'Read Only', 'Replied'] },
];

const PESANAN_WA_FIELDS: FormField[] = [
  { key: 'tanggal', label: 'Tanggal Pemesanan', type: 'date', sheetKey: 'Tanggal Pemesanan', required: true },
  { key: 'produk', label: 'Produk', type: 'textarea', sheetKey: 'Produk yang Dipesan', required: true },
  { key: 'jumlah', label: 'Jumlah', type: 'number', sheetKey: 'Jumlah', required: true },
  { key: 'alamat', label: 'Alamat', type: 'textarea', sheetKey: 'Alamat', required: true },
  { key: 'noTelp', label: 'No. Telp', type: 'text', sheetKey: 'Nomor Telp', required: true },
  { key: 'ekspedisi', label: 'Ekspedisi', type: 'text', sheetKey: 'Ekspedisi' },
  { key: 'resi', label: 'Resi', type: 'text', sheetKey: 'Resi' },
  { key: 'total', label: 'Total Pesanan', type: 'number', sheetKey: 'Total Pesanan' },
  { key: 'status', label: 'Status', type: 'select', sheetKey: 'STATUS', required: true, options: ['Menunggu Pembayaran', 'Pengiriman', 'Pesanan Selesai', 'GAGAL'] },
];

const PESANAN_WEB_FIELDS: FormField[] = [
  { key: 'tanggal', label: 'Tanggal Order', type: 'date', sheetKey: 'Tanggal Order', required: true },
  { key: 'noPesanan', label: 'No. Pesanan', type: 'text', sheetKey: 'No Pesanan', required: true },
  { key: 'namaProduk', label: 'Produk', type: 'text', sheetKey: 'Nama Produk', required: true },
  { key: 'qty', label: 'Qty', type: 'number', sheetKey: 'Qty', required: true },
  { key: 'harga', label: 'Harga Produk', type: 'number', sheetKey: 'Harga Produk', required: true },
  { key: 'namaPembeli', label: 'Nama Pembeli', type: 'text', sheetKey: 'Nama Pembeli', required: true },
  { key: 'kota', label: 'Kota', type: 'text', sheetKey: 'Kota Pembeli', required: true },
  { key: 'statusPesanan', label: 'Status', type: 'select', sheetKey: 'Status Pesanan', required: true, options: ['Sedang Diproses', 'Pengiriman', 'Pesanan Selesai', 'Dibatalkan'] },
  { key: 'ekspedisi', label: 'Ekspedisi', type: 'text', sheetKey: 'Ekspedisi' },
  { key: 'noResi', label: 'No. Resi', type: 'text', sheetKey: 'No Resi' },
];

const WOO_FIELDS: FormField[] = [
  { key: 'tanggal', label: 'Tanggal Order', type: 'date', sheetKey: 'Tanggal Order', required: true },
  { key: 'noPesanan', label: 'No. Pesanan', type: 'number', sheetKey: 'No Pesanan', required: true },
  { key: 'namaProduk', label: 'Produk', type: 'text', sheetKey: 'Nama Produk', required: true },
  { key: 'sku', label: 'SKU', type: 'text', sheetKey: 'SKU' },
  { key: 'qty', label: 'Qty', type: 'number', sheetKey: 'Qty', required: true },
  { key: 'harga', label: 'Harga', type: 'number', sheetKey: 'Harga Produk', required: true },
  { key: 'namaPembeli', label: 'Nama Pembeli', type: 'text', sheetKey: 'Nama Pembeli', required: true },
  { key: 'noHP', label: 'No. HP', type: 'text', sheetKey: 'No HP' },
  { key: 'alamat', label: 'Alamat', type: 'text', sheetKey: 'Alamat' },
  { key: 'kota', label: 'Kota/Kecamatan', type: 'text', sheetKey: 'Kota/Kecamatan' },
  { key: 'statusPembayaran', label: 'Status Pembayaran', type: 'select', sheetKey: 'Status Pembayaran', options: ['Pending', 'Paid', 'Failed'] },
  { key: 'statusPesanan', label: 'Status Pesanan', type: 'select', sheetKey: 'Status Pesanan', options: ['pending', 'processing', 'completed', 'cancelled'] },
  { key: 'resi', label: 'Resi', type: 'text', sheetKey: 'Resi' },
  { key: 'noteAdmin', label: 'Note Admin', type: 'textarea', sheetKey: 'Note Admin' },
];

const KOMPLAIN_FIELDS: FormField[] = [
  { key: 'bulan', label: 'Bulan', type: 'text', sheetKey: 'Bulan', required: true },
  { key: 'tanggalPesan', label: 'Tanggal Pesan', type: 'date', sheetKey: 'Tanggal Pesan', required: true },
  { key: 'tanggalKomplain', label: 'Tanggal Komplain', type: 'date', sheetKey: 'Tanggal Komplain', required: true },
  { key: 'noResi', label: 'No. Resi/Pesanan', type: 'text', sheetKey: 'No Resi / Pesanan' },
  { key: 'problem', label: 'Problem', type: 'textarea', sheetKey: 'Problem', required: true },
  { key: 'solving', label: 'Solving', type: 'text', sheetKey: 'Solving', required: true },
  { key: 'inisialPacking', label: 'Inisial Packing', type: 'text', sheetKey: 'Inisial Packing' },
  { key: 'totalKomplain', label: 'Total Komplain', type: 'number', sheetKey: 'Total Komplain' },
  { key: 'lastAction', label: 'Last Action', type: 'select', sheetKey: 'Last Action', required: true, options: ['Selesai', 'Proses', 'Pending'] },
];

const BROADCAST_FIELDS: FormField[] = [
  { key: 'tanggal', label: 'Tanggal', type: 'date', sheetKey: 'Tgl', required: true },
  { key: 'jam', label: 'Jam', type: 'text', sheetKey: 'Jam', required: true, placeholder: '09.00' },
  { key: 'jumlahCustomer', label: 'Jumlah Customer', type: 'number', sheetKey: 'Jumlah Customer', required: true },
  { key: 'segmentasi', label: 'Segmentasi', type: 'text', sheetKey: 'Segmentasi', required: true },
  { key: 'isi', label: 'Isi Broadcast', type: 'textarea', sheetKey: 'Isi', required: true },
];

const DATA_CUSTOMER_FIELDS: FormField[] = [
  { key: 'tanggal', label: 'Tanggal', type: 'date', sheetKey: 'Date', required: true },
  { key: 'nama', label: 'Nama', type: 'text', sheetKey: 'Name', required: true },
  { key: 'noWhatsapp', label: 'No. WhatsApp', type: 'text', sheetKey: 'Number', required: true },
  { key: 'needs', label: 'Kebutuhan', type: 'text', sheetKey: 'Needs', required: true },
];

// ── Data mappers (API → typed interfaces) ──────────────────────────────────

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapCustomers(raw: any[]): Customer[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1), tanggal: r['TANGGAL'] || '', brand: r['BRAND'] || '',
    nama: r['NAMA CUSTOMER'] || '', noWhatsapp: String(r['NO. WHATSAPP'] || ''),
    statusPipeline: r['STATUS PIPELINE'] || 'Lainnya',
    followUp1Date: r['Follow Up 1'] || '', followUp1Note: r['NOTE FU1'] || '', followUp1Respon: r['RESPON FU1'] || '',
    followUp2Date: r['Follow Up 2'] || '', followUp2Note: r['NOTE FU2'] || '', followUp2Respon: r['RESPON FU2'] || '',
  }));
}

function mapPesananWA(raw: any[]): PesananWA[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1), tanggal: r['Tanggal Pemesanan'] || '',
    produk: r['Produk yang Dipesan'] || '', jumlah: Number(r['Jumlah']) || 0,
    alamat: r['Alamat'] || '', noTelp: String(r['Nomor Telp'] || ''),
    ekspedisi: r['Ekspedisi'] || '', resi: r['Resi'] || '',
    total: r['Total Pesanan'] ? formatRupiah(Number(r['Total Pesanan'])) : '',
    status: r['STATUS'] || '',
  }));
}

function mapWooOrders(raw: any[]): WooOrder[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1), tanggal: r['Tanggal Order'] || '',
    noPesanan: Number(r['No Pesanan']) || 0, namaProduk: r['Nama Produk'] || '',
    sku: r['SKU'] || '', qty: Number(r['Qty']) || 0, harga: Number(r['Harga Produk']) || 0,
    namaPembeli: r['Nama Pembeli'] || '', noHP: String(r['No HP'] || ''),
    alamat: r['Alamat'] || '', kota: r['Kota/Kecamatan'] || '',
    metodePembayaran: r['Metode Pembayaran'] || '', statusPembayaran: r['Status Pembayaran'] || '',
    statusPesanan: r['Status Pesanan'] || '', resi: r['Resi'] || '', noteAdmin: r['Note Admin'] || '',
  }));
}

function mapPesananWebsite(raw: any[]): PesananWebsite[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1), tanggal: r['Tanggal Order'] || '',
    noPesanan: String(r['No Pesanan'] || ''), namaProduk: r['Nama Produk'] || '',
    qty: Number(r['Qty']) || 0, harga: Number(r['Harga Produk']) || 0,
    namaPembeli: r['Nama Pembeli'] || '', kota: r['Kota Pembeli'] || '',
    statusPesanan: r['Status Pesanan'] || '', ekspedisi: r['Ekspedisi'] || '', noResi: r['No Resi'] || '',
  }));
}

function mapKomplain(raw: any[]): Komplain[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1), bulan: r['Bulan'] || '',
    tanggalPesan: r['Tanggal Pesan'] || '', tanggalKomplain: r['Tanggal Komplain'] || '',
    noResi: String(r['No Resi / Pesanan'] || ''), problem: r['Problem'] || '',
    solving: r['Solving'] || '', inisialPacking: r['Inisial Packing'] || '',
    totalKomplain: Number(r['Total Komplain']) || 0, lastAction: r['Last Action'] || '',
  }));
}

function mapAds(raw: any[]): AdsData[] {
  return raw.map(r => {
    const t = r['Tanggal'];
    const crw = Number(r['Closing Rate Web']) || 0;
    const crwa = Number(r['Closing Rate WA']) || 0;
    return {
      tanggal: typeof t === 'string' ? t : `${t} Jun`,
      leadWebMasuk: Number(r['Jumlah Lead Web Masuk']) || 0,
      closingWeb: Number(r['Jumlah Closing Web']) || 0,
      closingRateWeb: crw > 1 ? crw : crw * 100,
      nominalClosingWeb: Number(r['Nominal Closing Web']) || 0,
      costPerLeadWeb: Number(r['Cost Per Lead Web']) || 0,
      costPerAcquisitionWeb: Number(r['Cost Per Acquisition Web']) || 0,
      leadWAMasuk: Number(r['Jumlah Lead WA Masuk']) || 0,
      closingWA: Number(r['Jumlah Closing WA']) || 0,
      closingRateWA: crwa > 1 ? crwa : crwa * 100,
      nominalClosingWA: Number(r['Nominal Closing WA']) || 0,
      costPerLeadWA: Number(r['Cost Per Lead WA']) || 0,
      costPerAcquisitionWA: Number(r['Cost Per Acquisition WA']) || 0,
    };
  });
}

function mapBroadcast(raw: any[]): Broadcast[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1), tanggal: r['Tgl'] || '', jam: String(r['Jam'] || ''),
    jumlahCustomer: Number(r['Jumlah Customer']) || 0, segmentasi: r['Segmentasi'] || '',
    isi: r['Isi'] || '', nama: r['Name'] || '', noWhatsapp: String(r['Number'] || ''),
    needs: r['Needs'] || '', status: r['Status'] || '', waktuKirim: r['Waktu Kirim'] || '',
  }));
}

function mapDataCustomer(raw: any[]): DataCustomer[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1), brand: r['brand'] || '', tanggal: r['tanggal'] || '',
    nama: r['nama'] || '', noWhatsapp: String(r['noWhatsapp'] || ''), needs: r['needs'] || '',
  }));
}
/* eslint-enable @typescript-eslint/no-explicit-any */

// ── Toast ──────────────────────────────────────────────────────────────────

function Toast({ message, type, onClose }: { message: string; type: 'success' | 'error'; onClose: () => void }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div className={`fixed top-6 right-6 z-[60] flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-[13px] font-medium animate-in slide-in-from-top ${
      type === 'success' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
    }`}>
      {type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
      {message}
    </div>
  );
}

// ── Main Dashboard ─────────────────────────────────────────────────────────

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [pesananWA, setPesananWA] = useState<PesananWA[]>([]);
  const [wooOrders, setWooOrders] = useState<WooOrder[]>([]);
  const [pesananWebsite, setPesananWebsite] = useState<PesananWebsite[]>([]);
  const [komplains, setKomplains] = useState<Komplain[]>([]);
  const [adsData, setAdsData] = useState<AdsData[]>([]);
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([]);
  const [dataCustomers, setDataCustomers] = useState<DataCustomer[]>([]);

  const fetchData = useCallback(async () => {
    if (!APPS_SCRIPT_URL) { setLoading(false); return; }
    try {
      const res = await fetch(`${APPS_SCRIPT_URL}?sheet=all`);
      const json = await res.json();
      if (json.status !== 'ok') throw new Error(json.message);
      const d = json.data;
      setCustomers(mapCustomers(d.customers || []));
      setPesananWA(mapPesananWA(d.pesananWA || []));
      setWooOrders(mapWooOrders(d.woocommerce || []));
      setPesananWebsite(mapPesananWebsite(d.pesananWebsite || []));
      setKomplains(mapKomplain(d.komplain || []));
      setAdsData(mapAds(d.ads || []));
      setBroadcasts(mapBroadcast(d.broadcast || []));
      setDataCustomers(mapDataCustomer(d.dataCustomer || []));
      setLastUpdate(d.lastUpdate || new Date().toISOString());
    } catch (e) {
      console.error('Fetch failed:', e);
      setToast({ message: 'Gagal memuat data dari server', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleCrud = useCallback(async (sheet: string, action: 'append' | 'update' | 'delete', data: Record<string, unknown>, row?: number) => {
    try {
      await writeSheet(sheet, action, data, row);
      await fetchData();
      const labels: Record<string, string> = { append: 'ditambahkan', update: 'diperbarui', delete: 'dihapus' };
      setToast({ message: `Data berhasil ${labels[action]}`, type: 'success' });
    } catch {
      setToast({ message: 'Gagal menyimpan perubahan', type: 'error' });
    }
  }, [fetchData]);

  const stats = useMemo(() => {
    const closing = customers.filter(c => c.statusPipeline.toLowerCase().includes('closing')).length;
    const responden = customers.filter(c => c.statusPipeline.toLowerCase().includes('responden')).length;
    const reseller = customers.filter(c => c.statusPipeline.toLowerCase().includes('reseller')).length;
    const selesaiWA = pesananWA.filter(o => o.status.toLowerCase().includes('selesai')).length;
    const gagalWA = pesananWA.filter(o => o.status.toLowerCase().includes('gagal')).length;
    const totalRevenue = adsData.reduce((s, d) => s + d.nominalClosingWeb, 0);
    const totalClosingAds = adsData.reduce((s, d) => s + d.closingWeb, 0);
    return { closing, responden, reseller, selesaiWA, gagalWA, totalRevenue, totalClosingAds,
      totalLeadWeb: adsData.reduce((s, d) => s + d.leadWebMasuk, 0),
      totalLeadWA: adsData.reduce((s, d) => s + d.leadWAMasuk, 0),
    };
  }, [customers, pesananWA, adsData]);

  const lastSyncText = lastUpdate
    ? new Date(lastUpdate).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' })
    : '-';

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f7f8fa]">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-[3px] border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <div>
            <p className="text-[15px] font-medium text-gray-700">Memuat Dashboard</p>
            <p className="text-[13px] text-gray-400 mt-1">Mengambil data dari Google Sheets...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#f7f8fa]">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* ── Sidebar ── */}
      <aside className={`${sidebarOpen ? 'w-[260px]' : 'w-[72px]'} bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 flex flex-col transition-all duration-300 shrink-0 relative`}>
        <div className={`p-5 flex items-center ${sidebarOpen ? 'gap-3' : 'justify-center'}`}>
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
            <Sprout className="w-5 h-5 text-emerald-400" />
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <h1 className="font-bold text-white text-[15px] leading-tight truncate">Benih Seribuan</h1>
              <p className="text-[11px] text-slate-400 mt-0.5">CRM Dashboard</p>
            </div>
          )}
        </div>

        <div className="px-3 mb-2">
          <div className="h-px bg-slate-700/50" />
        </div>

        <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
          {TABS.map(tab => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-200 ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <span className={`shrink-0 ${active ? 'text-emerald-400' : ''}`}>{tab.icon}</span>
                {sidebarOpen && <span className="truncate">{tab.label}</span>}
              </button>
            );
          })}
        </nav>

        {sidebarOpen && (
          <div className="p-4">
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3.5">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                <span className="text-[12px] font-semibold text-emerald-400">Ringkasan</span>
              </div>
              <div className="space-y-1 text-[12px] text-slate-300">
                <p>{customers.length} customer &middot; {stats.closing} closing</p>
                <p>{pesananWA.length} pesanan WA &middot; {stats.selesaiWA} selesai</p>
                <p>Revenue {formatRupiah(stats.totalRevenue)}</p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 w-6 h-6 bg-slate-700 border-2 border-slate-600 rounded-full flex items-center justify-center hover:bg-slate-600 transition-colors z-10"
        >
          {sidebarOpen ? <ChevronLeft className="w-3 h-3 text-slate-300" /> : <ChevronRight className="w-3 h-3 text-slate-300" />}
        </button>
      </aside>

      {/* ── Main ── */}
      <main className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100">
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h2 className="text-[18px] font-bold text-gray-900 tracking-tight">{TABS.find(t => t.key === activeTab)?.label}</h2>
              <p className="text-[12px] text-gray-400 mt-0.5">Data real-time dari Google Sheets</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => { setLoading(true); fetchData(); }} className="flex items-center gap-2 px-3 py-2 text-[13px] text-gray-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors">
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[12px] text-gray-400">{lastSyncText}</span>
            </div>
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'overview' && (
            <OverviewTab customers={customers} pesananWA={pesananWA} pesananWebsite={pesananWebsite} wooOrders={wooOrders} komplains={komplains} adsData={adsData} stats={stats} />
          )}
          {activeTab === 'customers' && <CustomersTab data={customers} onCrud={handleCrud} />}
          {activeTab === 'orders-wa' && <OrdersWATab data={pesananWA} onCrud={handleCrud} />}
          {activeTab === 'orders-web' && <OrdersWebTab data={pesananWebsite} onCrud={handleCrud} />}
          {activeTab === 'woocommerce' && <WooCommerceTab data={wooOrders} onCrud={handleCrud} />}
          {activeTab === 'complaints' && <ComplaintsTab data={komplains} onCrud={handleCrud} />}
          {activeTab === 'ads' && <AdsTab data={adsData} />}
          {activeTab === 'broadcast' && <BroadcastTab data={broadcasts} onCrud={handleCrud} />}
          {activeTab === 'data-customer' && <DataCustomerTab data={dataCustomers} />}
        </div>
      </main>
    </div>
  );
}

// ── Overview Tab ────────────────────────────────────────────────────────────

function OverviewTab({ customers, pesananWA, pesananWebsite, wooOrders, komplains, adsData, stats }: {
  customers: Customer[]; pesananWA: PesananWA[]; pesananWebsite: PesananWebsite[];
  wooOrders: WooOrder[]; komplains: Komplain[]; adsData: AdsData[];
  stats: Record<string, number>;
}) {
  const pipelineData = useMemo(() => {
    const map: Record<string, number> = {};
    customers.forEach(c => { map[c.statusPipeline || 'Lainnya'] = (map[c.statusPipeline || 'Lainnya'] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [customers]);

  const leadsOverTime = useMemo(() =>
    adsData.filter(d => !d.tanggal.includes('Total')).map(d => ({
      name: d.tanggal, 'Lead Web': d.leadWebMasuk, 'Lead WA': d.leadWAMasuk, 'Closing': d.closingWeb,
    })), [adsData]);

  const orderStatusWA = useMemo(() => {
    const map: Record<string, number> = {};
    pesananWA.forEach(o => { map[o.status] = (map[o.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [pesananWA]);

  const brandData = useMemo(() => {
    const map: Record<string, number> = {};
    customers.forEach(c => { if (c.brand) map[c.brand] = (map[c.brand] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [customers]);

  const responData = useMemo(() => {
    const map: Record<string, number> = {};
    customers.forEach(c => { if (c.followUp1Respon) map[c.followUp1Respon] = (map[c.followUp1Respon] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [customers]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Customer" value={customers.length} icon={<Users className="w-5 h-5" />} color="#10b981" subtitle={`${stats.closing} closing, ${stats.responden} responden`} />
        <StatCard title="Pesanan WA" value={pesananWA.length} icon={<MessageCircle className="w-5 h-5" />} color="#3b82f6" subtitle={`${stats.selesaiWA} selesai, ${stats.gagalWA} gagal`} />
        <StatCard title="Pesanan Web + Woo" value={pesananWebsite.length + wooOrders.length} icon={<Package className="w-5 h-5" />} color="#8b5cf6" subtitle={`${pesananWebsite.length} web, ${wooOrders.length} woo`} />
        <StatCard title="Revenue Ads" value={formatRupiah(stats.totalRevenue)} icon={<Wallet className="w-5 h-5" />} color="#f59e0b" subtitle={`${stats.totalClosingAds} closing`} />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Lead Web" value={stats.totalLeadWeb} icon={<Target className="w-5 h-5" />} color="#6366f1" />
        <StatCard title="Lead WA" value={stats.totalLeadWA} icon={<Smartphone className="w-5 h-5" />} color="#14b8a6" />
        <StatCard title="Reseller / Dropship" value={stats.reseller} icon={<Handshake className="w-5 h-5" />} color="#8b5cf6" />
        <StatCard title="Komplain" value={komplains.length} icon={<ShieldAlert className="w-5 h-5" />} color="#ef4444" subtitle="bulan ini" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Leads & Closing Harian">
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={leadsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="Lead WA" stroke="#10b981" fill="#10b981" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="Lead Web" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
              <Area type="monotone" dataKey="Closing" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.15} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Pipeline Customer">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pipelineData} cx="50%" cy="50%" innerRadius={65} outerRadius={105} paddingAngle={4} dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={{ stroke: '#cbd5e1' }}>
                {pipelineData.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ChartCard title="Status Pesanan WA">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={orderStatusWA} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                label={({ name, value }) => `${name}: ${value}`} labelLine={{ stroke: '#cbd5e1' }}>
                {orderStatusWA.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Distribusi Brand">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={brandData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Respon Follow Up">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={responData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Bar dataKey="value" fill="#3b82f6" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100/80 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <h3 className="text-[15px] font-semibold text-gray-800">Pesanan Terbaru</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead><tr className="bg-gray-50/80">
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Tanggal</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Produk</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Qty</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Total</th>
              <th className="px-4 py-3 text-left text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            </tr></thead>
            <tbody className="divide-y divide-gray-50">
              {pesananWA.slice(0, 5).map(o => (
                <tr key={o.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="px-4 py-3 flex items-center gap-2"><CalendarDays className="w-3.5 h-3.5 text-gray-400" />{o.tanggal}</td>
                  <td className="px-4 py-3 max-w-[280px] truncate">{o.produk}</td>
                  <td className="px-4 py-3 text-center">{o.jumlah}</td>
                  <td className="px-4 py-3 font-medium">{o.total || '-'}</td>
                  <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ── CRUD Tab Components ────────────────────────────────────────────────────

type CrudHandler = (sheet: string, action: 'append' | 'update' | 'delete', data: Record<string, unknown>, row?: number) => Promise<void>;

function useCrudState<T extends { id: string }>(sheetName: string, fields: FormField[], onCrud: CrudHandler) {
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<T | null>(null);
  const [deleteItem, setDeleteItem] = useState<T | null>(null);

  const openAdd = () => { setEditItem(null); setShowForm(true); };
  const openEdit = (item: T) => { setEditItem(item); setShowForm(true); };
  const openDelete = (item: T) => { setDeleteItem(item); };

  const handleSave = async (data: Record<string, unknown>) => {
    if (editItem) {
      await onCrud(sheetName, 'update', data, Number(editItem.id));
    } else {
      await onCrud(sheetName, 'append', data);
    }
    setShowForm(false);
    setEditItem(null);
  };

  const handleDelete = async () => {
    if (deleteItem) {
      await onCrud(sheetName, 'delete', {}, Number(deleteItem.id));
      setDeleteItem(null);
    }
  };

  return { showForm, editItem, deleteItem, openAdd, openEdit, openDelete, handleSave, handleDelete, setShowForm, setDeleteItem, fields };
}

function CustomersTab({ data, onCrud }: { data: Customer[]; onCrud: CrudHandler }) {
  const crud = useCrudState<Customer>('Database Customer', CUSTOMER_FIELDS, onCrud);

  return (
    <>
      <DataTable title="Database Customer" data={data} searchKey="nama"
        onAdd={crud.openAdd} onEdit={crud.openEdit} onDelete={crud.openDelete}
        columns={[
          { key: 'tanggal', label: 'Tanggal' },
          { key: 'brand', label: 'Brand', render: (item) => <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[12px] font-semibold">{item.brand}</span> },
          { key: 'nama', label: 'Nama', className: 'font-medium' },
          { key: 'noWhatsapp', label: 'No. WhatsApp', render: (item) => <span className="font-mono text-[12px] text-gray-600">{item.noWhatsapp}</span> },
          { key: 'statusPipeline', label: 'Status', render: (item) => <span className={`px-2.5 py-1 rounded-lg text-[12px] font-medium ${getPipelineColor(item.statusPipeline)}`}>{item.statusPipeline}</span> },
          { key: 'followUp1Date', label: 'Follow Up', render: (item) => item.followUp1Date ? <span className="text-[12px]">{item.followUp1Date}<br/><span className="text-gray-400">{item.followUp1Note}</span></span> : <span className="text-gray-300">—</span> },
          { key: 'followUp1Respon', label: 'Respon', render: (item) => item.followUp1Respon ? <ResponBadge respon={item.followUp1Respon} /> : <span className="text-gray-300">—</span> },
        ]}
      />
      {crud.showForm && <FormModal title={crud.editItem ? 'Edit Customer' : 'Tambah Customer'} fields={CUSTOMER_FIELDS} initialData={crud.editItem} onSave={crud.handleSave} onClose={() => crud.setShowForm(false)} />}
      {crud.deleteItem && <DeleteConfirm itemName={crud.deleteItem.nama} onConfirm={crud.handleDelete} onClose={() => crud.setDeleteItem(null)} />}
    </>
  );
}

function OrdersWATab({ data, onCrud }: { data: PesananWA[]; onCrud: CrudHandler }) {
  const crud = useCrudState<PesananWA>('Data Pesanan Whatsapp', PESANAN_WA_FIELDS, onCrud);
  return (
    <>
      <DataTable title="Pesanan WhatsApp" data={data} searchKey="produk"
        onAdd={crud.openAdd} onEdit={crud.openEdit} onDelete={crud.openDelete}
        columns={[
          { key: 'tanggal', label: 'Tanggal' },
          { key: 'produk', label: 'Produk', render: (item) => <span title={item.produk} className="max-w-[240px] truncate block">{item.produk}</span> },
          { key: 'jumlah', label: 'Qty', className: 'text-center' },
          { key: 'alamat', label: 'Alamat', render: (item) => <span title={item.alamat} className="max-w-[180px] truncate block text-[12px] text-gray-500">{item.alamat}</span> },
          { key: 'ekspedisi', label: 'Ekspedisi' },
          { key: 'total', label: 'Total', className: 'font-medium' },
          { key: 'status', label: 'Status', render: (item) => <StatusBadge status={item.status} /> },
        ]}
      />
      {crud.showForm && <FormModal title={crud.editItem ? 'Edit Pesanan WA' : 'Tambah Pesanan WA'} fields={PESANAN_WA_FIELDS} initialData={crud.editItem} onSave={crud.handleSave} onClose={() => crud.setShowForm(false)} />}
      {crud.deleteItem && <DeleteConfirm itemName={crud.deleteItem.produk} onConfirm={crud.handleDelete} onClose={() => crud.setDeleteItem(null)} />}
    </>
  );
}

function OrdersWebTab({ data, onCrud }: { data: PesananWebsite[]; onCrud: CrudHandler }) {
  const crud = useCrudState<PesananWebsite>('Data Pesanan Website', PESANAN_WEB_FIELDS, onCrud);
  return (
    <>
      <DataTable title="Pesanan Website" data={data} searchKey="namaPembeli"
        onAdd={crud.openAdd} onEdit={crud.openEdit} onDelete={crud.openDelete}
        columns={[
          { key: 'tanggal', label: 'Tanggal' },
          { key: 'noPesanan', label: 'No. Pesanan' },
          { key: 'namaProduk', label: 'Produk', render: (item) => <span title={item.namaProduk} className="max-w-[240px] truncate block">{item.namaProduk}</span> },
          { key: 'qty', label: 'Qty' },
          { key: 'harga', label: 'Harga', render: (item) => formatRupiah(item.harga) },
          { key: 'namaPembeli', label: 'Pembeli', className: 'font-medium' },
          { key: 'kota', label: 'Kota' },
          { key: 'statusPesanan', label: 'Status', render: (item) => <StatusBadge status={item.statusPesanan} /> },
        ]}
      />
      {crud.showForm && <FormModal title={crud.editItem ? 'Edit Pesanan Website' : 'Tambah Pesanan Website'} fields={PESANAN_WEB_FIELDS} initialData={crud.editItem} onSave={crud.handleSave} onClose={() => crud.setShowForm(false)} />}
      {crud.deleteItem && <DeleteConfirm itemName={crud.deleteItem.namaProduk} onConfirm={crud.handleDelete} onClose={() => crud.setDeleteItem(null)} />}
    </>
  );
}

function WooCommerceTab({ data, onCrud }: { data: WooOrder[]; onCrud: CrudHandler }) {
  const crud = useCrudState<WooOrder>('Woocommerce Status Pesanan', WOO_FIELDS, onCrud);
  return (
    <>
      <DataTable title="WooCommerce Orders" data={data} searchKey="namaPembeli"
        onAdd={crud.openAdd} onEdit={crud.openEdit} onDelete={crud.openDelete}
        columns={[
          { key: 'tanggal', label: 'Tanggal' },
          { key: 'noPesanan', label: 'No. Order' },
          { key: 'namaProduk', label: 'Produk', render: (item) => <span title={item.namaProduk} className="max-w-[200px] truncate block">{item.namaProduk}</span> },
          { key: 'sku', label: 'SKU', render: (item) => <span className="font-mono text-[12px] text-gray-500">{item.sku}</span> },
          { key: 'qty', label: 'Qty' },
          { key: 'harga', label: 'Harga', render: (item) => formatRupiah(item.harga) },
          { key: 'namaPembeli', label: 'Pembeli', className: 'font-medium' },
          { key: 'statusPembayaran', label: 'Bayar', render: (item) => <StatusBadge status={item.statusPembayaran} /> },
          { key: 'statusPesanan', label: 'Status', render: (item) => <StatusBadge status={item.statusPesanan} /> },
        ]}
      />
      {crud.showForm && <FormModal title={crud.editItem ? 'Edit Order' : 'Tambah Order'} fields={WOO_FIELDS} initialData={crud.editItem} onSave={crud.handleSave} onClose={() => crud.setShowForm(false)} />}
      {crud.deleteItem && <DeleteConfirm itemName={crud.deleteItem.namaProduk} onConfirm={crud.handleDelete} onClose={() => crud.setDeleteItem(null)} />}
    </>
  );
}

function ComplaintsTab({ data, onCrud }: { data: Komplain[]; onCrud: CrudHandler }) {
  const crud = useCrudState<Komplain>('Data Komplain', KOMPLAIN_FIELDS, onCrud);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <StatCard title="Total Komplain" value={data.length} icon={<AlertTriangle className="w-5 h-5" />} color="#ef4444" />
        <StatCard title="Selesai" value={data.filter(k => k.lastAction === 'Selesai').length} icon={<CheckCircle2 className="w-5 h-5" />} color="#10b981" />
        <StatCard title="Pending" value={data.filter(k => k.lastAction !== 'Selesai').length} icon={<Clock className="w-5 h-5" />} color="#f59e0b" />
      </div>
      <DataTable title="Data Komplain" data={data} searchKey="problem"
        onAdd={crud.openAdd} onEdit={crud.openEdit} onDelete={crud.openDelete}
        columns={[
          { key: 'bulan', label: 'Bulan' },
          { key: 'tanggalPesan', label: 'Tgl Pesan' },
          { key: 'tanggalKomplain', label: 'Tgl Komplain' },
          { key: 'noResi', label: 'Resi/Pesanan' },
          { key: 'problem', label: 'Problem', className: 'max-w-[280px]' },
          { key: 'solving', label: 'Solving', render: (item) => <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-[12px] font-medium">{item.solving}</span> },
          { key: 'lastAction', label: 'Status', render: (item) => <span className={`px-2.5 py-1 rounded-lg text-[12px] font-medium ${item.lastAction === 'Selesai' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{item.lastAction}</span> },
        ]}
      />
      {crud.showForm && <FormModal title={crud.editItem ? 'Edit Komplain' : 'Tambah Komplain'} fields={KOMPLAIN_FIELDS} initialData={crud.editItem} onSave={crud.handleSave} onClose={() => crud.setShowForm(false)} />}
      {crud.deleteItem && <DeleteConfirm itemName={crud.deleteItem.problem} onConfirm={crud.handleDelete} onClose={() => crud.setDeleteItem(null)} />}
    </div>
  );
}

function AdsTab({ data }: { data: AdsData[] }) {
  const daily = data.filter(d => !d.tanggal.includes('Total'));
  const totals = data[0];
  if (!totals) return <p className="text-gray-400 text-sm">Belum ada data ads.</p>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Lead Web" value={totals.leadWebMasuk} icon={<Target className="w-5 h-5" />} color="#3b82f6" />
        <StatCard title="Closing Web" value={totals.closingWeb} icon={<CheckCircle2 className="w-5 h-5" />} color="#10b981" subtitle={`Rate: ${totals.closingRateWeb.toFixed(1)}%`} />
        <StatCard title="Revenue Web" value={formatRupiah(totals.nominalClosingWeb)} icon={<Wallet className="w-5 h-5" />} color="#f59e0b" />
        <StatCard title="Lead WA" value={totals.leadWAMasuk} icon={<Smartphone className="w-5 h-5" />} color="#8b5cf6" subtitle={totals.costPerLeadWA ? `CPL: ${formatRupiah(totals.costPerLeadWA)}` : ''} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Lead Masuk Harian">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="tanggal" tick={{ fontSize: 10 }} stroke="#94a3b8" />
              <YAxis tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="leadWebMasuk" name="Lead Web" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="leadWAMasuk" name="Lead WA" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Closing & Revenue">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="tanggal" tick={{ fontSize: 10 }} stroke="#94a3b8" />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #e2e8f0', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line yAxisId="left" type="monotone" dataKey="closingWeb" name="Closing" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              <Line yAxisId="right" type="monotone" dataKey="nominalClosingWeb" name="Revenue" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <DataTable title="Detail Ads Harian" data={data}
        columns={[
          { key: 'tanggal', label: 'Tanggal', className: 'font-medium whitespace-nowrap' },
          { key: 'leadWebMasuk', label: 'Lead Web' },
          { key: 'closingWeb', label: 'Closing' },
          { key: 'closingRateWeb', label: 'CR Web', render: (item) => <span>{((item as unknown as AdsData).closingRateWeb || 0).toFixed(1)}%</span> },
          { key: 'nominalClosingWeb', label: 'Revenue', render: (item) => formatRupiah((item as unknown as AdsData).nominalClosingWeb) },
          { key: 'costPerLeadWeb', label: 'CPL Web', render: (item) => formatRupiah((item as unknown as AdsData).costPerLeadWeb) },
          { key: 'leadWAMasuk', label: 'Lead WA' },
          { key: 'closingWA', label: 'Closing WA' },
          { key: 'costPerLeadWA', label: 'CPL WA', render: (item) => formatRupiah((item as unknown as AdsData).costPerLeadWA) },
        ]}
      />
    </div>
  );
}

function BroadcastTab({ data, onCrud }: { data: Broadcast[]; onCrud: CrudHandler }) {
  const crud = useCrudState<Broadcast>('Broadcast', BROADCAST_FIELDS, onCrud);

  const summaryByDate = useMemo(() => {
    const map: Record<string, { total: number; segmentasi: string }> = {};
    data.forEach(b => {
      if (!map[b.tanggal]) map[b.tanggal] = { total: 0, segmentasi: b.segmentasi };
      map[b.tanggal].total += b.jumlahCustomer;
    });
    return Object.entries(map).map(([tanggal, v]) => ({ tanggal, ...v }));
  }, [data]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <StatCard title="Total Broadcast" value={summaryByDate.length} icon={<Radio className="w-5 h-5" />} color="#6366f1" subtitle={`${data.length} entri detail`} />
        <StatCard title="Total Customer Dijangkau" value={data.reduce((s, b) => s + b.jumlahCustomer, 0)} icon={<Users className="w-5 h-5" />} color="#10b981" />
        <StatCard title="Segmentasi Terbanyak" value={(() => { const m: Record<string, number> = {}; data.forEach(b => { m[b.segmentasi] = (m[b.segmentasi] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1])[0]?.[0] || '-'; })()} icon={<Target className="w-5 h-5" />} color="#f59e0b" />
      </div>
      <DataTable title="Data Broadcast" data={data} searchKey="isi"
        onAdd={crud.openAdd} onEdit={crud.openEdit} onDelete={crud.openDelete}
        columns={[
          { key: 'tanggal', label: 'Tanggal' },
          { key: 'jam', label: 'Jam' },
          { key: 'jumlahCustomer', label: 'Jumlah', className: 'text-center' },
          { key: 'segmentasi', label: 'Segmentasi', render: (item) => <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-[12px] font-medium">{item.segmentasi}</span> },
          { key: 'isi', label: 'Isi', render: (item) => <span title={item.isi} className="max-w-[200px] truncate block text-[12px]">{item.isi}</span> },
          { key: 'nama', label: 'Customer', render: (item) => item.nama || <span className="text-gray-300">—</span> },
          { key: 'status', label: 'Status', render: (item) => item.status ? <StatusBadge status={item.status} /> : <span className="text-gray-300">—</span> },
        ]}
      />
      {crud.showForm && <FormModal title={crud.editItem ? 'Edit Broadcast' : 'Tambah Broadcast'} fields={BROADCAST_FIELDS} initialData={crud.editItem as unknown as Record<string, unknown>} onSave={crud.handleSave} onClose={() => crud.setShowForm(false)} />}
      {crud.deleteItem && <DeleteConfirm itemName={`Broadcast ${crud.deleteItem.tanggal}`} onConfirm={crud.handleDelete} onClose={() => crud.setDeleteItem(null)} />}
    </div>
  );
}

function DataCustomerTab({ data }: { data: DataCustomer[] }) {
  const [brandFilter, setBrandFilter] = useState<string>('all');

  const filtered = brandFilter === 'all' ? data : data.filter(d => d.brand === brandFilter);

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = {};
    data.forEach(d => { map[d.brand] = (map[d.brand] || 0) + 1; });
    return map;
  }, [data]);

  const brands = Object.keys(brandCounts);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {brands.map(brand => (
          <StatCard key={brand} title={brand} value={brandCounts[brand]} icon={<UserCheck className="w-5 h-5" />}
            color={brand === 'BSB' ? '#10b981' : brand === 'BSS' ? '#3b82f6' : brand === 'BSSM' ? '#8b5cf6' : '#f59e0b'} />
        ))}
        {brands.length === 0 && <StatCard title="Total" value={0} icon={<UserCheck className="w-5 h-5" />} color="#94a3b8" />}
      </div>

      <div className="flex gap-2 flex-wrap">
        <button onClick={() => setBrandFilter('all')} className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${brandFilter === 'all' ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
          Semua ({data.length})
        </button>
        {brands.map(brand => (
          <button key={brand} onClick={() => setBrandFilter(brand)} className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${brandFilter === brand ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            {brand} ({brandCounts[brand]})
          </button>
        ))}
      </div>

      <DataTable title={`Data Customer ${brandFilter === 'all' ? '(Semua Brand)' : brandFilter}`} data={filtered} searchKey="nama"
        columns={[
          { key: 'brand', label: 'Brand', render: (item) => <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[12px] font-semibold">{item.brand}</span> },
          { key: 'tanggal', label: 'Tanggal' },
          { key: 'nama', label: 'Nama', className: 'font-medium' },
          { key: 'noWhatsapp', label: 'No. WhatsApp', render: (item) => <span className="font-mono text-[12px] text-gray-600">{item.noWhatsapp}</span> },
          { key: 'needs', label: 'Kebutuhan', render: (item) => <span title={item.needs} className="max-w-[250px] truncate block text-[12px]">{item.needs || '—'}</span> },
        ]}
      />
    </div>
  );
}

// ── Shared UI Helpers ──────────────────────────────────────────────────────

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100/80 p-5 hover:shadow-lg hover:shadow-gray-100/30 transition-shadow duration-300">
      <h3 className="text-[15px] font-semibold text-gray-800 mb-4">{title}</h3>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`inline-block px-2.5 py-1 rounded-lg text-[12px] font-medium whitespace-nowrap ${getStatusColor(status)}`}>{status}</span>;
}

function ResponBadge({ respon }: { respon: string }) {
  const cls = respon === 'Replied' ? 'bg-emerald-50 text-emerald-700' : respon === 'Read Only' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-600';
  return <span className={`px-2.5 py-1 rounded-lg text-[12px] font-medium ${cls}`}>{respon}</span>;
}
