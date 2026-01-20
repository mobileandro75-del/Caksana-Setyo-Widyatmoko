
import React from 'react';
import { Transaction, TransactionType } from '../types';

interface HistoryProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ transactions, onDelete }) => {
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(num);
  };

  const getCategoryIcon = (category: TransactionType) => {
    switch (category) {
      case TransactionType.PENDAPATAN: return { icon: 'fa-arrow-down', color: 'text-emerald-500', bg: 'bg-emerald-50' };
      case TransactionType.PENGELUARAN: return { icon: 'fa-arrow-up', color: 'text-rose-500', bg: 'bg-rose-50' };
      case TransactionType.TAGIHAN: return { icon: 'fa-file-invoice', color: 'text-amber-500', bg: 'bg-amber-50' };
      case TransactionType.TABUNGAN: return { icon: 'fa-piggy-bank', color: 'text-blue-500', bg: 'bg-blue-50' };
      case TransactionType.INVESTASI: return { icon: 'fa-chart-line', color: 'text-purple-500', bg: 'bg-purple-50' };
      default: return { icon: 'fa-question', color: 'text-slate-400', bg: 'bg-slate-50' };
    }
  };

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-slate-400">
        <i className="fas fa-receipt text-4xl mb-3 opacity-20"></i>
        <p className="text-sm italic">Belum ada transaksi.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map((t) => {
        const style = getCategoryIcon(t.category);
        return (
          <div 
            key={t.id} 
            className="flex items-center bg-white p-3 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group"
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${style.bg} ${style.color} mr-3`}>
              <i className={`fas ${style.icon}`}></i>
            </div>
            
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-slate-800 truncate text-sm">{t.description}</h4>
              <p className="text-[10px] font-medium text-slate-400 uppercase">{t.category} • {t.date}</p>
            </div>
            
            <div className="text-right ml-2 flex items-center">
              <span className={`font-bold text-sm ${t.category === TransactionType.PENDAPATAN ? 'text-emerald-600' : 'text-slate-700'}`}>
                {t.category === TransactionType.PENDAPATAN ? '+' : '-'}{formatIDR(t.amount)}
              </span>
              <button 
                onClick={() => onDelete(t.id)}
                className="ml-3 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
              >
                <i className="fas fa-times-circle"></i>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default History;
