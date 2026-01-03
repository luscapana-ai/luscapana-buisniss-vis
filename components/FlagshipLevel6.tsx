import React, { useState } from 'react';
import { FlagshipData } from '../types';
import { generateFlagshipPlan } from '../services/gemini';
import { 
  Building2, Loader2, MapPin, Grid, PoundSterling, Sparkles, AlertCircle, Layout
} from 'lucide-react';

interface Props {
  data: FlagshipData;
  setData: (data: FlagshipData) => void;
}

const FlagshipLevel6: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!data.district || !data.concept) return;
    setLoading(true);
    const plan = await generateFlagshipPlan(data.district, data.zoneCafe, data.zoneRetail, data.zoneGaming);
    setData({ ...data, strategy: plan });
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

  const calculateRent = () => {
      let rate = 0;
      // Rough Oxford Commercial Rent Estimates per sq ft
      switch(data.district) {
          case 'Westgate': rate = 85; break;
          case 'Cornmarket': rate = 110; break;
          case 'Cowley Road': rate = 35; break;
          case 'Summertown': rate = 45; break;
          case 'Jericho': rate = 50; break;
          default: rate = 40;
      }
      return (data.totalSqFt * rate).toLocaleString();
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      <div className="bg-gradient-to-r from-red-800 to-rose-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Building2 size={200} />
        </div>
        <div className="relative z-10">
           <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Level 6</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">The Flagship</span>
           </div>
           <h1 className="text-3xl font-bold mb-2">Luscapana HQ</h1>
           <p className="text-rose-200 text-lg max-w-2xl">
              The ultimate goal. A permanent brick-and-mortar venue in Oxford combining a cafe, retail store, and gaming hall under one roof.
           </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
              
              {/* District Selector */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <MapPin className="text-rose-600" size={20}/> District Selector
                  </h3>
                  <div className="space-y-3">
                      <DistrictCard 
                        name="Cowley Road" 
                        desc="Bohemian, Student-heavy, Diverse food scene. Lower rent, high evening footfall."
                        selected={data.district === 'Cowley Road'}
                        onClick={() => setData({...data, district: 'Cowley Road'})}
                      />
                      <DistrictCard 
                        name="Westgate / City" 
                        desc="Premium, Tourist-heavy, High footfall. Very expensive rent. Corporate neighbors."
                        selected={data.district === 'Westgate'}
                        onClick={() => setData({...data, district: 'Westgate'})}
                      />
                      <DistrictCard 
                        name="Summertown" 
                        desc="Affluent, Family-oriented. Good for workshops/classes. Quiet evenings."
                        selected={data.district === 'Summertown'}
                        onClick={() => setData({...data, district: 'Summertown'})}
                      />
                  </div>
              </div>

              {/* Zoning Architect */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <Grid className="text-rose-600" size={20}/> Floorplan Zoning
                  </h3>
                  
                  <div className="space-y-4 mb-6">
                      <SliderGroup 
                        label="Cafe & Bar" 
                        color="bg-amber-500" 
                        value={data.zoneCafe} 
                        onChange={(v) => setData({...data, zoneCafe: v})}
                      />
                      <SliderGroup 
                        label="Retail" 
                        color="bg-blue-500" 
                        value={data.zoneRetail} 
                        onChange={(v) => setData({...data, zoneRetail: v})}
                      />
                      <SliderGroup 
                        label="Gaming / Play" 
                        color="bg-purple-500" 
                        value={data.zoneGaming} 
                        onChange={(v) => setData({...data, zoneGaming: v})}
                      />
                      
                      <div className="pt-2 flex justify-between text-xs text-slate-500">
                          <span>Total: {data.zoneCafe + data.zoneRetail + data.zoneGaming}%</span>
                          {(data.zoneCafe + data.zoneRetail + data.zoneGaming) !== 100 && (
                              <span className="text-red-500 font-bold">Must equal 100%</span>
                          )}
                      </div>
                  </div>

                  <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Total Floor Space (Sq Ft)</label>
                      <input 
                        type="number" 
                        className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-rose-500 outline-none"
                        value={data.totalSqFt || ''}
                        onChange={(e) => setData({...data, totalSqFt: parseFloat(e.target.value)})}
                        placeholder="e.g. 2000"
                      />
                  </div>
                  
                  {data.totalSqFt > 0 && data.district && (
                      <div className="mt-4 bg-slate-50 p-3 rounded-lg border border-slate-200">
                          <div className="flex justify-between items-center text-sm">
                              <span className="text-slate-600">Est. Annual Rent</span>
                              <span className="font-bold text-rose-600">£{calculateRent()}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">Excludes Business Rates & Service Charge</p>
                      </div>
                  )}
              </div>

              {/* Generate Button */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                   <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <Layout className="text-rose-600" size={20}/> The Concept
                  </h3>
                  <textarea 
                      className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none h-24 text-sm resize-none mb-4"
                      placeholder="e.g. A 2-floor venue with a speakeasy D&D room in the basement..."
                      value={data.concept}
                      onChange={(e) => setData({...data, concept: e.target.value})}
                  />
                  <button 
                    onClick={handleGenerate}
                    disabled={loading || !data.concept || !data.district}
                    className="w-full bg-rose-700 hover:bg-rose-800 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-rose-200"
                  >
                    {loading ? <Loader2 className="animate-spin"/> : <Sparkles/>}
                    Blueprint Strategy
                  </button>
              </div>
          </div>

          <div className="lg:col-span-2">
            {data.strategy ? (
                 <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full">
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                        <div className="bg-rose-100 p-2 rounded-lg text-rose-600">
                            <Building2 size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Flagship Blueprint</h2>
                            <p className="text-sm text-slate-500">Launch Plan for {data.district}</p>
                        </div>
                    </div>
                    <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                        {renderContent(data.strategy)}
                    </div>
                 </div>
            ) : (
                <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                    <Building2 size={64} className="mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-600 mb-2">Build Your HQ</h3>
                    <p className="max-w-md">
                        Select a district, design your zoning, and generate a comprehensive brick-and-mortar launch strategy.
                    </p>
                </div>
            )}
          </div>
      </div>
    </div>
  );
};

const DistrictCard = ({ name, desc, selected, onClick }: { name: string, desc: string, selected: boolean, onClick: () => void }) => (
    <button 
        onClick={onClick}
        className={`w-full text-left p-3 rounded-lg border transition-all ${
            selected ? 'border-rose-500 bg-rose-50 ring-1 ring-rose-500' : 'border-slate-200 hover:border-rose-300 hover:bg-slate-50'
        }`}
    >
        <div className="flex justify-between items-center mb-1">
            <span className={`font-bold ${selected ? 'text-rose-800' : 'text-slate-700'}`}>{name}</span>
            {selected && <div className="w-2 h-2 bg-rose-500 rounded-full"></div>}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </button>
);

const SliderGroup = ({ label, color, value, onChange }: { label: string, color: string, value: number, onChange: (v: number) => void }) => (
    <div>
        <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
            <span>{label}</span>
            <span>{value}%</span>
        </div>
        <input 
            type="range" 
            min="0" 
            max="100" 
            value={value} 
            onChange={(e) => onChange(parseInt(e.target.value))}
            className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-200 accent-slate-600`}
        />
    </div>
);

export default FlagshipLevel6;