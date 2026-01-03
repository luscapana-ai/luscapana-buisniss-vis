import React, { useState } from 'react';
import { MerchData, BusinessIdentity, MerchItem } from '../types';
import { generateMerchConcepts } from '../services/gemini';
import { 
  ShoppingBag, Loader2, Sparkles, Tag, Plus, Trash2, 
  Shirt, Coffee, Percent, Camera, Palette
} from 'lucide-react';

interface Props {
  data: MerchData;
  setData: (data: MerchData) => void;
  identity: BusinessIdentity;
}

const MerchStore: React.FC<Props> = ({ data, setData, identity }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'concepts' | 'inventory'>('concepts');
  
  // Inventory State
  const [newItemName, setNewItemName] = useState('');
  const [newItemType, setNewItemType] = useState<MerchItem['type']>('Apparel');
  const [newItemCost, setNewItemCost] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');

  const handleGenerate = async () => {
    if (!data.collectionTheme) return;
    setLoading(true);
    const concepts = await generateMerchConcepts(identity.focus, data.collectionTheme);
    setData({ ...data, aiConcepts: concepts });
    setLoading(false);
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName || !newItemPrice) return;
    
    const newItem: MerchItem = {
      id: Date.now().toString(),
      name: newItemName,
      type: newItemType,
      cost: parseFloat(newItemCost) || 0,
      price: parseFloat(newItemPrice),
      designNotes: ''
    };

    setData({
      ...data,
      items: [...data.items, newItem]
    });

    setNewItemName('');
    setNewItemCost('');
    setNewItemPrice('');
  };

  const handleRemoveItem = (id: string) => {
    setData({
      ...data,
      items: data.items.filter(i => i.id !== id)
    });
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

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-fuchsia-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <ShoppingBag size={200} />
        </div>
        <div className="relative z-10">
           <h1 className="text-3xl font-bold mb-2">Luscapana Merchandise</h1>
           <p className="text-fuchsia-100 text-lg max-w-2xl">
              Design and price branded gear. From tote bags for the market stall to hoodies for the boat crew.
           </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-white rounded-t-xl overflow-hidden">
        <button 
          onClick={() => setActiveTab('concepts')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-all border-b-2 ${activeTab === 'concepts' ? 'border-fuchsia-500 text-fuchsia-600 bg-fuchsia-50/50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
        >
          <Sparkles size={18}/> Design Studio
        </button>
        <button 
          onClick={() => setActiveTab('inventory')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-all border-b-2 ${activeTab === 'inventory' ? 'border-fuchsia-500 text-fuchsia-600 bg-fuchsia-50/50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
        >
          <Tag size={18}/> Calculator & Catalog
        </button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-b-xl p-6 min-h-[500px]">
        
        {/* TAB 1: CONCEPTS */}
        {activeTab === 'concepts' && (
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Palette className="text-fuchsia-600" size={20}/> Collection Theme
                        </h3>
                        <p className="text-sm text-slate-500 mb-4">Define a vibe for your next drop (e.g. "Summer in Jericho" or "Retro Arcade").</p>
                        <textarea 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-fuchsia-500 outline-none h-24 text-sm resize-none"
                            placeholder="e.g. Minimalist line art inspired by Oxford architecture..."
                            value={data.collectionTheme}
                            onChange={(e) => setData({ ...data, collectionTheme: e.target.value })}
                        />
                        <button 
                            onClick={handleGenerate}
                            disabled={loading || !data.collectionTheme}
                            className="w-full mt-4 bg-fuchsia-700 hover:bg-fuchsia-800 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-fuchsia-200"
                        >
                            {loading ? <Loader2 className="animate-spin"/> : <Sparkles/>}
                            Generate Ideas
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    {data.aiConcepts ? (
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                                <div className="bg-fuchsia-100 p-2 rounded-lg text-fuchsia-600">
                                    <ShoppingBag size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Concept Board</h2>
                                    <p className="text-sm text-slate-500">Theme: {data.collectionTheme}</p>
                                </div>
                            </div>
                            <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                                {renderContent(data.aiConcepts)}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                            <Camera size={64} className="mb-4 opacity-50" />
                            <h3 className="text-xl font-bold text-slate-600 mb-2">Blank Canvas</h3>
                            <p className="max-w-md">
                                Enter a theme to get AI-generated merchandise ideas, slogans, and graphic concepts tailored to your brand.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        )}

        {/* TAB 2: INVENTORY */}
        {activeTab === 'inventory' && (
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Add Item Form */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                    <h3 className="font-bold text-slate-800 mb-4 border-b border-slate-100 pb-2">Add Product</h3>
                    <form onSubmit={handleAddItem} className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Product Name</label>
                            <input 
                                type="text" 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-fuchsia-500 outline-none"
                                placeholder="e.g. Classic Logo Tee"
                                value={newItemName}
                                onChange={e => setNewItemName(e.target.value)}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Type</label>
                            <select 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-fuchsia-500 outline-none"
                                value={newItemType}
                                onChange={e => setNewItemType(e.target.value as any)}
                            >
                                <option value="Apparel">Apparel (Tee, Hoodie)</option>
                                <option value="Accessory">Accessory (Cap, Pin)</option>
                                <option value="Homeware">Homeware (Mug, Bottle)</option>
                            </select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Unit Cost (£)</label>
                                <input 
                                    type="number" 
                                    step="0.01"
                                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-fuchsia-500 outline-none"
                                    placeholder="5.00"
                                    value={newItemCost}
                                    onChange={e => setNewItemCost(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Retail Price (£)</label>
                                <input 
                                    type="number" 
                                    step="0.01"
                                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-fuchsia-500 outline-none"
                                    placeholder="20.00"
                                    value={newItemPrice}
                                    onChange={e => setNewItemPrice(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="w-full bg-slate-800 text-white font-bold py-3 rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center gap-2">
                            <Plus size={16}/> Add to Catalog
                        </button>
                    </form>
                </div>

                {/* Table */}
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col min-h-[400px]">
                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left text-sm text-slate-600">
                            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold">
                                <tr>
                                    <th className="p-4">Item</th>
                                    <th className="p-4">Type</th>
                                    <th className="p-4">Cost</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Margin</th>
                                    <th className="p-4 w-10"></th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {data.items.map(item => {
                                    const profit = item.price - item.cost;
                                    const margin = item.price > 0 ? (profit / item.price) * 100 : 0;
                                    
                                    return (
                                        <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="p-4 font-bold text-slate-800 flex items-center gap-2">
                                                {item.type === 'Apparel' ? <Shirt size={16} className="text-indigo-400"/> : 
                                                 item.type === 'Homeware' ? <Coffee size={16} className="text-orange-400"/> : 
                                                 <Tag size={16} className="text-emerald-400"/>}
                                                {item.name}
                                            </td>
                                            <td className="p-4">{item.type}</td>
                                            <td className="p-4">£{item.cost.toFixed(2)}</td>
                                            <td className="p-4 font-bold">£{item.price.toFixed(2)}</td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                                                    margin >= 60 ? 'bg-green-100 text-green-700' : 
                                                    margin >= 40 ? 'bg-yellow-100 text-yellow-700' : 
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                    {margin.toFixed(0)}%
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <button 
                                                    onClick={() => handleRemoveItem(item.id)}
                                                    className="text-slate-300 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                                {data.items.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="p-12 text-center text-slate-400">
                                            <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
                                            <p>No merchandise added yet.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

export default MerchStore;