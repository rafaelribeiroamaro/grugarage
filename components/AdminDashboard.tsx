
import React, { useState, useEffect } from 'react';
import { InternalServiceRecord } from '../types';

const AdminDashboard: React.FC = () => {
  const [records, setRecords] = useState<InternalServiceRecord[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<InternalServiceRecord>>({
    paymentStatus: 'Pendente',
    status: 'Aguardando',
    budgetAmount: 0,
    partsCost: 0,
    entryDate: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    const saved = localStorage.getItem('gru_garage_records');
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  const saveRecords = (newRecords: InternalServiceRecord[]) => {
    setRecords(newRecords);
    localStorage.setItem('gru_garage_records', JSON.stringify(newRecords));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const record: InternalServiceRecord = {
      ...newRecord as InternalServiceRecord,
      id: Math.random().toString(36).substr(2, 9),
    };
    saveRecords([record, ...records]);
    setIsAdding(false);
    setNewRecord({
      paymentStatus: 'Pendente',
      status: 'Aguardando',
      budgetAmount: 0,
      partsCost: 0,
      entryDate: new Date().toISOString().split('T')[0]
    });
  };

  const updateStatus = (id: string, status: InternalServiceRecord['status']) => {
    saveRecords(records.map(r => r.id === id ? { ...r, status } : r));
  };

  const updatePayment = (id: string, paymentStatus: InternalServiceRecord['paymentStatus']) => {
    saveRecords(records.map(r => r.id === id ? { ...r, paymentStatus } : r));
  };

  const deleteRecord = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este registro?')) {
      saveRecords(records.filter(r => r.id !== id));
    }
  };

  const totalRevenue = records.reduce((acc, curr) => acc + (curr.budgetAmount || 0), 0);
  const totalCosts = records.reduce((acc, curr) => acc + (curr.partsCost || 0), 0);
  const totalProfit = totalRevenue - totalCosts;

  return (
    <div className="p-4 md:p-8 bg-zinc-950 min-h-screen text-zinc-100">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-display font-bold uppercase italic tracking-tighter text-yellow-500">
              Controle <span className="text-white">Interno</span>
            </h1>
            <p className="text-zinc-500 mt-2 font-medium uppercase tracking-widest text-xs">Painel Administrativo Gru Garage</p>
          </div>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="px-6 py-3 bg-yellow-500 text-black font-black uppercase italic rounded-xl hover:bg-yellow-600 transition-all flex items-center gap-2"
          >
            {isAdding ? 'Fechar' : '+ Novo Serviço'}
          </button>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 shadow-xl">
            <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-2">Faturamento Total</p>
            <p className="text-3xl font-display font-bold text-white italic">R$ {totalRevenue.toLocaleString('pt-BR')}</p>
          </div>
          <div className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 shadow-xl">
            <p className="text-zinc-500 text-[10px] uppercase font-black tracking-widest mb-2">Custo de Peças</p>
            <p className="text-3xl font-display font-bold text-red-500 italic">R$ {totalCosts.toLocaleString('pt-BR')}</p>
          </div>
          <div className="bg-zinc-900 p-8 rounded-3xl border border-yellow-500/30 shadow-xl">
            <p className="text-yellow-500 text-[10px] uppercase font-black tracking-widest mb-2">Lucro Líquido</p>
            <p className="text-3xl font-display font-bold text-emerald-500 italic">R$ {totalProfit.toLocaleString('pt-BR')}</p>
          </div>
        </div>

        {isAdding && (
          <div className="bg-zinc-900 border border-yellow-500/50 p-8 rounded-3xl mb-12 animate-in slide-in-from-top duration-300">
            <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <input 
                placeholder="Cliente" 
                className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl focus:border-yellow-500 outline-none"
                required value={newRecord.name || ''} onChange={e => setNewRecord({...newRecord, name: e.target.value})}
              />
              <input 
                placeholder="Veículo (Marca/Modelo)" 
                className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl focus:border-yellow-500 outline-none"
                required value={newRecord.vehicleModel || ''} onChange={e => setNewRecord({...newRecord, vehicleModel: e.target.value})}
              />
              <input 
                type="date"
                className="bg-zinc-950 border border-zinc-800 p-4 rounded-xl focus:border-yellow-500 outline-none"
                required value={newRecord.entryDate} onChange={e => setNewRecord({...newRecord, entryDate: e.target.value})}
              />
              <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 p-4 rounded-xl">
                <span className="text-zinc-500">R$</span>
                <input 
                  type="number" placeholder="Orçamento" 
                  className="bg-transparent w-full outline-none"
                  required value={newRecord.budgetAmount || ''} onChange={e => setNewRecord({...newRecord, budgetAmount: Number(e.target.value)})}
                />
              </div>
              <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 p-4 rounded-xl">
                <span className="text-zinc-500">R$</span>
                <input 
                  type="number" placeholder="Custo Peças" 
                  className="bg-transparent w-full outline-none"
                  required value={newRecord.partsCost || ''} onChange={e => setNewRecord({...newRecord, partsCost: Number(e.target.value)})}
                />
              </div>
              <button className="bg-yellow-500 text-black font-black uppercase italic rounded-xl hover:bg-yellow-600 transition-all">
                Salvar Registro
              </button>
            </form>
          </div>
        )}

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-zinc-950 text-[10px] uppercase font-black tracking-widest text-zinc-500 border-b border-zinc-800">
                  <th className="px-6 py-4 italic">Entrada</th>
                  <th className="px-6 py-4 italic">Cliente / Veículo</th>
                  <th className="px-6 py-4 italic">Orçamento</th>
                  <th className="px-6 py-4 italic">Peças</th>
                  <th className="px-6 py-4 italic">Status</th>
                  <th className="px-6 py-4 italic">Pagamento</th>
                  <th className="px-6 py-4 italic">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {records.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-20 text-center text-zinc-500 italic font-medium">Nenhum serviço registrado ainda.</td>
                  </tr>
                ) : (
                  records.map(record => (
                    <tr key={record.id} className="hover:bg-zinc-800/50 transition-colors">
                      <td className="px-6 py-6 text-sm text-zinc-400">{record.entryDate}</td>
                      <td className="px-6 py-6">
                        <div className="font-bold text-white uppercase italic tracking-tight">{record.name}</div>
                        <div className="text-xs text-zinc-500 uppercase">{record.vehicleModel}</div>
                      </td>
                      <td className="px-6 py-6 font-bold text-emerald-500">R$ {record.budgetAmount.toLocaleString('pt-BR')}</td>
                      <td className="px-6 py-6 text-zinc-400">R$ {record.partsCost.toLocaleString('pt-BR')}</td>
                      <td className="px-6 py-6">
                        <select 
                          value={record.status} 
                          onChange={(e) => updateStatus(record.id, e.target.value as any)}
                          className={`bg-zinc-950 border border-zinc-700 rounded-lg text-[10px] font-black uppercase tracking-wider p-2 outline-none ${record.status === 'Finalizado' ? 'text-emerald-500 border-emerald-500/30' : 'text-yellow-500 border-yellow-500/30'}`}
                        >
                          <option value="Aguardando">Aguardando</option>
                          <option value="Em Reparo">Em Reparo</option>
                          <option value="Finalizado">Finalizado</option>
                        </select>
                      </td>
                      <td className="px-6 py-6">
                        <button 
                          onClick={() => updatePayment(record.id, record.paymentStatus === 'Pago' ? 'Pendente' : 'Pago')}
                          className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${record.paymentStatus === 'Pago' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/30' : 'bg-red-500/10 text-red-500 border border-red-500/30'}`}
                        >
                          {record.paymentStatus}
                        </button>
                      </td>
                      <td className="px-6 py-6">
                        <button 
                          onClick={() => deleteRecord(record.id)}
                          className="text-zinc-600 hover:text-red-500 transition-colors"
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
