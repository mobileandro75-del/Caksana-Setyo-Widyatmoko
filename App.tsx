
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Transaction, 
  TransactionType, 
  TransactionSummary 
} from './types';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import History from './components/History';
import AISmartInput from './components/AISmartInput';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'add' | 'history'>('home');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isInitializing, setIsInitializing] = useState(true);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('cuan_tracker_data');
    if (saved) {
      try {
        setTransactions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved data");
      }
    }
    setIsInitializing(false);
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    if (!isInitializing) {
      localStorage.setItem('cuan_tracker_data', JSON.stringify(transactions));
    }
  }, [transactions, isInitializing]);

  const addTransaction = (t: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTransaction: Transaction = {
      ...t,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    setTransactions(prev => [newTransaction, ...prev]);
    setActiveTab('home');
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const summary: TransactionSummary = useMemo(() => {
    return transactions.reduce((acc, t) => {
      const val = t.amount;
      if (t.category === TransactionType.PENDAPATAN) acc.totalIncome += val;
      if (t.category === TransactionType.PENGELUARAN) acc.totalExpense += val;
      if (t.category === TransactionType.TAGIHAN) acc.totalBills += val;
      if (t.category === TransactionType.TABUNGAN) acc.totalSavings += val;
      if (t.category === TransactionType.INVESTASI) acc.totalInvestment += val;
      
      // Calculate Balance (Income - (Everything Else))
      acc.balance = acc.totalIncome - (acc.totalExpense + acc.totalBills + acc.totalSavings + acc.totalInvestment);
      return acc;
    }, {
      totalIncome: 0,
      totalExpense: 0,
      totalBills: 0,
      totalSavings: 0,
      totalInvestment: 0,
      balance: 0
    });
  }, [transactions]);

  const exportToCSV = () => {
    const headers = ["Tanggal", "Kategori", "Deskripsi", "Jumlah"];
    const rows = transactions.map(t => [t.date, t.category, t.description, t.amount]);
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `CuanTracker_Export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-indigo-700 text-white p-4 sticky top-0 z-50 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-tight">CuanTracker AI</h1>
        <button 
          onClick={exportToCSV}
          className="bg-indigo-600 hover:bg-indigo-500 p-2 rounded-full transition-colors"
          title="Export to Google Sheets (CSV)"
        >
          <i className="fas fa-file-export"></i>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24 p-4 overflow-y-auto">
        {activeTab === 'home' && (
          <div className="space-y-6">
            <Dashboard summary={summary} transactions={transactions} />
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-sm font-semibold text-slate-500 mb-3 uppercase tracking-wider">Catat Kilat (AI)</h2>
              <AISmartInput onAdd={addTransaction} />
            </div>
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-800">Aktivitas Terakhir</h2>
              <button 
                onClick={() => setActiveTab('history')}
                className="text-indigo-600 text-sm font-semibold"
              >
                Lihat Semua
              </button>
            </div>
            <History transactions={transactions.slice(0, 5)} onDelete={deleteTransaction} />
          </div>
        )}

        {activeTab === 'add' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Tambah Transaksi</h2>
            <TransactionForm onAdd={addTransaction} />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Riwayat</h2>
              <span className="text-xs bg-slate-200 px-2 py-1 rounded-full text-slate-600">{transactions.length} Total</span>
            </div>
            <History transactions={transactions} onDelete={deleteTransaction} />
          </div>
        )}
      </main>

      {/* Bottom Navigation (Mobile Native Feel) */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-200 flex justify-around items-center p-3 safe-area-inset-bottom shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'home' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <i className="fas fa-house-chimney text-xl"></i>
          <span className="text-[10px] font-medium">Beranda</span>
        </button>
        <button 
          onClick={() => setActiveTab('add')}
          className={`-mt-12 flex items-center justify-center w-14 h-14 bg-indigo-600 rounded-full text-white shadow-lg shadow-indigo-200 border-4 border-slate-50 transform active:scale-95 transition-all ${activeTab === 'add' ? 'bg-indigo-700 rotate-45' : ''}`}
        >
          <i className="fas fa-plus text-2xl"></i>
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`flex flex-col items-center space-y-1 transition-colors ${activeTab === 'history' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <i className="fas fa-receipt text-xl"></i>
          <span className="text-[10px] font-medium">Riwayat</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
