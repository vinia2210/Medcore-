import React, { useState } from 'react';
import { MOCK_FINANCIALS, MOCK_INVOICES } from '../constants';
import { generateFinancialSummary } from '../services/geminiService';
import { DollarSign, PieChart, FileText, Sparkles, Loader2 } from 'lucide-react';

const Financials: React.FC = () => {
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const pendingClaimsTotal = MOCK_INVOICES
    .filter(inv => inv.status === 'Insurance Claim')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const handleGenerateSummary = async () => {
    setLoading(true);
    const result = await generateFinancialSummary(MOCK_FINANCIALS, pendingClaimsTotal);
    setSummary(result);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg text-green-600">
              <DollarSign className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Total Revenue (YTD)</p>
              <h3 className="text-2xl font-bold text-slate-900">$252,000</h3>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Pending Insurance</p>
              <h3 className="text-2xl font-bold text-slate-900">${pendingClaimsTotal.toLocaleString()}</h3>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg text-purple-600">
              <PieChart className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-500 font-medium">Net Profit Margin</p>
              <h3 className="text-2xl font-bold text-slate-900">32%</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Financial Table */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-center mb-6">
             <h2 className="text-lg font-bold text-slate-800">Monthly Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                <tr>
                  <th className="px-4 py-3">Month</th>
                  <th className="px-4 py-3">Revenue</th>
                  <th className="px-4 py-3">Expenses</th>
                  <th className="px-4 py-3">Profit</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_FINANCIALS.map((metric, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-medium text-slate-900">{metric.month}</td>
                    <td className="px-4 py-3 text-green-600">+${metric.revenue.toLocaleString()}</td>
                    <td className="px-4 py-3 text-red-500">-${metric.expenses.toLocaleString()}</td>
                    <td className="px-4 py-3 font-bold text-slate-800">${metric.profit.toLocaleString()}</td>
                    <td className="px-4 py-3">
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Healthy</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Executive Summary Panel */}
        <div className="bg-slate-900 rounded-xl shadow-lg border border-slate-800 p-6 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-indigo-400" />
              <h2 className="text-lg font-bold">AI Executive Summary</h2>
            </div>
            
            <p className="text-slate-400 text-sm mb-6">
              Generate a natural language summary of the financial health for the board meeting.
            </p>

            {!summary ? (
              <button 
                onClick={handleGenerateSummary}
                disabled={loading}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-lg font-medium text-sm transition-all flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Analyzing Financials...
                  </>
                ) : (
                  'Generate Report'
                )}
              </button>
            ) : (
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 animate-fade-in">
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{summary}</p>
                <button 
                  onClick={() => setSummary('')}
                  className="mt-4 text-xs text-indigo-400 hover:text-indigo-300 underline"
                >
                  Generate New
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Invoices */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Recent Invoices</h2>
        </div>
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-700 font-semibold uppercase text-xs">
            <tr>
              <th className="px-6 py-3">Invoice ID</th>
              <th className="px-6 py-3">Patient</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_INVOICES.map((inv) => (
              <tr key={inv.id}>
                <td className="px-6 py-3 font-medium text-slate-900">{inv.id}</td>
                <td className="px-6 py-3">{inv.patientName}</td>
                <td className="px-6 py-3">{inv.date}</td>
                <td className="px-6 py-3 font-medium">${inv.amount.toFixed(2)}</td>
                <td className="px-6 py-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${inv.status === 'Paid' ? 'bg-green-100 text-green-800' : 
                      inv.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 
                      'bg-blue-100 text-blue-800'}`}>
                    {inv.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Financials;