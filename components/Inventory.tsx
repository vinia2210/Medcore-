import React, { useState } from 'react';
import { MOCK_INVENTORY } from '../constants';
import { InventoryItem, ForecastResult, Role } from '../types';
import { generateDemandForecast } from '../services/geminiService';
import { Package, TrendingUp, AlertTriangle, Loader2, ArrowRight } from 'lucide-react';

interface Props {
  userRole: Role;
}

const Inventory: React.FC<Props> = ({ userRole }) => {
  const [forecast, setForecast] = useState<ForecastResult[] | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRunForecast = async () => {
    setLoading(true);
    const results = await generateDemandForecast(MOCK_INVENTORY);
    setForecast(results);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Package className="h-5 w-5 text-medical-600" />
              Pharmacy & Inventory
            </h2>
            <p className="text-sm text-slate-500">Track stock levels, expiry dates, and procurement.</p>
          </div>
          
          {userRole !== Role.DOCTOR && (
            <button 
              onClick={handleRunForecast}
              disabled={loading}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <TrendingUp className="h-4 w-4" />}
              AI Demand Forecast
            </button>
          )}
        </div>

        {/* AI Forecast Section */}
        {forecast && (
          <div className="mb-8 p-4 bg-indigo-50 border border-indigo-100 rounded-lg animate-fade-in">
             <h3 className="text-sm font-bold text-indigo-900 uppercase tracking-wide mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" /> AI Analysis Results
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {forecast.map((item, idx) => (
                  <div key={idx} className={`p-3 rounded-md border shadow-sm ${
                    item.riskLevel === 'Critical' ? 'bg-red-50 border-red-200' : 
                    item.riskLevel === 'High' ? 'bg-orange-50 border-orange-200' : 'bg-white border-indigo-100'
                  }`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-bold text-slate-800">{item.itemName}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        item.riskLevel === 'Critical' ? 'bg-red-100 text-red-700' : 
                        item.riskLevel === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                      }`}>{item.riskLevel} Risk</span>
                    </div>
                    <p className="text-xs text-slate-600 mb-2 leading-relaxed">{item.reasoning}</p>
                    <div className="text-sm font-bold text-indigo-700 flex items-center gap-1">
                      Order Rec: {item.recommendedOrder} units <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                ))}
             </div>
          </div>
        )}

        {/* Inventory Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-semibold uppercase text-xs">
              <tr>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Stock Level</th>
                <th className="px-6 py-4">Unit Price</th>
                <th className="px-6 py-4">Expiry Date</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_INVENTORY.map((item) => {
                const isLowStock = item.stock < 100;
                const isExpired = new Date(item.expiryDate) < new Date();
                
                return (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{item.name}</td>
                    <td className="px-6 py-4">{item.category}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {item.stock} {item.unit}
                        {isLowStock && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                      </div>
                    </td>
                    <td className="px-6 py-4">${item.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-slate-700">{item.expiryDate}</td>
                    <td className="px-6 py-4">
                      {isExpired ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                          Expired
                        </span>
                      ) : isLowStock ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                          Low Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          In Stock
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;