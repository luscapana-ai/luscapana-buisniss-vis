import React, { useState } from 'react';
import { Coffee, Trash2, Percent, Sparkles, Loader2, Lightbulb, TrendingUp, AlertTriangle, ArrowRight } from 'lucide-react';
import { BusinessIdentity, MenuProduct } from '../types';
import { generateMenuAudit } from '../services/gemini';

interface Props {
  identity: BusinessIdentity;
  menuItems: MenuProduct[];
  setMenuItems: React.Dispatch<React.SetStateAction<MenuProduct[]>>;
}

const CostAnalysis: React.FC<Props> = ({ identity, menuItems, setMenuItems }) => {
  // State for COGS
  const [menuName, setMenuName] = useState('');
  const [menuPrice, setMenuPrice] = useState('');
  const [menuIngredients, setMenuIngredients] = useState('');
  const [menuLabor, setMenuLabor] = useState('');
  
  // State for AI Audit
  const [auditResult, setAuditResult] = useState<string>('');
  const [loadingAudit, setLoadingAudit] = useState(false);

  // --- Handlers for COGS ---
  const handleAddMenuProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!menuName || !menuPrice) return;
    setMenuItems([...menuItems, {
      id: Date.now().toString(),
      name: menuName,
      sellingPrice: parseFloat(menuPrice),
      ingredientCost: parseFloat(menuIngredients) || 0,
      laborCost: parseFloat(menuLabor) || 0
    }]);
    setMenuName('');
    setMenuPrice('');
    setMenuIngredients('');
    setMenuLabor('');
  };

  const handleRemoveMenuProduct = (id: string) => {
    setMenuItems(menuItems.filter(item => item.id !== id));
  };

  const handleAudit = async () => {
    if (menuItems.length === 0) return;
    setLoadingAudit(true);
    const result = await generateMenuAudit(menuItems, identity.focus);
    setAuditResult(result);
    setLoadingAudit(false);
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('## ')) return <h2 key={index} className="text-xl font-bold text-slate-800 mt-5 mb-2">{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={index} className="text-lg font-semibold text-slate-700 mt-4 mb-2">{line.replace('### ', '')}</h3>;
      if (line.startsWith('**') && line.endsWith('**')) return <p key={index} className="font-bold text-slate-800 my-2">{line.replace(/\*\*/g, '')}</p>;
      if (line.startsWith('- ')) return <li key={index} className="ml-5 list-disc text-slate-600 my-1">{line.replace('- ', '')}</li>;
      return <p key={index} className="text-slate-600 leading-relaxed mb-2">{line}</p>;
    });
  };

  // Metrics
  const avgMargin = menuItems.length > 0 
    ? (menuItems.reduce((acc, item) => {
        const cost = item.ingredientCost + item.laborCost;
        return acc + ((item.sellingPrice - cost) / item.sellingPrice);
      }, 0) / menuItems.length) * 100
    : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2 mb-2">
            <Coffee className="text-orange-600" aria-hidden="true" />
            Menu Strategy & Profitability
        </h2>
        <p className="text-slate-600">
            Model the unit economics for <strong>{identity.focus}</strong>. 
            Use AI to audit your pricing against Oxford competitors.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                  <p className="text-sm font-bold text-slate-500 uppercase">Average Margin</p>
                  <p className={`text-2xl font-bold ${avgMargin >= 70 ? 'text-green-600' : avgMargin >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {avgMargin.toFixed(1)}%
                  </p>
              </div>
              <div className={`p-3 rounded-full ${avgMargin >= 70 ? 'bg-green-100' : 'bg-slate-100'}`}>
                  <Percent size={20} className={avgMargin >= 70 ? 'text-green-600' : 'text-slate-400'} />
              </div>
          </div>
           <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
              <div>
                  <p className="text-sm font-bold text-slate-500 uppercase">Active Items</p>
                  <p className="text-2xl font-bold text-slate-800">{menuItems.length}</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                  <Coffee size={20} className="text-blue-600" />
              </div>
          </div>
          <div className="bg-orange-600 text-white p-5 rounded-xl border border-orange-700 shadow-sm flex flex-col justify-center cursor-pointer hover:bg-orange-700 transition-colors" onClick={handleAudit}>
               <div className="flex items-center gap-2 font-bold mb-1">
                   <Sparkles size={18} /> AI Menu Auditor
               </div>
               <p className="text-orange-100 text-xs">
                   {loadingAudit ? "Analyzing prices..." : "Click to analyze margins & pricing vs local competition."}
               </p>
          </div>
      </div>

      {/* COGS / CAFE PROFITABILITY */}
      <div className="grid lg:grid-cols-3 gap-6">
            {/* Add Product Form */}
            <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                <h3 className="font-bold text-slate-700 mb-4 border-b border-slate-100 pb-2">Add New Item</h3>
                <form onSubmit={handleAddMenuProduct} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Product Name</label>
                        <input 
                            type="text" 
                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                            placeholder="e.g. Specialty Matcha Latte"
                            value={menuName}
                            onChange={e => setMenuName(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Selling Price (£)</label>
                        <input 
                            type="number" 
                            step="0.01"
                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                            placeholder="0.00"
                            value={menuPrice}
                            onChange={e => setMenuPrice(e.target.value)}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Ingredients (£)</label>
                            <input 
                                type="number" 
                                step="0.01"
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                placeholder="0.00"
                                value={menuIngredients}
                                onChange={e => setMenuIngredients(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Direct Labor (£)</label>
                            <input 
                                type="number" 
                                step="0.01"
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                placeholder="0.00"
                                value={menuLabor}
                                onChange={e => setMenuLabor(e.target.value)}
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-slate-800 text-white font-bold py-3 rounded-lg hover:bg-slate-700 transition-colors shadow-lg shadow-slate-200">
                        Add to Menu
                    </button>
                </form>
            </div>

            {/* COGS Table */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col min-h-[400px]">
                <div className="overflow-x-auto flex-1">
                    <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-500 uppercase font-semibold">
                            <tr>
                                <th className="p-4">Product</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Unit Cost</th>
                                <th className="p-4">Net Profit</th>
                                <th className="p-4">Margin %</th>
                                <th className="p-4 w-10"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {menuItems.map(item => {
                                const totalCost = item.ingredientCost + item.laborCost;
                                const profit = item.sellingPrice - totalCost;
                                const margin = item.sellingPrice > 0 ? (profit / item.sellingPrice) * 100 : 0;
                                const isHealthy = margin >= 70;
                                const isOk = margin >= 50 && margin < 70;

                                return (
                                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="p-4 font-bold text-slate-800">{item.name}</td>
                                        <td className="p-4">£{item.sellingPrice.toFixed(2)}</td>
                                        <td className="p-4 text-slate-500">
                                            £{totalCost.toFixed(2)}
                                            <span className="block text-[10px] text-slate-400 uppercase tracking-wide">
                                                Mat: {item.ingredientCost.toFixed(2)} / Lab: {item.laborCost.toFixed(2)}
                                            </span>
                                        </td>
                                        <td className={`p-4 font-bold ${profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            £{profit.toFixed(2)}
                                        </td>
                                        <td className="p-4">
                                            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                                                isHealthy ? 'bg-green-100 text-green-700' : 
                                                isOk ? 'bg-yellow-100 text-yellow-700' : 
                                                'bg-red-100 text-red-700'
                                            }`}>
                                                {margin.toFixed(1)}%
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <button 
                                                onClick={() => handleRemoveMenuProduct(item.id)}
                                                className="text-slate-300 hover:text-red-500 transition-colors"
                                                aria-label={`Remove ${item.name}`}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                            {menuItems.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-12 text-center text-slate-400">
                                        <Coffee size={48} className="mx-auto mb-4 opacity-20" />
                                        <p className="font-medium">Menu model is empty.</p>
                                        <p className="text-sm">Add items on the left to calculate profitability.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
      </div>

      {/* AI & STRATEGY SECTION */}
      <div className="grid lg:grid-cols-2 gap-8">
          
          {/* AI Output Area */}
          <div className="bg-gradient-to-br from-indigo-50 to-white rounded-xl shadow-sm border border-indigo-100 p-8">
              <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                      {loadingAudit ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />}
                  </div>
                  <div>
                      <h3 className="text-xl font-bold text-slate-800">Menu Intelligence</h3>
                      <p className="text-sm text-slate-500">AI-Powered Audit & Recommendations</p>
                  </div>
              </div>

              {auditResult ? (
                  <div className="prose prose-indigo prose-sm max-w-none">
                      {renderContent(auditResult)}
                  </div>
              ) : (
                  <div className="text-center py-8 text-slate-400">
                      <p className="mb-4">No audit generated yet.</p>
                      <button 
                        onClick={handleAudit} 
                        disabled={loadingAudit || menuItems.length === 0}
                        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-colors disabled:opacity-50"
                      >
                          Run Audit
                      </button>
                  </div>
              )}
          </div>

          {/* Static Strategy Tips */}
          <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Lightbulb className="text-yellow-500" size={20}/> Strategic Pricing Tactics
              </h3>
              
              <StrategyCard 
                title="The Decoy Effect" 
                desc="Don't just offer 'Coffee'. Offer Small (£3.20), Medium (£3.80), and Large (£4.00). Most will choose Large because it looks like a deal vs Medium." 
              />
              <StrategyCard 
                title="The Golden Triangle" 
                desc="Eyes naturally scan the middle, then top-right, then top-left. Place your highest margin items (e.g., Daily Specials) in these hotspots on the physical menu." 
              />
              <StrategyCard 
                title="Bundle Economics" 
                desc="Pair a high-margin item (Soda/Tea) with a lower margin item (Sandwich). 'Meal Deal £8' feels like value but guarantees you sell the drink." 
              />
              <StrategyCard 
                title="Currency Sign Perception" 
                desc="Remove the '£' sign on stylish menus (just '3.5' instead of '£3.50'). Research shows removing currency symbols reduces the 'pain of paying'." 
              />
          </div>
      </div>

    </div>
  );
};

const StrategyCard = ({ title, desc }: { title: string, desc: string }) => (
    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
        <h4 className="font-bold text-slate-800 mb-1 flex justify-between items-center">
            {title}
            <ArrowRight size={14} className="text-slate-300" />
        </h4>
        <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
    </div>
);

export default CostAnalysis;