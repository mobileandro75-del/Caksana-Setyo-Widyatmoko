
import React from 'react';
import { TransactionSummary, Transaction, TransactionType } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface DashboardProps {
  summary: TransactionSummary;
  transactions: Transaction[];
}

const Dashboard: React.FC<DashboardProps> = ({ summary, transactions }) => {
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  const chartData = [
    { name: 'Pengeluaran', value: summary.totalExpense, color: '#ef4444' },
    { name: 'Tagihan', value: summary.totalBills, color: '#f59e0b' },
    { name: 'Tabungan', value: summary.totalSavings, color: '#3b82f6' },
    { name: 'Investasi', value: summary.totalInvestment, color: '#8b5cf6' },
  ].filter(item => item.value > 0);

  return (
    <div className="space-y-4">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white shadow-xl shadow-indigo-100">
        <p className="text-indigo-200 text-sm font-medium mb-1">Total Saldo (Est.)</p>
        <h3 className="text-3xl font-bold mb-6 tracking-tight">{formatIDR(summary.balance)}</h3>
        
        <div className="grid grid-cols-2 gap-4 border-t border-indigo-500/30 pt-4">
          <div>
            <p className="text-indigo-200 text-[10px] uppercase font-bold tracking-widest">Pendapatan</p>
            <p className="font-semibold text-emerald-400">{formatIDR(summary.totalIncome)}</p>
          </div>
          <div>
            <p className="text-indigo-200 text-[10px] uppercase font-bold tracking-widest">Alokasi Total</p>
            <p className="font-semibold text-rose-300">{formatIDR(summary.totalExpense + summary.totalBills + summary.totalSavings + summary.totalInvestment)}</p>
          </div>
        </div>
      </div>

      {/* Mini Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-2 text-rose-500 mb-1">
            <i className="fas fa-arrow-trend-down text-xs"></i>
            <span className="text-[10px] font-bold uppercase tracking-tight">Pengeluaran</span>
          </div>
          <p className="font-bold text-slate-700">{formatIDR(summary.totalExpense)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-2 text-amber-500 mb-1">
            <i className="fas fa-file-invoice-dollar text-xs"></i>
            <span className="text-[10px] font-bold uppercase tracking-tight">Tagihan</span>
          </div>
          <p className="font-bold text-slate-700">{formatIDR(summary.totalBills)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-2 text-blue-500 mb-1">
            <i className="fas fa-piggy-bank text-xs"></i>
            <span className="text-[10px] font-bold uppercase tracking-tight">Tabungan</span>
          </div>
          <p className="font-bold text-slate-700">{formatIDR(summary.totalSavings)}</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-2 text-purple-500 mb-1">
            <i className="fas fa-chart-line text-xs"></i>
            <span className="text-[10px] font-bold uppercase tracking-tight">Investasi</span>
          </div>
          <p className="font-bold text-slate-700">{formatIDR(summary.totalInvestment)}</p>
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 h-64 flex flex-col items-center">
          <h4 className="text-sm font-semibold text-slate-500 mb-2">Struktur Penggunaan Dana</h4>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatIDR(value)} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2">
            {chartData.map((item) => (
              <div key={item.name} className="flex items-center space-x-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-[10px] font-medium text-slate-500">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
