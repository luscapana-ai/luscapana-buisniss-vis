import React, { useState } from 'react';
import { MarketStallData } from '../types';
import { generateMarketStallPlan, generateDynamicPricingStrategy } from '../services/gemini';
import { 
  Store, Loader2, Sparkles, AlertCircle, MapPin, 
  PoundSterling, Utensils, Layout, Calculator, 
  CloudRain, Sun, Wind, Coins, ClipboardList, TrendingUp, ArrowRight, Tag, BarChart3, ShoppingBag
} from 'lucide-react';

interface Props {
  data: MarketStallData;
  setData: (data: MarketStallData) => void;
}

const MarketStallLevel2: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'strategy' | 'financials' | 'logistics'>('strategy');
  const [weatherCondition, setWeatherCondition] = useState<'rain' | 'sun' | 'wind' | null>(null);
  
  // Pricing Engine State
  const [trafficCondition, setTrafficCondition] = useState('Sunny Saturday (High Footfall)');
  const [pricingAdvice, setPricingAdvice] = useState('');
  const [loadingPricing, setLoadingPricing] = useState(false);

  const handleGenerate = async () => {
    if (!data.concept) return;
    setLoading(true);
    const strategy = await generateMarketStallPlan(data.concept, data.layout || 'Front Counter');
    setData({ ...data, strategy });
    setLoading(false);
  };

  const handlePricingAnalysis = async () => {
      if (!data.concept || !data.avgItemPrice) return;
      setLoadingPricing(true);
      const advice = await generateDynamicPricingStrategy(data.concept, data.avgItemPrice, trafficCondition);
      setPricingAdvice(advice);
      setLoadingPricing(false);
  };

  // Financial Helpers
  const dailyTotalCosts = (data.pitchFee || 0); 
  const marginPerItem = (data.avgItemPrice || 0) - (data.avgItemCost || 0);
  const breakevenUnits = marginPerItem > 0 ? Math.ceil(dailyTotalCosts / marginPerItem) : 0;

  // Startup Costs
  const startupCosts = {
      gazebo: 1500, // Heavy duty with weights
      branding: 500, // Banners, boards
      insurance: 250, // Liability
      equipment: 1000, // Tables, chafing dishes or retail racks
      total: 3250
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

  const getLayoutDesc = (type: string) => {
      const isFood = data.primaryFocus === 'Food';
      
      if (type === 'Front Counter') {
          return isFood 
            ? "ESSENTIAL for hygiene. Creates a barrier between customers and hot food. Fast throughput for grab-and-go." 
            : "Good for security but creates a barrier. Discourages browsing. Only use for high-value items kept under glass.";
      }
      if (type === 'Walk-in') {
          return isFood 
            ? "Not recommended for hot food (safety risk). Acceptable for pre-packaged goods like jars/sauces." 
            : "IDEAL for retail. Creates a 'shop' feel. Increases dwell time and impulse buys as customers step inside.";
      }
      if (type === 'L-Shape') {
          return isFood 
            ? "Great hybrid. Cook on the side leg (theater), serve on the front leg. Maximizes visible counter space." 
            : "High visibility. Good for interactive demos (e.g. board games) on the side table while selling from the front.";
      }
      return "";
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Store size={200} />
        </div>
        <div className="relative z-10">
           <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Level 2</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Gloucester Green</span>
           </div>
           <h1 className="text-3xl font-bold mb-2">Market Stall Expansion</h1>
           <p className="text-orange-100 text-lg max-w-2xl">
              Take Luscapana to the streets. A complete toolkit for operating at Oxford's busiest open-air market.
           </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 bg-white rounded-t-xl overflow-hidden">
        <TabButton 
          active={activeTab === 'strategy'} 
          onClick={() => setActiveTab('strategy')} 
          icon={<Layout size={18}/>} 
          label="Concept & Layout" 
        />
        <TabButton 
          active={activeTab === 'financials'} 
          onClick={() => setActiveTab('financials')} 
          icon={<Calculator size={18}/>} 
          label="Finance & Pricing" 
        />
        <TabButton 
          active={activeTab === 'logistics'} 
          onClick={() => setActiveTab('logistics')} 
          icon={<ClipboardList size={18}/>} 
          label="Logistics & Weather" 
        />
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-b-xl p-6 min-h-[500px]">
        
        {/* TAB 1: STRATEGY & LAYOUT */}
        {activeTab === 'strategy' && (
          <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <Utensils className="text-orange-500" size={20}/> Stall Focus
                    </h3>
                    <div className="flex gap-2 mb-4">
                        <button 
                            onClick={() => setData({...data, primaryFocus: 'Food'})}
                            className={`flex-1 py-2 text-sm font-bold rounded-lg border transition-all ${data.primaryFocus === 'Food' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-white border-slate-200 text-slate-500'}`}
                        >
                            Street Food
                        </button>
                        <button 
                            onClick={() => setData({...data, primaryFocus: 'Retail'})}
                            className={`flex-1 py-2 text-sm font-bold rounded-lg border transition-all ${data.primaryFocus === 'Retail' ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 text-slate-500'}`}
                        >
                            Retail / Hobby
                        </button>
                    </div>
                    <textarea 
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none h-32 text-sm resize-none"
                      placeholder="e.g. 'Luscapana On-the-Go': Hot Bento Boxes & Mini Bonsai Kits."
                      value={data.concept}
                      onChange={(e) => setData({ ...data, concept: e.target.value })}
                    />
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <Layout className="text-indigo-500" size={20}/> Optimal Layout
                    </h3>
                    <p className="text-xs text-slate-500 mb-4">Recommendations tailored for <strong>{data.primaryFocus || 'Generic'}</strong> stalls.</p>
                    <div className="space-y-3">
                       <LayoutCard 
                          title="Front Counter" 
                          desc={getLayoutDesc('Front Counter')}
                          selected={data.layout === 'Front Counter'}
                          onClick={() => setData({ ...data, layout: 'Front Counter' })}
                       />
                       <LayoutCard 
                          title="Walk-in (U-Shape)" 
                          desc={getLayoutDesc('Walk-in')}
                          selected={data.layout === 'Walk-in'}
                          onClick={() => setData({ ...data, layout: 'Walk-in' })}
                       />
                       <LayoutCard 
                          title="L-Shape (Corner)" 
                          desc={getLayoutDesc('L-Shape')}
                          selected={data.layout === 'L-Shape'}
                          onClick={() => setData({ ...data, layout: 'L-Shape' })}
                       />
                    </div>
                </div>

                <button 
                  onClick={handleGenerate}
                  disabled={loading || !data.concept}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-orange-200"
                >
                  {loading ? <Loader2 className="animate-spin"/> : <Sparkles/>}
                  Generate Launch Plan
                </button>
            </div>

            <div className="lg:col-span-2">
                {data.strategy ? (
                   <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full">
                      <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                          <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                              <Store size={24} />
                          </div>
                          <div>
                              <h2 className="text-xl font-bold text-slate-800">Operational Strategy</h2>
                              <p className="text-sm text-slate-500">Based on {data.layout} layout for {data.primaryFocus}</p>
                          </div>
                      </div>
                      <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                          {renderContent(data.strategy)}
                      </div>
                   </div>
                ) : (
                    <EmptyState 
                      icon={<Layout size={48} />} 
                      title="Design Your Stall" 
                      text="Select a layout configuration and define your concept to generate a specific merchandising and operational plan."
                    />
                )}
            </div>
          </div>
        )}

        {/* TAB 2: FINANCIALS */}
        {activeTab === 'financials' && (
           <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
              <div className="space-y-6">
                 {/* Unit Economics */}
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                       <PoundSterling className="text-emerald-600" size={20}/> Daily Economics
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <InputGroup 
                          label="Pitch Fee (£)" 
                          value={data.pitchFee} 
                          onChange={(v) => setData({ ...data, pitchFee: v })} 
                          placeholder="e.g. 50"
                        />
                        <InputGroup 
                          label="Avg Item Price (£)" 
                          value={data.avgItemPrice} 
                          onChange={(v) => setData({ ...data, avgItemPrice: v })} 
                          placeholder="e.g. 8.50"
                        />
                        <InputGroup 
                          label="Avg Item Cost (£)" 
                          value={data.avgItemCost} 
                          onChange={(v) => setData({ ...data, avgItemCost: v })} 
                          placeholder="e.g. 2.50"
                        />
                    </div>

                    <div className="bg-slate-50 rounded-lg p-4 border border-slate-200 flex justify-between items-center">
                        <div>
                            <p className="text-xs font-bold text-slate-500 uppercase mb-1">Breakeven Volume</p>
                            <span className="text-2xl font-bold text-orange-600">{breakevenUnits} units</span>
                        </div>
                        <div className="text-right">
                            <p className="text-xs font-bold text-slate-500 uppercase mb-1">Margin</p>
                            <span className="text-2xl font-bold text-emerald-600">£{marginPerItem.toFixed(2)}</span>
                        </div>
                    </div>
                 </div>

                 {/* Pricing Engine */}
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                       <BarChart3 className="text-purple-600" size={20}/> Dynamic Pricing Engine
                    </h3>
                    <p className="text-xs text-slate-500 mb-4">
                        Get AI advice on how to adjust your pricing strategy based on the specific market day conditions.
                    </p>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Market Scenario</label>
                            <select 
                                className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                                value={trafficCondition}
                                onChange={(e) => setTrafficCondition(e.target.value)}
                            >
                                <option>Sunny Saturday (High Footfall, Tourists)</option>
                                <option>Rainy Wednesday (Low Footfall, Locals)</option>
                                <option>Thursday Market (Student/Mix)</option>
                                <option>Food Festival (High Competition)</option>
                                <option>Christmas Market (Peak Demand)</option>
                            </select>
                        </div>
                        
                        <button 
                            onClick={handlePricingAnalysis}
                            disabled={loadingPricing || !data.avgItemPrice}
                            className="w-full bg-purple-600 text-white font-bold py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loadingPricing ? <Loader2 className="animate-spin" size={16}/> : <Tag size={16}/>}
                            Analyze Strategy
                        </button>

                        {pricingAdvice && (
                            <div className="bg-purple-50 border border-purple-100 rounded-lg p-4 mt-4 animate-fade-in">
                                <div className="prose prose-purple prose-sm max-w-none">
                                    {renderContent(pricingAdvice)}
                                </div>
                            </div>
                        )}
                    </div>
                 </div>
              </div>

              {/* Startup CapEx & Growth */}
              <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                       <Coins className="text-yellow-500" size={20}/> Stall Setup Cost
                    </h3>
                    <ul className="text-sm space-y-3">
                        <li className="flex justify-between border-b border-slate-100 pb-2">
                            <span>Heavy Duty Gazebo (3x3m) + Weights</span> 
                            <span className="font-mono">£{startupCosts.gazebo}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-100 pb-2">
                            <span>Branding (Banners/Flags)</span> 
                            <span className="font-mono">£{startupCosts.branding}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-100 pb-2">
                            <span>Tables & Display Equip.</span> 
                            <span className="font-mono">£{startupCosts.equipment}</span>
                        </li>
                        <li className="flex justify-between border-b border-slate-100 pb-2">
                            <span>Insurance & License</span> 
                            <span className="font-mono">£{startupCosts.insurance}</span>
                        </li>
                        <li className="flex justify-between pt-2">
                            <span className="font-bold text-slate-800">Total Capital Required</span> 
                            <span className="font-mono font-bold text-orange-600">£{startupCosts.total}</span>
                        </li>
                    </ul>
                 </div>

                 <div className="bg-cyan-50 p-8 rounded-xl shadow-sm border border-cyan-100 flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-cyan-900 mb-2 flex items-center gap-2">
                        <TrendingUp size={24}/> Road to Level 3: The Boat
                    </h3>
                    <p className="text-cyan-800 text-sm mb-6 leading-relaxed">
                        Level 2 is about validating your product with high footfall. Level 3 is about creating a destination.
                    </p>

                    <div className="space-y-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-cyan-100">
                            <h4 className="font-bold text-cyan-700 text-sm mb-1">Financial Target</h4>
                            <p className="text-xs text-slate-600">
                                You need approximately <strong>£40,000 - £60,000</strong> to buy and refit a decent narrowboat. Use market profits to save for the deposit.
                            </p>
                        </div>
                        <button className="w-full py-3 flex items-center justify-center gap-2 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-700 transition-colors shadow-lg shadow-cyan-200">
                            Next Level: Mobile Boat Cafe <ArrowRight size={16}/>
                        </button>
                    </div>
                 </div>
              </div>
           </div>
        )}

        {/* TAB 3: LOGISTICS & WEATHER */}
        {activeTab === 'logistics' && (
           <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
              <div className="space-y-6">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                     <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                       <CloudRain className="text-blue-500" size={20}/> Weather Contingency
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">Oxford weather is unpredictable. Select a condition for advice:</p>
                    
                    <div className="flex gap-2 mb-4">
                        <button 
                            onClick={() => setWeatherCondition('rain')}
                            className={`flex-1 p-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 ${weatherCondition === 'rain' ? 'bg-blue-50 border-blue-200 text-blue-700' : 'hover:bg-slate-50'}`}
                        >
                            <CloudRain size={20}/> Rain
                        </button>
                        <button 
                            onClick={() => setWeatherCondition('wind')}
                            className={`flex-1 p-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 ${weatherCondition === 'wind' ? 'bg-slate-100 border-slate-300 text-slate-700' : 'hover:bg-slate-50'}`}
                        >
                            <Wind size={20}/> Wind
                        </button>
                        <button 
                            onClick={() => setWeatherCondition('sun')}
                            className={`flex-1 p-3 rounded-lg border text-sm font-bold flex flex-col items-center gap-1 ${weatherCondition === 'sun' ? 'bg-orange-50 border-orange-200 text-orange-700' : 'hover:bg-slate-50'}`}
                        >
                            <Sun size={20}/> Heat
                        </button>
                    </div>

                    {weatherCondition && (
                        <div className="bg-slate-50 p-4 rounded-lg text-sm text-slate-700 border-l-4 border-slate-400">
                            {weatherCondition === 'rain' && "Use clear PVC side sheets to protect stock but keep visibility. Raise all electricals off the ground. Ensure roof canvas is taut to prevent pooling."}
                            {weatherCondition === 'wind' && "Leg weights are mandatory (min 15kg per leg). Remove side sheets to reduce wind resistance (create a tunnel). Zip tie to neighbors if allowed."}
                            {weatherCondition === 'sun' && "Stock management is key. Chocolate/Wax will melt. Use cool boxes for drinks. Create shade for staff. High footfall expected!"}
                        </div>
                    )}
                 </div>

                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                       <MapPin className="text-red-500" size={20}/> Logistics
                    </h3>
                    <ul className="space-y-4 text-sm">
                        <li className="flex gap-3">
                            <span className="font-bold w-24 flex-shrink-0">Arrival</span>
                            <span className="text-slate-600">Vehicles allowed on square 06:00 - 08:30 only. Must be off-site after.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold w-24 flex-shrink-0">Parking</span>
                            <span className="text-slate-600">No parking on site. Nearest is Worcester Street Car Park (expensive) or P&R.</span>
                        </li>
                        <li className="flex gap-3">
                            <span className="font-bold w-24 flex-shrink-0">Power</span>
                            <span className="text-slate-600">No generators allowed usually. Silent battery packs recommended.</span>
                        </li>
                    </ul>
                 </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-fit">
                   <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <AlertCircle className="text-red-500" size={20}/> Trader Checklist
                  </h3>
                  <div className="space-y-3">
                     {[
                        "Public Liability Insurance (£5m)",
                        "Gas Safety Cert (if cooking)",
                        "Food Hygiene Rating Sticker",
                        "Hand Wash Station (Hot water)",
                        "Fire Blanket & Extinguisher",
                        "First Aid Kit",
                        "Price List / Menu Board",
                        "Card Reader (Charged)"
                     ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded cursor-pointer group">
                           <div className="w-5 h-5 rounded border-2 border-slate-300 group-hover:border-orange-500"></div>
                           <span className="text-sm text-slate-600 group-hover:text-slate-900">{item}</span>
                        </div>
                     ))}
                  </div>
               </div>
           </div>
        )}

      </div>
    </div>
  );
};

// UI Helpers

const TabButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-all border-b-2 ${
      active ? 'border-orange-500 text-orange-600 bg-orange-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
    }`}
  >
    {icon} {label}
  </button>
);

const LayoutCard = ({ title, desc, selected, onClick }: { title: string, desc: string, selected: boolean, onClick: () => void }) => (
    <div 
        onClick={onClick}
        className={`p-4 rounded-lg border cursor-pointer transition-all ${
            selected ? 'border-orange-500 bg-orange-50 ring-1 ring-orange-500' : 'border-slate-200 hover:border-orange-300 hover:bg-slate-50'
        }`}
    >
        <div className="flex justify-between items-center mb-1">
            <span className={`font-bold ${selected ? 'text-orange-800' : 'text-slate-700'}`}>{title}</span>
            {selected && <div className="w-3 h-3 bg-orange-500 rounded-full"></div>}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
);

const InputGroup = ({ label, value, onChange, placeholder }: { label: string, value: number, onChange: (v: number) => void, placeholder: string }) => (
    <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{label}</label>
        <input 
            type="number"
            step="0.01"
            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 outline-none"
            placeholder={placeholder}
            value={value || ''}
            onChange={(e) => onChange(parseFloat(e.target.value))}
        />
    </div>
);

const EmptyState = ({ icon, title, text }: { icon: React.ReactNode, title: string, text: string }) => (
    <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
        <div className="mb-4 opacity-50 text-slate-400">{icon}</div>
        <h3 className="text-xl font-bold text-slate-600 mb-2">{title}</h3>
        <p className="max-w-md">{text}</p>
    </div>
);

export default MarketStallLevel2;