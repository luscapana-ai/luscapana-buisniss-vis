
import React, { useState } from 'react';
import { PrintShopData, LUSCAPANA_CATALOG } from '../types';
import { generatePrintShopPlan } from '../services/gemini';
import { 
  Printer, Loader2, Zap, Layers, Box, Cpu, Hammer, 
  Settings, PenTool, PoundSterling, BarChart3, Clock, Coins, TrendingUp, ArrowRight, Globe, Dna, Gamepad2, Bike, Search
} from 'lucide-react';

interface Props {
  data: PrintShopData;
  setData: (data: PrintShopData) => void;
}

const PrintShopLevel4: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'design' | 'costing' | 'workshop'>('design');
  const [suggestionCategory, setSuggestionCategory] = useState<'Hobbies' | 'Sports' | 'Games'>('Hobbies');

  const handleGenerate = async () => {
    if (!data.targetHobby || !data.itemToPrint) return;
    setLoading(true);
    const plan = await generatePrintShopPlan(data.targetHobby, data.itemToPrint);
    setData({ ...data, productionPlan: plan });
    setLoading(false);
  };

  // Financial Calculations
  const calcMaterialCost = () => {
      if (!data.filamentCost || !data.avgPrintWeight) return 0;
      return (data.filamentCost / 1000) * data.avgPrintWeight;
  };

  const calcEnergyCost = () => {
      if (!data.electricityRate || !data.avgPrintTime) return 0;
      // Assume avg printer is 150W (0.15kW)
      const kwh = 0.15 * data.avgPrintTime;
      return kwh * data.electricityRate;
  };

  const totalUnitCost = calcMaterialCost() + calcEnergyCost();
  const suggestedPrice = totalUnitCost * 3.5; // Healthy markup for custom manufacturing

  const labSetupCosts = {
      printers: 2500, // 2x Prusa + 1x Resin
      ventilation: 800, // Fume extraction
      materials: 500, // Starter filament/resin
      tools: 300, // Finishing tools
      total: 4100
  };

  const SUGGESTION_CATALOG = {
    Hobbies: [
      { hobby: 'Bonsai', item: 'Training Pot Risers', desc: 'Improves drainage/airflow', icon: <Dna size={16}/> },
      { hobby: 'Bonsai', item: 'Root Rake Grip', desc: 'Ergonomic handle for tools', icon: <Dna size={16}/> },
      { hobby: 'Photography', item: 'Lens Cap Holder', desc: 'Strap attachment', icon: <Box size={16}/> },
      { hobby: 'Photography', item: 'Flash Diffuser', desc: 'Softens light, print in TPU', icon: <Box size={16}/> },
      { hobby: 'Gardening', item: 'Seed Spacing Template', desc: 'Perfect planting rows', icon: <Dna size={16}/> },
      { hobby: 'Painting', item: 'Brush Drying Stand', desc: 'Protects bristles', icon: <PenTool size={16}/> },
      { hobby: 'Drone Racing', item: 'GoPro Mount (TPU)', desc: 'Impact resistant camera mount', icon: <Cpu size={16}/> },
      { hobby: 'Fish Keeping', item: 'Coral Frag Plugs', desc: 'Reef safe PETG mounts', icon: <Dna size={16}/> }
    ],
    Sports: [
      { hobby: 'Cycling', item: 'Custom Garmin Mount', desc: 'Aero handlebar integration', icon: <Bike size={16}/> },
      { hobby: 'Cycling', item: 'Mudguard Extension', desc: 'Snap-on splash protection', icon: <Bike size={16}/> },
      { hobby: 'Fishing', item: 'Soft Lure Mold', desc: 'Mold for silicone casting', icon: <Dna size={16}/> },
      { hobby: 'Fishing', item: 'Rod Wall Rack', desc: 'Vertical storage system', icon: <Dna size={16}/> },
      { hobby: 'Archery', item: 'Fletching Jig', desc: 'Precision arrow vane alignment', icon: <Crosshair size={16}/> },
      { hobby: 'Golf', item: 'Ball ID Stencil', desc: 'Custom marker patterns', icon: <Dna size={16}/> },
      { hobby: 'Skateboarding', item: 'Wall Hanger', desc: 'Minimalist deck display', icon: <Dna size={16}/> },
      { hobby: 'Gym', item: 'Barbell Collars', desc: 'Quick release clips', icon: <Dna size={16}/> }
    ],
    Games: [
      { hobby: 'Board Games', item: 'Token Organizer Trays', desc: 'Stackable storage', icon: <Box size={16}/> },
      { hobby: 'Board Games', item: 'Card Deck Holder', desc: 'Prevents draw pile spills', icon: <Box size={16}/> },
      { hobby: 'D&D / TTRPG', item: 'Dice Tower', desc: 'Randomizes rolls, scenic', icon: <Gamepad2 size={16}/> },
      { hobby: 'D&D / TTRPG', item: 'Monster Miniatures', desc: 'High detail Resin prints', icon: <Dna size={16}/> },
      { hobby: 'Video Games', item: 'Controller Wall Mount', desc: 'Universal fit', icon: <Gamepad2 size={16}/> },
      { hobby: 'Video Games', item: 'Headphone Stand', desc: 'Under-desk clamp', icon: <Gamepad2 size={16}/> },
      { hobby: 'Warhammer', item: 'Painting Handle', desc: 'Holds minis steady', icon: <PenTool size={16}/> },
      { hobby: 'Cards', item: 'Playmat Tube', desc: 'Protective travel case', icon: <Box size={16}/> }
    ]
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('## ')) return <h2 key={index} className="text-xl font-bold text-violet-300 mt-5 mb-2">{line.replace('## ', '')}</h2>;
      if (line.startsWith('### ')) return <h3 key={index} className="text-lg font-semibold text-violet-200 mt-4 mb-2">{line.replace('### ', '')}</h3>;
      if (line.startsWith('**') && line.endsWith('**')) return <p key={index} className="font-bold text-white my-2">{line.replace(/\*\*/g, '')}</p>;
      if (line.startsWith('- ')) return <li key={index} className="ml-5 list-disc text-slate-300 my-1">{line.replace('- ', '')}</li>;
      return <p key={index} className="text-slate-300 leading-relaxed mb-2">{line.replace(/\*\*/g, '')}</p>;
    });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-violet-900 via-slate-900 to-violet-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden border border-violet-500/30">
        <div className="absolute top-0 right-0 p-8 opacity-20">
           <Printer size={200} />
        </div>
        <div className="relative z-10">
           <div className="flex items-center gap-2 mb-2">
              <span className="bg-violet-500/20 border border-violet-500/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm text-violet-200">Expansion Pack</span>
              <span className="bg-violet-500/20 border border-violet-500/50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm text-violet-200">Manufacturing</span>
           </div>
           <h1 className="text-3xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white to-violet-300">Level 4: Luscapana FabLab</h1>
           <p className="text-violet-200 text-lg max-w-2xl">
              Internal supply chain. 3D print bespoke tools, replacement parts, and accessories for the specific hobbies and sports in your catalog.
           </p>
        </div>
      </div>

       {/* Navigation Tabs */}
       <div className="flex border-b border-slate-200 bg-white rounded-t-xl overflow-hidden">
        <TabButton 
          active={activeTab === 'design'} 
          onClick={() => setActiveTab('design')} 
          icon={<PenTool size={18}/>} 
          label="Design Studio" 
        />
        <TabButton 
          active={activeTab === 'costing'} 
          onClick={() => setActiveTab('costing')} 
          icon={<PoundSterling size={18}/>} 
          label="Cost & Growth" 
        />
        <TabButton 
          active={activeTab === 'workshop'} 
          onClick={() => setActiveTab('workshop')} 
          icon={<Settings size={18}/>} 
          label="Workshop Manager" 
        />
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-b-xl p-6 min-h-[500px]">

        {/* TAB 1: DESIGN STUDIO */}
        {activeTab === 'design' && (
             <div className="grid lg:grid-cols-12 gap-8">
             {/* Left Column: Input (4 cols) */}
             <div className="lg:col-span-4 space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full">
                   <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 border-b border-slate-100 pb-3">
                      <Settings className="text-violet-600" size={20}/> Manual Config
                   </h3>
                   
                   <div className="space-y-5">
                       <div>
                           <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Target Hobby/Sport</label>
                           <select 
                             className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-500 outline-none text-sm bg-slate-50"
                             value={data.targetHobby}
                             onChange={(e) => setData({ ...data, targetHobby: e.target.value })}
                           >
                               <option value="">Select Activity...</option>
                               {[...LUSCAPANA_CATALOG.hobbies, ...LUSCAPANA_CATALOG.sports, ...LUSCAPANA_CATALOG.games].sort().map(item => (
                                   <option key={item} value={item}>{item}</option>
                               ))}
                           </select>
                       </div>
     
                       <div>
                           <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Item to Manufacture</label>
                           <input 
                             type="text"
                             className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-500 outline-none text-sm bg-slate-50"
                             placeholder="e.g. Joystick mount..."
                             value={data.itemToPrint}
                             onChange={(e) => setData({ ...data, itemToPrint: e.target.value })}
                           />
                       </div>
     
                       <button 
                         onClick={handleGenerate}
                         disabled={loading || !data.targetHobby || !data.itemToPrint}
                         className="w-full bg-violet-700 hover:bg-violet-800 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-violet-200 mt-4"
                       >
                         {loading ? <Loader2 className="animate-spin"/> : <Zap/>}
                         Generate Blueprint
                       </button>
                   </div>
                </div>
             </div>
     
             {/* Right Column: Blueprint & Ideas (8 cols) */}
             <div className="lg:col-span-8">
                {data.productionPlan ? (
                   <div className="bg-slate-900 p-8 rounded-xl shadow-2xl border border-slate-700 animate-fade-in relative overflow-hidden h-full">
                      {/* Decorative grid background */}
                      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                      
                      <div className="relative z-10">
                         <div className="flex items-center justify-between gap-2 mb-6 border-b border-slate-700 pb-4">
                             <div className="flex items-center gap-3">
                                <div className="bg-violet-500/20 p-2 rounded-lg text-violet-300 border border-violet-500/30">
                                    <Box size={24} />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-white">Production Blueprint</h2>
                                    <p className="text-sm text-violet-300 font-mono uppercase tracking-wider">Status: Ready for Slicing</p>
                                </div>
                             </div>
                             <button onClick={() => setData({...data, productionPlan: ''})} className="text-xs text-slate-400 hover:text-white underline">
                                Close
                             </button>
                         </div>
                         <div className="prose prose-invert max-w-none">
                             {renderContent(data.productionPlan)}
                         </div>
                      </div>
                   </div>
                ) : (
                   <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full">
                      <div className="flex justify-between items-center mb-6">
                          <h3 className="font-bold text-slate-800 flex items-center gap-2">
                             <Search className="text-violet-600" size={20}/> Blueprint Library
                          </h3>
                          <div className="flex bg-slate-100 rounded-lg p-1">
                              {['Hobbies', 'Sports', 'Games'].map((cat) => (
                                  <button
                                    key={cat}
                                    onClick={() => setSuggestionCategory(cat as any)}
                                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                                        suggestionCategory === cat ? 'bg-white text-violet-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                    }`}
                                  >
                                      {cat}
                                  </button>
                              ))}
                          </div>
                      </div>

                      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4">
                          {SUGGESTION_CATALOG[suggestionCategory].map((idea, idx) => (
                              <button
                                key={idx}
                                onClick={() => setData({ ...data, targetHobby: idea.hobby, itemToPrint: idea.item })}
                                className="text-left p-4 rounded-lg border border-slate-200 hover:border-violet-400 hover:bg-violet-50 transition-all group"
                              >
                                  <div className="flex justify-between items-start mb-2">
                                      <span className="text-xs font-bold text-violet-500 uppercase tracking-wider bg-violet-100 px-2 py-0.5 rounded">{idea.hobby}</span>
                                      <span className="text-slate-300 group-hover:text-violet-400 transition-colors">{idea.icon}</span>
                                  </div>
                                  <h4 className="font-bold text-slate-800 mb-1">{idea.item}</h4>
                                  <p className="text-xs text-slate-500">{idea.desc}</p>
                              </button>
                          ))}
                      </div>
                      
                      <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-100 flex items-center gap-3">
                          <div className="p-2 bg-violet-100 text-violet-600 rounded-full">
                              <Layers size={18} />
                          </div>
                          <p className="text-xs text-slate-500 leading-relaxed">
                              <strong>FabLab Strategy:</strong> Don't try to print commodity items (like generic phone cases). Focus on niche, high-value tools specifically for Luscapana's hobbies that are hard to find in stores.
                          </p>
                      </div>
                   </div>
                )}
             </div>
           </div>
        )}

        {/* TAB 2: COST ENGINEER */}
        {activeTab === 'costing' && (
            <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <BarChart3 className="text-emerald-600" size={20}/> Unit Economics
                        </h3>
                        
                        <div className="grid grid-cols-2 gap-6 mb-6">
                            <InputGroup 
                                label="Filament Cost (£/kg)" 
                                value={data.filamentCost} 
                                onChange={(v) => setData({ ...data, filamentCost: v })} 
                                placeholder="e.g. 20.00"
                            />
                            <InputGroup 
                                label="Part Weight (grams)" 
                                value={data.avgPrintWeight} 
                                onChange={(v) => setData({ ...data, avgPrintWeight: v })} 
                                placeholder="e.g. 45"
                            />
                            <InputGroup 
                                label="Print Time (hours)" 
                                value={data.avgPrintTime} 
                                onChange={(v) => setData({ ...data, avgPrintTime: v })} 
                                placeholder="e.g. 2.5"
                            />
                            <InputGroup 
                                label="Energy Rate (£/kWh)" 
                                value={data.electricityRate} 
                                onChange={(v) => setData({ ...data, electricityRate: v })} 
                                placeholder="e.g. 0.34"
                            />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Coins className="text-yellow-500" size={20}/> Lab Infrastructure Costs
                        </h3>
                        <ul className="text-sm space-y-3 mb-2">
                            <li className="flex justify-between border-b border-slate-100 pb-2">
                                <span>Printer Fleet (Starter)</span> 
                                <span className="font-mono">£{labSetupCosts.printers}</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-100 pb-2">
                                <span>Safety & Ventilation</span> 
                                <span className="font-mono">£{labSetupCosts.ventilation}</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-100 pb-2">
                                <span>Initial Materials Stock</span> 
                                <span className="font-mono">£{labSetupCosts.materials}</span>
                            </li>
                            <li className="flex justify-between pt-2">
                                <span className="font-bold text-slate-800">Total Setup</span> 
                                <span className="font-mono font-bold text-violet-600">£{labSetupCosts.total}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-slate-900 text-white p-8 rounded-xl shadow-md border border-slate-700 flex flex-col justify-center">
                        <h3 className="text-xl font-bold mb-6 text-center">Profitability Analysis</h3>
                        
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                                <span className="text-slate-400">Material Cost</span>
                                <span className="font-mono text-lg">£{calcMaterialCost().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                                <span className="text-slate-400">Energy Cost</span>
                                <span className="font-mono text-lg">£{calcEnergyCost().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-violet-300 font-bold">Total Production Cost</span>
                                <span className="font-mono text-xl font-bold text-violet-300">£{totalUnitCost.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="bg-violet-600/20 border border-violet-500/30 rounded-lg p-4 text-center">
                            <span className="block text-xs uppercase tracking-wider text-violet-300 mb-1">Suggested Retail Price (3.5x)</span>
                            <span className="text-3xl font-bold text-white">£{suggestedPrice.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 flex flex-col justify-center">
                        <h3 className="text-xl font-bold text-blue-900 mb-2 flex items-center gap-2">
                            <TrendingUp size={24}/> Road to Level 5: Franchise
                        </h3>
                        <p className="text-blue-800 text-sm mb-4 leading-relaxed">
                            Once your FabLab is stable, you have a replicable "Business in a Box". You can now sell the entire Luscapana concept (Cafe + Market + Boat + Lab) to others.
                        </p>
                        <button className="w-full py-3 flex items-center justify-center gap-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                            Next Level: Global Franchise <Globe size={16}/>
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* TAB 3: WORKSHOP MANAGER */}
        {activeTab === 'workshop' && (
            <div className="space-y-6 animate-fade-in">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <Settings className="text-slate-500" size={20}/> Printer Fleet Status (Digital Twin)
                    </h3>
                    
                    <div className="grid md:grid-cols-4 gap-4">
                        <PrinterStatusCard name="Prusa MK4 #1" status="Printing" progress={72} timeRemaining="45m" type="FDM" />
                        <PrinterStatusCard name="Prusa MK4 #2" status="Idle" progress={0} timeRemaining="-" type="FDM" />
                        <PrinterStatusCard name="Bambu X1C" status="Maintenance" progress={0} timeRemaining="-" type="FDM" />
                        <PrinterStatusCard name="Elegoo Saturn" status="Printing" progress={15} timeRemaining="3h 20m" type="SLA" />
                    </div>
                 </div>

                 <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h3 className="font-bold text-slate-700 mb-4">Post-Processing Station</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                            <h4 className="font-bold text-sm mb-2 text-slate-800">Support Removal</h4>
                            <p className="text-xs text-slate-500">Need: Flush cutters, needle nose pliers, safety glasses.</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm">
                            <h4 className="font-bold text-sm mb-2 text-slate-800">Sanding / Smoothing</h4>
                            <p className="text-xs text-slate-500">Need: 200-400 grit sandpaper, filler primer.</p>
                        </div>
                         <div className="bg-white p-4 rounded-lg shadow-sm">
                            <h4 className="font-bold text-sm mb-2 text-slate-800">Assembly</h4>
                            <p className="text-xs text-slate-500">Need: Superglue (Cyanoacrylate), clamps.</p>
                        </div>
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
        active ? 'border-violet-500 text-violet-600 bg-violet-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
      }`}
    >
      {icon} {label}
    </button>
);

const InputGroup = ({ label, value, onChange, placeholder }: { label: string, value: number, onChange: (v: number) => void, placeholder: string }) => (
    <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{label}</label>
        <input 
            type="number"
            step="0.01"
            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-violet-500 outline-none"
            placeholder={placeholder}
            value={value || ''}
            onChange={(e) => onChange(parseFloat(e.target.value))}
        />
    </div>
);

const PrinterStatusCard = ({ name, status, progress, timeRemaining, type }: { name: string, status: string, progress: number, timeRemaining: string, type: string }) => {
    const isPrinting = status === 'Printing';
    const isMaintenance = status === 'Maintenance';
    
    return (
        <div className="border border-slate-200 rounded-lg p-4 bg-white relative overflow-hidden">
            <div className={`absolute top-0 left-0 w-1 h-full ${isPrinting ? 'bg-green-500' : isMaintenance ? 'bg-red-400' : 'bg-slate-300'}`}></div>
            <div className="flex justify-between items-start mb-2 pl-2">
                <div>
                    <span className="text-xs font-bold text-slate-400 uppercase">{type}</span>
                    <h4 className="font-bold text-slate-800">{name}</h4>
                </div>
                <div className={`w-2 h-2 rounded-full ${isPrinting ? 'bg-green-500 animate-pulse' : isMaintenance ? 'bg-red-500' : 'bg-slate-300'}`}></div>
            </div>
            
            <div className="pl-2 space-y-2">
                <div className="flex justify-between text-xs text-slate-600">
                    <span>{status}</span>
                    <span>{progress}%</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${isPrinting ? 'bg-violet-500' : 'bg-slate-300'}`} style={{ width: `${progress}%` }}></div>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400 mt-2">
                    <Clock size={12}/> {timeRemaining}
                </div>
            </div>
        </div>
    );
};

const Crosshair = ({ size }: { size: number }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" x2="18" y1="12" y2="12"/><line x1="6" x2="2" y1="12" y2="12"/><line x1="12" x2="12" y1="6" y2="2"/><line x1="12" x2="12" y1="22" y2="18"/></svg>
);

export default PrintShopLevel4;
