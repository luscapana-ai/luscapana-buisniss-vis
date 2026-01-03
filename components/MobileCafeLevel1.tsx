import React, { useState } from 'react';
import { MobileCafeData } from '../types';
import { generateMobileVanPlan } from '../services/gemini';
import { 
  Truck, Loader2, Zap, MapPin, AlertTriangle, Coffee, Navigation, Sparkles, 
  PoundSterling, TrendingUp, ArrowRight, Layout, Leaf, Gauge
} from 'lucide-react';

interface Props {
  data: MobileCafeData;
  setData: (data: MobileCafeData) => void;
}

const MobileCafeLevel1: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'strategy' | 'financials'>('strategy');

  const handleGenerate = async () => {
    if (!data.concept) return;
    setLoading(true);
    const strategy = await generateMobileVanPlan(
        data.concept, 
        data.vehicleType || 'Vintage Van', 
        data.powerSource || 'LPG/Generator',
        data.tradingPitch || 'Industrial Estate'
    );
    setData({ ...data, strategy });
    setLoading(false);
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

  // Logic checks
  const isZEZCompliant = data.vehicleType === 'Electric TukTuk' || (data.vehicleType === 'Vintage Van' && data.powerSource === 'Lithium/Solar');

  // Cost Estimation Logic
  const getStartupCosts = () => {
      let vehicleCost = 0;
      let retrofitCost = 5000; // Coffee machine, counters
      let licenseCost = 500; // Street trading consent estimate

      switch(data.vehicleType) {
          case 'Vintage Van': 
            vehicleCost = 25000; 
            if(data.powerSource === 'Lithium/Solar') retrofitCost += 8000; // Expensive power system
            break;
          case 'Converted Horsebox': 
            vehicleCost = 5000; 
            retrofitCost += 2000; // Tow bar etc
            break;
          case 'Electric TukTuk': 
            vehicleCost = 12000; 
            break;
          default: vehicleCost = 15000;
      }
      
      return { vehicleCost, retrofitCost, licenseCost, total: vehicleCost + retrofitCost + licenseCost };
  };

  const getDailyCosts = () => {
      const isEco = data.powerSource === 'Lithium/Solar';
      
      // Costs
      const fuelCost = isEco ? 2.50 : 18.00; // Electric charge vs Petrol/LPG/Generator fuel
      const zezCharge = isZEZCompliant ? 0 : 10.00; // Oxford ZEZ daily charge (approx max)
      
      return {
          fuel: fuelCost,
          zez: zezCharge,
          total: fuelCost + zezCharge,
          monthlySavings: ((18 + 10) - 2.50) * 20 // Approx 20 trading days comparison
      };
  };

  const costs = getStartupCosts();
  const daily = getDailyCosts();

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Truck size={200} />
        </div>
        <div className="relative z-10">
           <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Level 1</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Mobile Unit</span>
           </div>
           <h1 className="text-3xl font-bold mb-2">The Luscapana Van</h1>
           <p className="text-emerald-100 text-lg max-w-2xl">
              Agile, low-overhead coffee & hobby delivery. Operate at Oxford Science Park, Cowley Industrial Estates, or private events.
           </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-white rounded-t-xl overflow-hidden">
        <button 
          onClick={() => setActiveTab('strategy')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-all border-b-2 ${activeTab === 'strategy' ? 'border-emerald-500 text-emerald-600 bg-emerald-50/50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
        >
          <Layout size={18}/> Vehicle & Strategy
        </button>
        <button 
          onClick={() => setActiveTab('financials')}
          className={`flex-1 py-4 flex items-center justify-center gap-2 text-sm font-bold transition-all border-b-2 ${activeTab === 'financials' ? 'border-emerald-500 text-emerald-600 bg-emerald-50/50' : 'border-transparent text-slate-500 hover:bg-slate-50'}`}
        >
          <PoundSterling size={18}/> Financials & Growth
        </button>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-b-xl p-6 min-h-[500px]">
        
        {activeTab === 'strategy' && (
            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Truck className="text-emerald-600" size={20}/> Vehicle Selection
                        </h3>
                        <div className="space-y-3">
                            <VehicleCard 
                                title="Vintage Citroen H Van"
                                desc="Iconic look. High maintenance. Diesel (Not ZEZ compliant without retrofit)."
                                selected={data.vehicleType === 'Vintage Van'}
                                onClick={() => setData({ ...data, vehicleType: 'Vintage Van' })}
                            />
                            <VehicleCard 
                                title="Converted Horsebox"
                                desc="Cheap startup. Spacious. Requires towing vehicle."
                                selected={data.vehicleType === 'Converted Horsebox'}
                                onClick={() => setData({ ...data, vehicleType: 'Converted Horsebox' })}
                            />
                            <VehicleCard 
                                title="Electric TukTuk"
                                desc="Zero Emission. Small footprint. Ideal for City Center."
                                selected={data.vehicleType === 'Electric TukTuk'}
                                onClick={() => setData({ ...data, vehicleType: 'Electric TukTuk' })}
                            />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Zap className="text-yellow-500" size={20}/> Power Strategy
                        </h3>
                        <div className="space-y-2 mb-4">
                            <div className="flex items-center gap-2 p-2 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer" onClick={() => setData({...data, powerSource: 'LPG/Generator'})}>
                                <div className={`w-4 h-4 rounded-full border ${data.powerSource === 'LPG/Generator' ? 'bg-emerald-500 border-emerald-600' : 'border-slate-300'}`}></div>
                                <span className="text-sm text-slate-700">LPG & Generator (Noisy)</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 rounded border border-slate-200 hover:bg-slate-50 cursor-pointer" onClick={() => setData({...data, powerSource: 'Lithium/Solar'})}>
                                <div className={`w-4 h-4 rounded-full border ${data.powerSource === 'Lithium/Solar' ? 'bg-emerald-500 border-emerald-600' : 'border-slate-300'}`}></div>
                                <span className="text-sm text-slate-700">Lithium & Solar (Silent)</span>
                            </div>
                        </div>

                        {data.vehicleType && (
                            <div className={`p-3 rounded-lg text-xs font-bold flex items-center gap-2 ${isZEZCompliant ? 'bg-green-100 text-green-700' : 'bg-red-50 text-red-700'}`}>
                                {isZEZCompliant ? <Sparkles size={14}/> : <AlertTriangle size={14}/>}
                                {isZEZCompliant ? "ZEZ Compliant: Free City Access" : "Not ZEZ Compliant: Daily Charge (£10)"}
                            </div>
                        )}
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Coffee className="text-emerald-600" size={20}/> Mobile Concept
                        </h3>
                        <textarea 
                                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none h-24 text-sm resize-none"
                                placeholder="e.g. 'Press Start': Coffee truck visiting game studios..."
                                value={data.concept}
                                onChange={(e) => setData({ ...data, concept: e.target.value })}
                        />
                        <div className="mt-4">
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Target Pitch</label>
                                <select 
                                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                                    value={data.tradingPitch}
                                    onChange={(e) => setData({ ...data, tradingPitch: e.target.value as any })}
                                >
                                    <option value="Industrial Estate">Cowley/Horspath Industrial</option>
                                    <option value="Science Park">Oxford Science Park</option>
                                    <option value="Events Only">Weddings & Festivals</option>
                                </select>
                        </div>
                        <button 
                                onClick={handleGenerate}
                                disabled={loading || !data.concept}
                                className="w-full mt-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-emerald-200"
                            >
                                {loading ? <Loader2 className="animate-spin"/> : <Navigation/>}
                                Plan Route
                            </button>
                    </div>
                </div>

                <div className="lg:col-span-2">
                    {data.strategy ? (
                        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full">
                            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                                <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                                    <Truck size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">Mobile Strategy Guide</h2>
                                    <p className="text-sm text-slate-500">Logistics for {data.tradingPitch}</p>
                                </div>
                            </div>
                            <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                                {renderContent(data.strategy)}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                            <MapPin size={64} className="mb-4 opacity-50" />
                            <h3 className="text-xl font-bold text-slate-600 mb-2">Parked Up</h3>
                            <p className="max-w-md">
                                Define your vehicle, power, and target location to generate a street trading strategy.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        )}

        {activeTab === 'financials' && (
            <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
                <div className="space-y-6">
                    {/* Startup Costs */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <PoundSterling className="text-emerald-600" size={20}/> Estimated Startup Capital
                        </h3>
                        
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                                <div>
                                    <span className="font-bold text-slate-700 block">Vehicle Acquisition</span>
                                    <span className="text-xs text-slate-500">{data.vehicleType || 'Not Selected'}</span>
                                </div>
                                <span className="font-mono font-bold">£{costs.vehicleCost.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                                <div>
                                    <span className="font-bold text-slate-700 block">Fit-out & Power</span>
                                    <span className="text-xs text-slate-500">{data.powerSource || 'Standard'}</span>
                                </div>
                                <span className="font-mono font-bold">£{costs.retrofitCost.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                                <div>
                                    <span className="font-bold text-slate-700 block">Licenses & Stock</span>
                                    <span className="text-xs text-slate-500">Initial Inventory + Council Fees</span>
                                </div>
                                <span className="font-mono font-bold">£{costs.licenseCost.toLocaleString()}</span>
                            </div>
                            
                            <div className="pt-4 border-t border-slate-200 flex justify-between items-center">
                                <span className="text-lg font-bold text-slate-800">Total Investment</span>
                                <span className="text-2xl font-bold text-emerald-600">£{costs.total.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    {/* Operational Costs Simulator */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Gauge className="text-orange-500" size={20}/> Operating Costs Simulator
                        </h3>
                        <p className="text-xs text-slate-500 mb-4">
                            Toggle power sources to see how Oxford's ZEZ and fuel costs affect your daily burn rate.
                        </p>

                        <div className="flex gap-2 mb-6">
                            <button 
                                onClick={() => setData({...data, powerSource: 'LPG/Generator'})}
                                className={`flex-1 py-2 text-sm font-bold rounded border ${data.powerSource === 'LPG/Generator' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-200'}`}
                            >
                                LPG / Generator
                            </button>
                            <button 
                                onClick={() => setData({...data, powerSource: 'Lithium/Solar'})}
                                className={`flex-1 py-2 text-sm font-bold rounded border flex items-center justify-center gap-1 ${data.powerSource === 'Lithium/Solar' ? 'bg-green-600 text-white border-green-600' : 'bg-white text-slate-600 border-slate-200'}`}
                            >
                                <Leaf size={14}/> Lithium / Solar
                            </button>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Energy Cost (Fuel/Charge)</span>
                                <span className="font-mono">£{daily.fuel.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-600">Oxford ZEZ Daily Charge</span>
                                <span className={`font-mono ${daily.zez > 0 ? 'text-red-500 font-bold' : 'text-slate-800'}`}>£{daily.zez.toFixed(2)}</span>
                            </div>
                            <div className="pt-2 border-t border-slate-100 flex justify-between font-bold">
                                <span>Daily Total</span>
                                <span className={data.powerSource === 'Lithium/Solar' ? 'text-green-600' : 'text-slate-800'}>£{daily.total.toFixed(2)}</span>
                            </div>
                        </div>

                        {data.powerSource === 'Lithium/Solar' && (
                            <div className="mt-4 bg-green-50 p-3 rounded-lg border border-green-100 text-xs text-green-800">
                                <strong>Comparison:</strong> You save approx <strong>£{daily.monthlySavings.toLocaleString()}</strong> per month compared to a generator setup in the ZEZ.
                            </div>
                        )}
                         {data.powerSource === 'LPG/Generator' && (
                            <div className="mt-4 bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs text-slate-600">
                                <strong>Note:</strong> While cheaper to setup (£), high daily running costs and noise complaints may limit trading hours.
                            </div>
                        )}
                    </div>
                </div>

                {/* Level Up Strategy */}
                <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex flex-col justify-center h-fit">
                    <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                        <TrendingUp size={20}/> Road to Level 2: The Market Stall
                    </h3>
                    <p className="text-sm text-indigo-800 mb-6 leading-relaxed">
                        The goal of Level 1 is to build cash reserves and brand awareness without paying high rent.
                    </p>
                    
                    <div className="space-y-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100">
                            <h4 className="font-bold text-indigo-700 text-sm mb-1">Financial Target</h4>
                            <p className="text-xs text-slate-600">
                                Save <strong>£3,000</strong> from van profits to purchase a professional gazebo and heavy-duty weights for Gloucester Green.
                            </p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-indigo-100">
                            <h4 className="font-bold text-indigo-700 text-sm mb-1">Operational Bridge</h4>
                            <p className="text-xs text-slate-600">
                                Your van acts as the "stock room" and transport for the market stall. You cannot store goods at the market, so the van is essential for Level 2 logistics.
                            </p>
                        </div>
                        <button className="w-full py-3 flex items-center justify-center gap-2 text-indigo-600 font-bold hover:bg-white rounded-lg transition-colors">
                            Next Level: Gloucester Green <ArrowRight size={16}/>
                        </button>
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

const VehicleCard = ({ title, desc, selected, onClick }: { title: string, desc: string, selected: boolean, onClick: () => void }) => (
    <div 
        onClick={onClick}
        className={`p-4 rounded-lg border cursor-pointer transition-all ${
            selected ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500' : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
        }`}
    >
        <div className="flex justify-between items-center mb-1">
            <span className={`font-bold ${selected ? 'text-emerald-800' : 'text-slate-700'}`}>{title}</span>
            {selected && <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </div>
);

export default MobileCafeLevel1;