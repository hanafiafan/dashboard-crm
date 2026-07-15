'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, Area, AreaChart,
} from 'recharts';
import StatCard from '@/components/StatCard';
import DataTable from '@/components/DataTable';
import { formatRupiah, getStatusColor, getPipelineColor } from '@/lib/data';
import type { Customer, PesananWA, WooOrder, PesananWebsite, Komplain, AdsData, TabKey } from '@/lib/types';

const APPS_SCRIPT_URL = process.env.NEXT_PUBLIC_APPS_SCRIPT_URL || '';
const COLORS = ['#059669', '#0284c7', '#8b5cf6', '#f59e0b', '#dc2626', '#6366f1'];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapCustomers(raw: any[]): Customer[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1),
    tanggal: r['TANGGAL'] || '',
    brand: r['BRAND'] || '',
    nama: r['NAMA CUSTOMER'] || '',
    noWhatsapp: String(r['NO. WHATSAPP'] || ''),
    statusPipeline: r['STATUS PIPELINE'] || 'Lainnya',
    followUp1Date: r['Follow Up 1'] || '',
    followUp1Note: r['NOTE FU1'] || '',
    followUp1Respon: r['RESPON FU1'] || '',
    followUp2Date: r['Follow Up 2'] || '',
    followUp2Note: r['NOTE FU2'] || '',
    followUp2Respon: r['RESPON FU2'] || '',
  }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapPesananWA(raw: any[]): PesananWA[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1),
    tanggal: r['Tanggal Pemesanan'] || '',
    produk: r['Produk yang Dipesan'] || '',
    jumlah: Number(r['Jumlah']) || 0,
    alamat: r['Alamat'] || '',
    noTelp: String(r['Nomor Telp'] || ''),
    ekspedisi: r['Ekspedisi'] || '',
    resi: r['Resi'] || '',
    total: r['Total Pesanan'] ? formatRupiah(Number(r['Total Pesanan'])) : '',
    status: r['STATUS'] || '',
  }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapWooOrders(raw: any[]): WooOrder[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1),
    tanggal: r['Tanggal Order'] || '',
    noPesanan: Number(r['No Pesanan']) || 0,
    namaProduk: r['Nama Produk'] || '',
    sku: r['SKU'] || '',
    qty: Number(r['Qty']) || 0,
    harga: Number(r['Harga Produk']) || 0,
    namaPembeli: r['Nama Pembeli'] || '',
    noHP: String(r['No HP'] || ''),
    alamat: r['Alamat'] || '',
    kota: r['Kota/Kecamatan'] || '',
    metodePembayaran: r['Metode Pembayaran'] || '',
    statusPembayaran: r['Status Pembayaran'] || '',
    statusPesanan: r['Status Pesanan'] || '',
    resi: r['Resi'] || '',
    noteAdmin: r['Note Admin'] || '',
  }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapPesananWebsite(raw: any[]): PesananWebsite[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1),
    tanggal: r['Tanggal Order'] || '',
    noPesanan: String(r['No Pesanan'] || ''),
    namaProduk: r['Nama Produk'] || '',
    qty: Number(r['Qty']) || 0,
    harga: Number(r['Harga Produk']) || 0,
    namaPembeli: r['Nama Pembeli'] || '',
    kota: r['Kota Pembeli'] || '',
    statusPesanan: r['Status Pesanan'] || '',
    ekspedisi: r['Ekspedisi'] || '',
    noResi: r['No Resi'] || '',
  }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapKomplain(raw: any[]): Komplain[] {
  return raw.map((r, i) => ({
    id: String(r._row || i + 1),
    bulan: r['Bulan'] || '',
    tanggalPesan: r['Tanggal Pesan'] || '',
    tanggalKomplain: r['Tanggal Komplain'] || '',
    noResi: String(r['No Resi / Pesanan'] || ''),
    problem: r['Problem'] || '',
    solving: r['Solving'] || '',
    inisialPacking: r['Inisial Packing'] || '',
    totalKomplain: Number(r['Total Komplain']) || 0,
    lastAction: r['Last Action'] || '',
  }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapAds(raw: any[]): AdsData[] {
  return raw.map(r => {
    const tanggal = r['Tanggal'];
    const closingRateWeb = Number(r['Closing Rate Web']) || 0;
    const closingRateWA = Number(r['Closing Rate WA']) || 0;
    return {
      tanggal: typeof tanggal === 'string' ? tanggal : `${tanggal} Jun`,
      leadWebMasuk: Number(r['Jumlah Lead Web Masuk']) || 0,
      closingWeb: Number(r['Jumlah Closing Web']) || 0,
      closingRateWeb: closingRateWeb > 1 ? closingRateWeb : closingRateWeb * 100,
      nominalClosingWeb: Number(r['Nominal Closing Web']) || 0,
      costPerLeadWeb: Number(r['Cost Per Lead Web']) || 0,
      costPerAcquisitionWeb: Number(r['Cost Per Acquisition Web']) || 0,
      leadWAMasuk: Number(r['Jumlah Lead WA Masuk']) || 0,
      closingWA: Number(r['Jumlah Closing WA']) || 0,
      closingRateWA: closingRateWA > 1 ? closingRateWA : closingRateWA * 100,
      nominalClosingWA: Number(r['Nominal Closing WA']) || 0,
      costPerLeadWA: Number(r['Cost Per Lead WA']) || 0,
      costPerAcquisitionWA: Number(r['Cost Per Acquisition WA']) || 0,
    };
  });
}

const tabs: { key: TabKey; label: string; icon: string }[] = [
  { key: 'overview', label: 'Overview', icon: '📊' },
  { key: 'customers', label: 'Database Customer', icon: '👥' },
  { key: 'orders-wa', label: 'Pesanan WhatsApp', icon: '💬' },
  { key: 'orders-web', label: 'Pesanan Website', icon: '🌐' },
  { key: 'woocommerce', label: 'WooCommerce', icon: '🛒' },
  { key: 'complaints', label: 'Komplain', icon: '⚠️' },
  { key: 'ads', label: 'Data Ads', icon: '📈' },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<string>('');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [pesananWA, setPesananWA] = useState<PesananWA[]>([]);
  const [wooOrders, setWooOrders] = useState<WooOrder[]>([]);
  const [pesananWebsite, setPesananWebsite] = useState<PesananWebsite[]>([]);
  const [komplains, setKomplains] = useState<Komplain[]>([]);
  const [adsData, setAdsData] = useState<AdsData[]>([]);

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
      setLastUpdate(d.lastUpdate || new Date().toISOString());
    } catch (e) {
      console.error('Failed to fetch data:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const stats = useMemo(() => {
    const totalCustomers = customers.length;
    const closing = customers.filter(c => c.statusPipeline.toLowerCase().includes('closing')).length;
    const responden = customers.filter(c => c.statusPipeline.toLowerCase().includes('responden')).length;
    const reseller = customers.filter(c => c.statusPipeline.toLowerCase().includes('reseller')).length;
    const totalOrdersWA = pesananWA.length;
    const selesaiWA = pesananWA.filter(o => o.status.toLowerCase().includes('selesai')).length;
    const gagalWA = pesananWA.filter(o => o.status.toLowerCase().includes('gagal')).length;
    const totalOrdersWeb = pesananWebsite.length;
    const totalWoo = wooOrders.length;
    const totalKomplain = komplains.length;
    const totalLeadWeb = adsData.reduce((s, d) => s + d.leadWebMasuk, 0);
    const totalLeadWA = adsData.reduce((s, d) => s + d.leadWAMasuk, 0);
    const totalClosingWebAds = adsData.reduce((s, d) => s + d.closingWeb, 0);
    const totalRevenue = adsData.reduce((s, d) => s + d.nominalClosingWeb, 0);
    return {
      totalCustomers, closing, responden, reseller,
      totalOrdersWA, selesaiWA, gagalWA,
      totalOrdersWeb, totalWoo, totalKomplain,
      totalLeadWeb, totalLeadWA, totalClosingWebAds, totalRevenue,
    };
  }, [customers, pesananWA, pesananWebsite, wooOrders, komplains, adsData]);

  const pipelineData = useMemo(() => {
    const map: Record<string, number> = {};
    customers.forEach(c => {
      const key = c.statusPipeline || 'Lainnya';
      map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [customers]);

  const leadsOverTime = useMemo(() => {
    return adsData.filter(d => !d.tanggal.includes('Total')).map(d => ({
      name: d.tanggal,
      'Lead Web': d.leadWebMasuk,
      'Lead WA': d.leadWAMasuk,
      'Closing Web': d.closingWeb,
    }));
  }, [adsData]);

  const orderStatusWA = useMemo(() => {
    const map: Record<string, number> = {};
    pesananWA.forEach(o => { map[o.status] = (map[o.status] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [pesananWA]);

  const brandDistribution = useMemo(() => {
    const map: Record<string, number> = {};
    customers.forEach(c => { map[c.brand] = (map[c.brand] || 0) + 1; });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [customers]);

  const responData = useMemo(() => {
    const map: Record<string, number> = {};
    customers.forEach(c => {
      if (c.followUp1Respon) map[c.followUp1Respon] = (map[c.followUp1Respon] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [customers]);

  const lastSyncText = lastUpdate
    ? new Date(lastUpdate).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' })
    : '-';

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f8fafc]">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-500 text-sm">Memuat data dari Google Sheets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white border-r border-gray-200 flex flex-col transition-all duration-200 shrink-0`}>
        <div className="p-4 border-b border-gray-100 flex items-center gap-3">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1.5 rounded-lg hover:bg-gray-100 text-lg">
            {sidebarOpen ? '◀' : '▶'}
          </button>
          {sidebarOpen && (
            <div>
              <h1 className="font-bold text-emerald-700 text-lg leading-tight">Benih Seribuan</h1>
              <p className="text-[11px] text-gray-400">CRM Dashboard</p>
            </div>
          )}
        </div>
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                activeTab === tab.key
                  ? 'bg-emerald-50 text-emerald-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <span className="text-base">{tab.icon}</span>
              {sidebarOpen && <span>{tab.label}</span>}
            </button>
          ))}
        </nav>
        {sidebarOpen && (
          <div className="p-4 border-t border-gray-100">
            <div className="bg-emerald-50 rounded-lg p-3 text-xs text-emerald-700">
              <p className="font-semibold">Ringkasan</p>
              <p>{customers.length} customer, {stats.closing} closing</p>
              <p>{pesananWA.length} pesanan WA</p>
            </div>
          </div>
        )}
      </aside>

      <main className="flex-1 overflow-y-auto bg-[#f8fafc]">
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{tabs.find(t => t.key === activeTab)?.label}</h2>
            <p className="text-xs text-gray-400 mt-0.5">Data live dari Google Sheets — Benih Seribuan CRM</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => { setLoading(true); fetchData(); }} className="text-xs text-emerald-600 hover:text-emerald-800 px-2 py-1 rounded hover:bg-emerald-50">
              Refresh
            </button>
            <span className="text-xs text-gray-400">Sync: {lastSyncText}</span>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </header>

        <div className="p-6">
          {activeTab === 'overview' && <OverviewTab stats={stats} pipelineData={pipelineData} leadsOverTime={leadsOverTime} orderStatusWA={orderStatusWA} brandDistribution={brandDistribution} responData={responData} pesananWA={pesananWA} />}
          {activeTab === 'customers' && <CustomersTab data={customers} />}
          {activeTab === 'orders-wa' && <OrdersWATab data={pesananWA} />}
          {activeTab === 'orders-web' && <OrdersWebTab data={pesananWebsite} />}
          {activeTab === 'woocommerce' && <WooCommerceTab data={wooOrders} />}
          {activeTab === 'complaints' && <ComplaintsTab data={komplains} />}
          {activeTab === 'ads' && <AdsTab data={adsData} />}
        </div>
      </main>
    </div>
  );
}

function OverviewTab({ stats, pipelineData, leadsOverTime, orderStatusWA, brandDistribution, responData, pesananWA }: {
  stats: Record<string, number>;
  pipelineData: { name: string; value: number }[];
  leadsOverTime: Record<string, string | number>[];
  orderStatusWA: { name: string; value: number }[];
  brandDistribution: { name: string; value: number }[];
  responData: { name: string; value: number }[];
  pesananWA: PesananWA[];
}) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Customer" value={stats.totalCustomers} icon={<span className="text-xl">👥</span>} color="#059669" subtitle={`${stats.closing} closing, ${stats.responden} responden`} />
        <StatCard title="Pesanan WA" value={stats.totalOrdersWA} icon={<span className="text-xl">💬</span>} color="#0284c7" subtitle={`${stats.selesaiWA} selesai, ${stats.gagalWA} gagal`} />
        <StatCard title="Pesanan Website" value={stats.totalOrdersWeb + stats.totalWoo} icon={<span className="text-xl">🌐</span>} color="#8b5cf6" subtitle={`${stats.totalOrdersWeb} web + ${stats.totalWoo} woo`} />
        <StatCard title="Revenue (Ads)" value={formatRupiah(stats.totalRevenue)} icon={<span className="text-xl">💰</span>} color="#f59e0b" subtitle={`${stats.totalClosingWebAds} closing dari ads`} />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Lead Web" value={stats.totalLeadWeb} icon={<span className="text-xl">🎯</span>} color="#6366f1" />
        <StatCard title="Total Lead WA" value={stats.totalLeadWA} icon={<span className="text-xl">📱</span>} color="#059669" />
        <StatCard title="Reseller/Dropship" value={stats.reseller} icon={<span className="text-xl">🤝</span>} color="#8b5cf6" />
        <StatCard title="Komplain" value={stats.totalKomplain} icon={<span className="text-xl">⚠️</span>} color="#dc2626" subtitle="bulan ini" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Leads & Closing Harian</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={leadsOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="Lead WA" stroke="#059669" fill="#059669" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="Lead Web" stroke="#0284c7" fill="#0284c7" fillOpacity={0.15} strokeWidth={2} />
              <Area type="monotone" dataKey="Closing Web" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.2} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Pipeline Customer</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={pipelineData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value" label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}>
                {pipelineData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Status Pesanan WA</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={orderStatusWA} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                {orderStatusWA.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Distribusi Brand</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={brandDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="value" fill="#059669" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Respon Follow Up</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={responData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis type="number" tick={{ fontSize: 11 }} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
              <Tooltip />
              <Bar dataKey="value" fill="#0284c7" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Pesanan Terbaru (WhatsApp)</h3>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500">Tanggal</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500">Produk</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500">Qty</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500">Total</th>
                <th className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {pesananWA.slice(0, 5).map(o => (
                <tr key={o.id} className="hover:bg-gray-50/50">
                  <td className="px-4 py-2.5">{o.tanggal}</td>
                  <td className="px-4 py-2.5 max-w-[300px] truncate">{o.produk}</td>
                  <td className="px-4 py-2.5">{o.jumlah}</td>
                  <td className="px-4 py-2.5 font-medium">{o.total || '-'}</td>
                  <td className="px-4 py-2.5">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(o.status)}`}>{o.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function CustomersTab({ data }: { data: Customer[] }) {
  return (
    <DataTable
      title="Database Customer"
      data={data}
      searchKey="nama"
      columns={[
        { key: 'tanggal', label: 'Tanggal' },
        { key: 'brand', label: 'Brand', render: (item) => <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs font-medium">{item.brand as string}</span> },
        { key: 'nama', label: 'Nama', className: 'font-medium' },
        { key: 'noWhatsapp', label: 'No. WhatsApp', render: (item) => <span className="font-mono text-xs">{item.noWhatsapp as string}</span> },
        { key: 'statusPipeline', label: 'Status', render: (item) => <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPipelineColor(item.statusPipeline as string)}`}>{item.statusPipeline as string}</span> },
        { key: 'followUp1Date', label: 'Follow Up 1', render: (item) => (item.followUp1Date as string) ? <span className="text-xs">{item.followUp1Date as string}<br/><span className="text-gray-400">{item.followUp1Note as string}</span></span> : <span className="text-gray-300">-</span> },
        { key: 'followUp1Respon', label: 'Respon', render: (item) => (item.followUp1Respon as string) ? <span className={`px-2 py-0.5 rounded text-xs ${(item.followUp1Respon as string) === 'Replied' ? 'bg-emerald-100 text-emerald-700' : (item.followUp1Respon as string) === 'Read Only' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>{item.followUp1Respon as string}</span> : <span className="text-gray-300">-</span> },
      ]}
    />
  );
}

function OrdersWATab({ data }: { data: PesananWA[] }) {
  return (
    <DataTable
      title="Data Pesanan WhatsApp"
      data={data}
      searchKey="produk"
      columns={[
        { key: 'tanggal', label: 'Tanggal' },
        { key: 'produk', label: 'Produk', render: (item) => <span title={item.produk as string} className="max-w-[250px] truncate block">{item.produk as string}</span> },
        { key: 'jumlah', label: 'Qty', className: 'text-center' },
        { key: 'alamat', label: 'Alamat', render: (item) => <span title={item.alamat as string} className="max-w-[200px] truncate block text-xs">{item.alamat as string}</span> },
        { key: 'ekspedisi', label: 'Ekspedisi' },
        { key: 'total', label: 'Total', className: 'font-medium' },
        { key: 'status', label: 'Status', render: (item) => <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(item.status as string)}`}>{item.status as string}</span> },
      ]}
    />
  );
}

function OrdersWebTab({ data }: { data: PesananWebsite[] }) {
  return (
    <DataTable
      title="Data Pesanan Website"
      data={data}
      searchKey="namaPembeli"
      columns={[
        { key: 'tanggal', label: 'Tanggal' },
        { key: 'noPesanan', label: 'No. Pesanan' },
        { key: 'namaProduk', label: 'Produk', render: (item) => <span title={item.namaProduk as string} className="max-w-[250px] truncate block">{item.namaProduk as string}</span> },
        { key: 'qty', label: 'Qty' },
        { key: 'harga', label: 'Harga', render: (item) => formatRupiah(item.harga as number) },
        { key: 'namaPembeli', label: 'Pembeli', className: 'font-medium' },
        { key: 'kota', label: 'Kota' },
        { key: 'statusPesanan', label: 'Status', render: (item) => <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(item.statusPesanan as string)}`}>{item.statusPesanan as string}</span> },
        { key: 'ekspedisi', label: 'Ekspedisi' },
      ]}
    />
  );
}

function WooCommerceTab({ data }: { data: WooOrder[] }) {
  return (
    <DataTable
      title="WooCommerce Status Pesanan"
      data={data}
      searchKey="namaPembeli"
      columns={[
        { key: 'tanggal', label: 'Tanggal' },
        { key: 'noPesanan', label: 'No. Pesanan' },
        { key: 'namaProduk', label: 'Produk', render: (item) => <span title={item.namaProduk as string} className="max-w-[200px] truncate block">{item.namaProduk as string}</span> },
        { key: 'sku', label: 'SKU', render: (item) => <span className="font-mono text-xs">{item.sku as string}</span> },
        { key: 'qty', label: 'Qty' },
        { key: 'harga', label: 'Harga', render: (item) => formatRupiah(item.harga as number) },
        { key: 'namaPembeli', label: 'Pembeli', className: 'font-medium' },
        { key: 'statusPembayaran', label: 'Pembayaran', render: (item) => <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.statusPembayaran as string)}`}>{item.statusPembayaran as string}</span> },
        { key: 'statusPesanan', label: 'Status', render: (item) => <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.statusPesanan as string)}`}>{item.statusPesanan as string}</span> },
      ]}
    />
  );
}

function ComplaintsTab({ data }: { data: Komplain[] }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <StatCard title="Total Komplain" value={data.length} icon={<span className="text-xl">⚠️</span>} color="#dc2626" />
        <StatCard title="Selesai" value={data.filter(k => k.lastAction === 'Selesai').length} icon={<span className="text-xl">✅</span>} color="#059669" />
        <StatCard title="Pending" value={data.filter(k => k.lastAction !== 'Selesai').length} icon={<span className="text-xl">⏳</span>} color="#f59e0b" />
      </div>
      <DataTable
        title="Data Komplain"
        data={data}
        searchKey="problem"
        columns={[
          { key: 'bulan', label: 'Bulan' },
          { key: 'tanggalPesan', label: 'Tgl Pesan' },
          { key: 'tanggalKomplain', label: 'Tgl Komplain' },
          { key: 'noResi', label: 'No Resi/Pesanan' },
          { key: 'problem', label: 'Problem', className: 'max-w-[300px]' },
          { key: 'solving', label: 'Solving', render: (item) => <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-medium">{item.solving as string}</span> },
          { key: 'lastAction', label: 'Status', render: (item) => <span className={`px-2 py-1 rounded-full text-xs font-medium ${(item.lastAction as string) === 'Selesai' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{item.lastAction as string}</span> },
        ]}
      />
    </div>
  );
}

function AdsTab({ data }: { data: AdsData[] }) {
  const dailyData = data.filter(d => !d.tanggal.includes('Total'));
  const totals = data[0];

  if (!totals) return <p className="text-gray-400">Belum ada data ads.</p>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Lead Web" value={totals.leadWebMasuk} icon={<span className="text-xl">🎯</span>} color="#0284c7" />
        <StatCard title="Closing Web" value={totals.closingWeb} icon={<span className="text-xl">✅</span>} color="#059669" subtitle={`Rate: ${totals.closingRateWeb.toFixed(1)}%`} />
        <StatCard title="Revenue Web" value={formatRupiah(totals.nominalClosingWeb)} icon={<span className="text-xl">💰</span>} color="#f59e0b" />
        <StatCard title="Lead WA" value={totals.leadWAMasuk} icon={<span className="text-xl">📱</span>} color="#8b5cf6" subtitle={totals.costPerLeadWA ? `CPL: ${formatRupiah(totals.costPerLeadWA)}` : ''} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Lead Masuk Harian</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="tanggal" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="leadWebMasuk" name="Lead Web" fill="#0284c7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="leadWAMasuk" name="Lead WA" fill="#059669" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Closing Rate & Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="tanggal" tick={{ fontSize: 10 }} />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="closingWeb" name="Closing Web" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} />
              <Line yAxisId="right" type="monotone" dataKey="nominalClosingWeb" name="Revenue (Rp)" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <DataTable
        title="Detail Data Ads Harian"
        data={data}
        columns={[
          { key: 'tanggal', label: 'Tanggal', className: 'font-medium whitespace-nowrap' },
          { key: 'leadWebMasuk', label: 'Lead Web' },
          { key: 'closingWeb', label: 'Closing Web' },
          { key: 'closingRateWeb', label: 'CR Web', render: (item) => <span>{((item.closingRateWeb as number) || 0).toFixed(1)}%</span> },
          { key: 'nominalClosingWeb', label: 'Revenue Web', render: (item) => formatRupiah(item.nominalClosingWeb as number) },
          { key: 'costPerLeadWeb', label: 'CPL Web', render: (item) => formatRupiah(item.costPerLeadWeb as number) },
          { key: 'leadWAMasuk', label: 'Lead WA' },
          { key: 'closingWA', label: 'Closing WA' },
          { key: 'costPerLeadWA', label: 'CPL WA', render: (item) => formatRupiah(item.costPerLeadWA as number) },
        ]}
      />
    </div>
  );
}
