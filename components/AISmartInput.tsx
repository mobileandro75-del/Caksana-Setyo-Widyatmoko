
import React, { useState } from 'react';
import { parseTransactionWithAI } from '../services/geminiService';
import { Transaction } from '../types';

interface AISmartInputProps {
  onAdd: (t: Omit<Transaction, 'id' | 'timestamp'>) => void;
}

const AISmartInput: React.FC<AISmartInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleQuickAdd = async () => {
    if (!text || isProcessing) return;
    
    setIsProcessing(true);
    const parsed = await parseTransactionWithAI(text);
    
    if (parsed) {
      onAdd({
        ...parsed,
        date: new Date().toISOString().split('T')[0]
      });
      setText('');
      alert(`Berhasil dicatat: ${parsed.category} - ${parsed.description}`);
    } else {
      alert("AI bingung :( Coba tulis lebih jelas (misal: 'makan siang 50rb')");
    }
    setIsProcessing(false);
  };

  return (
    <div className="relative">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis: 'beli kopi 25rb' atau 'gaji masuk 5jt'..."
        className="w-full p-3 pr-12 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-indigo-500 min-h-[80px] text-sm text-slate-700 placeholder:text-slate-400"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleQuickAdd();
          }
        }}
      />
      <button
        onClick={handleQuickAdd}
        disabled={isProcessing || !text}
        className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
          isProcessing || !text ? 'bg-slate-300 text-slate-100' : 'bg-indigo-600 text-white shadow-sm'
        }`}
      >
        {isProcessing ? (
          <i className="fas fa-spinner fa-spin text-sm"></i>
        ) : (
          <i className="fas fa-paper-plane text-xs"></i>
        )}
      </button>
    </div>
  );
};

export default AISmartInput;
