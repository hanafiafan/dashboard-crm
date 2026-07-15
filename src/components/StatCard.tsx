'use client';

import type { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: ReactNode;
  color?: string;
  trend?: { value: number; label: string };
}

export default function StatCard({ title, value, subtitle, icon, color = '#059669', trend }: StatCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl border border-gray-100/80 p-5 hover:shadow-lg hover:shadow-gray-200/40 transition-all duration-300 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[3px] opacity-80" style={{ background: `linear-gradient(90deg, ${color}, ${color}66)` }} />
      <div className="flex items-start justify-between">
        <div className="space-y-1.5 min-w-0">
          <p className="text-[13px] font-medium text-gray-500 tracking-[-0.01em]">{title}</p>
          <p className="text-[26px] font-bold text-gray-900 leading-none tracking-tight">{value}</p>
          {subtitle && <p className="text-[12px] text-gray-400 leading-snug mt-1">{subtitle}</p>}
          {trend && (
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className={`text-[12px] font-semibold ${trend.value >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                {trend.value >= 0 ? '+' : ''}{trend.value}%
              </span>
              <span className="text-[11px] text-gray-400">{trend.label}</span>
            </div>
          )}
        </div>
        <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110" style={{ backgroundColor: `${color}10` }}>
          <div style={{ color }}>{icon}</div>
        </div>
      </div>
    </div>
  );
}
