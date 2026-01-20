
export enum TransactionType {
  PENGELUARAN = 'Pengeluaran',
  PENDAPATAN = 'Pendapatan',
  TAGIHAN = 'Tagihan',
  TABUNGAN = 'Tabungan',
  INVESTASI = 'Investasi'
}

export interface Transaction {
  id: string;
  date: string;
  category: TransactionType;
  amount: number;
  description: string;
  timestamp: number;
}

export interface TransactionSummary {
  totalIncome: number;
  totalExpense: number;
  totalBills: number;
  totalSavings: number;
  totalInvestment: number;
  balance: number;
}
