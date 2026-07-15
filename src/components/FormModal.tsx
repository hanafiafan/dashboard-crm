'use client';

import { useState, useEffect } from 'react';
import { X, Save, Loader2, AlertTriangle, Trash2 } from 'lucide-react';

export interface FormField {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'select' | 'textarea';
  sheetKey: string;
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

interface FormModalProps {
  title: string;
  fields: FormField[];
  initialData?: object | null;
  onSave: (data: Record<string, unknown>) => Promise<void>;
  onClose: () => void;
}

export function FormModal({ title, fields, initialData, onSave, onClose }: FormModalProps) {
  const [form, setForm] = useState<Record<string, string | number>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      const mapped: Record<string, string | number> = {};
      const src = initialData as Record<string, unknown>;
      fields.forEach(f => { mapped[f.key] = (src[f.key] as string | number) ?? ''; });
      setForm(mapped);
    } else {
      const empty: Record<string, string | number> = {};
      fields.forEach(f => { empty[f.key] = f.type === 'number' ? 0 : ''; });
      setForm(empty);
    }
  }, [initialData, fields]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const sheetData: Record<string, unknown> = {};
      fields.forEach(f => { sheetData[f.sheetKey] = form[f.key] ?? ''; });
      await onSave(sheetData);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="text-[16px] font-semibold text-gray-800">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {fields.map(f => (
            <div key={f.key}>
              <label className="block text-[13px] font-medium text-gray-700 mb-1.5">
                {f.label}{f.required && <span className="text-red-400 ml-0.5">*</span>}
              </label>
              {f.type === 'select' ? (
                <select
                  value={String(form[f.key] ?? '')}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  required={f.required}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 bg-gray-50/50 transition-all"
                >
                  <option value="">Pilih {f.label}...</option>
                  {f.options?.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : f.type === 'textarea' ? (
                <textarea
                  value={String(form[f.key] ?? '')}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  required={f.required}
                  placeholder={f.placeholder}
                  rows={3}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 bg-gray-50/50 transition-all resize-none"
                />
              ) : (
                <input
                  type={f.type}
                  value={f.type === 'number' ? (form[f.key] ?? 0) : String(form[f.key] ?? '')}
                  onChange={e => setForm(p => ({ ...p, [f.key]: f.type === 'number' ? Number(e.target.value) : e.target.value }))}
                  required={f.required}
                  placeholder={f.placeholder}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 bg-gray-50/50 transition-all"
                />
              )}
            </div>
          ))}
        </form>
        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-gray-100">
          <button type="button" onClick={onClose} className="px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
            Batal
          </button>
          <button onClick={handleSubmit} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white text-[13px] font-medium rounded-xl hover:bg-emerald-700 disabled:opacity-50 transition-colors shadow-sm shadow-emerald-200">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? 'Menyimpan...' : 'Simpan'}
          </button>
        </div>
      </div>
    </div>
  );
}

interface DeleteConfirmProps {
  itemName: string;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}

export function DeleteConfirm({ itemName, onConfirm, onClose }: DeleteConfirmProps) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await onConfirm();
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center" onClick={e => e.stopPropagation()}>
        <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-6 h-6 text-red-500" />
        </div>
        <h3 className="text-[16px] font-semibold text-gray-800 mb-2">Hapus Data</h3>
        <p className="text-[13px] text-gray-500 mb-6">Yakin ingin menghapus <strong>{itemName}</strong>? Tindakan ini tidak bisa dibatalkan.</p>
        <div className="flex items-center justify-center gap-2">
          <button onClick={onClose} className="px-4 py-2.5 text-[13px] font-medium text-gray-600 hover:bg-gray-100 rounded-xl transition-colors">
            Batal
          </button>
          <button onClick={handleDelete} disabled={deleting} className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white text-[13px] font-medium rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors">
            {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
            {deleting ? 'Menghapus...' : 'Hapus'}
          </button>
        </div>
      </div>
    </div>
  );
}
