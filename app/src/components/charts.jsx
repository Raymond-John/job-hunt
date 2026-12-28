/* Recharts wrappers — consistent JobHunt styling. */
import React from 'react';
import {
  ResponsiveContainer, AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';

const AXIS = { fontSize: 11, fill: '#64748b' };
const GRID = '#eef1f6';
const tooltipStyle = {
  borderRadius: 10, border: '1px solid #e6eaf2', fontSize: 12,
  boxShadow: '0 8px 24px rgba(15,23,42,.1)',
};

export function AreaChartCard({ data, xKey = 'month', series, height = 240, money }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`g-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity={0.28} />
              <stop offset="100%" stopColor={s.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} axisLine={false} tickLine={false} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={(v) => money ? `₦${(v / 1000).toFixed(0)}k` : v} />
        <Tooltip contentStyle={tooltipStyle} formatter={(v) => money ? `₦${Number(v).toLocaleString()}` : v} />
        {series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
        {series.map((s) => <Area key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.2} fill={`url(#g-${s.key})`} />)}
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function BarChartCard({ data, xKey = 'name', series, height = 240, money, layout }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -14, bottom: 0 }} layout={layout}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} axisLine={false} tickLine={false} angle={layout === 'vertical' ? 0 : -18} textAnchor={layout === 'vertical' ? 'end' : 'end'} height={layout === 'vertical' ? 30 : 50} interval={0} />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} tickFormatter={(v) => money ? `₦${(v / 1000).toFixed(0)}k` : v} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(37,99,235,.05)' }} formatter={(v) => money ? `₦${Number(v).toLocaleString()}` : v} />
        {series.map((s) => <Bar key={s.key} dataKey={s.key} name={s.name} fill={s.color} radius={[5, 5, 0, 0]} maxBarSize={38} />)}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DonutCard({ data, height = 220, centerLabel }) {
  const COLORS = ['#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#94a3b8'];
  return (
    <div style={{ position: 'relative' }}>
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={3} strokeWidth={0}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
        </PieChart>
      </ResponsiveContainer>
      {centerLabel && (
        <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', pointerEvents: 'none', textAlign: 'center' }}>
          <div><div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--jh-navy)' }}>{centerLabel.value}</div>
            <div style={{ fontSize: '.72rem', color: 'var(--jh-muted)' }}>{centerLabel.label}</div></div>
        </div>
      )}
    </div>
  );
}

export function LineChartCard({ data, xKey = 'day', series, height = 220 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -14, bottom: 0 }}>
        <CartesianGrid stroke={GRID} vertical={false} />
        <XAxis dataKey={xKey} tick={AXIS} axisLine={false} tickLine={false} interval="preserveStartEnd" />
        <YAxis tick={AXIS} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip contentStyle={tooltipStyle} />
        {series.length > 1 && <Legend wrapperStyle={{ fontSize: 12 }} />}
        {series.map((s) => <Line key={s.key} type="monotone" dataKey={s.key} name={s.name} stroke={s.color} strokeWidth={2.2} dot={false} />)}
      </LineChart>
    </ResponsiveContainer>
  );
}
