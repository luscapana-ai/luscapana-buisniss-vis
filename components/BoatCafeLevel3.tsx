
import React, { useState } from 'react';
import { BoatCafeData } from '../types';
import { generateBoatPlan } from '../services/gemini';
import { 
  Anchor, Loader2, Sparkles, AlertCircle, LifeBuoy, 
  Map, Droplets, BatteryCharging, Ship, Coffee, Compass, PoundSterling, Wrench, ShieldCheck, Zap, Gauge, Waves, Calculator, TrendingUp, ArrowRight, Plug, Sun, CloudSnow, Flame, ExternalLink, MapPin, Phone
} from 'lucide-react';

interface Props {
  data: BoatCafeData;
  setData: (data: BoatCafeData) => void;
}

const BoatCafeLevel3: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'vessel' | 'systems' | 'logistics' | 'finance'>('vessel');
  
  // Power Simulation State
  const [appliances, setAppliances] = useState({
      coffeeMachine: true,
      grinder: true,
      paniniPress: false,
      fridge: true,
      waterHeater: false,
      lightsSound: true
  });

  const handleGenerate = async () => {
    if (!data.concept) return;
    setLoading(true);
    const strategy = await generateBoatPlan(data.concept, data.hullType || 'Small River Cruiser', data.tradingZone || 'Oxford Canal (Jericho)');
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

  const calculateMarineCosts = () => {
    const annual = (data.licenseCost || 0) + (data.mooringCost || 0) + (data.maintenanceCost || 0);
    return (annual / 12).toFixed(2);
  };

  // Systems Calculation
  const coffeesPerRefill = data.freshWaterTank ? Math.floor(data.freshWaterTank / 0.4) : 0; // 0.4L per coffee + rinse
  const batteryEndurance = data.batteryBank ? Math.floor((data.batteryBank * 12) / 300) : 0; // Approx 300W constant draw assumption for fridge/pump/lights

  // Update Acquisition Costs based on user selection
  const acquisitionCosts = {
      hull: data.hullType === 'Narrowboat' ? 55000 : 12000, 
      survey: data.hullType === 'Narrowboat' ? 800 : 400, // Smaller boats are cheaper to survey
      fitOut: data.hullType === 'Narrowboat' ? 20000 : 5000, // Minimal fit out for a cruiser hatch
      solarUpgrade: 2000
  };

  // Wattage Calculation
  const WATTS = {
      coffeeMachine: 2500,
      grinder: 350,
      paniniPress: 2000,
      fridge: 60,
      waterHeater: 1000,
      lightsSound: 100
  };
  
  const currentLoad = Object.keys(appliances).reduce((acc, key) => acc + (appliances[key as keyof typeof appliances] ? WATTS[key as keyof typeof WATTS] : 0), 0);
  const inverterLimit = 3000;
  const isOverload = currentLoad > inverterLimit;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-cyan-600 to-teal-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Anchor size={200} />
        </div>
        <div className="relative z-10">
           <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Level 3</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">River Thames & Canal</span>
           </div>
           <h1 className="text-3xl font-bold mb-2">Mobile Floating Kitchen</h1>
           <p className="text-cyan-100 text-lg max-w-2xl">
              Launch a bank-side service vessel. Customers queue on the towpath while you serve premium coffee and snacks from a custom hatch.
           </p>
        </div>
      </div>

      {/* River Status Monitor */}
      <div className="bg-slate-900 rounded-xl p-4 flex flex-wrap gap-6 items-center border border-slate-700 shadow-md">
          <div className="flex items-center gap-3">
              <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></div>
              <span className="text-white font-mono text-sm uppercase tracking-wider">River Status: Green</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
             <Waves size={16}/> Flow: Normal
          </div>
          <div className="flex items-center gap-2 text-slate-400 text-sm">
             <ShieldCheck size={16}/> Strong Stream: Inactive
          </div>
          <a href="https://www.gov.uk/guidance/river-thames-current-river-conditions" target="_blank" rel="noopener noreferrer" className="ml-auto text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 hover:underline">
             Check EA Data <ExternalLink size={10}/>
          </a>
      </div>

       {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 bg-white rounded-t-xl overflow-hidden overflow-x-auto">
        <TabButton 
          active={activeTab === 'vessel'} 
          onClick={() => setActiveTab('vessel')} 
          icon={<Ship size={18}/>} 
          label="Vessel & Strategy" 
        />
         <TabButton 
          active={activeTab === 'systems'} 
          onClick={() => setActiveTab('systems')} 
          icon={<Zap size={18}/>} 
          label="Systems & Power" 
        />
        <TabButton 
          active={activeTab === 'logistics'} 
          onClick={() => setActiveTab('logistics')} 
          icon={<Compass size={18}/>} 
          label="Logistics & Yards" 
        />
        <TabButton 
          active={activeTab === 'finance'} 
          onClick={() => setActiveTab('finance')} 
          icon={<PoundSterling size={18}/>} 
          label="Finance & Growth" 
        />
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-b-xl p-6 min-h-[500px]">
        
        {/* TAB 1: VESSEL & STRATEGY */}
        {activeTab === 'vessel' && (
           <div className="grid lg:grid-cols-3 gap-8 animate-fade-in">
              <div className="lg:col-span-1 space-y-6">
                  {/* Hull Selector */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                         <Ship className="text-cyan-600" size={20}/> Hull Type
                      </h3>
                      <div className="space-y-3">
                         <SelectCard 
                            title="Small River Cruiser (GRP)"
                            desc="Budget Friendly (~£12k). Fiberglass hull. Outboard motor. Fits everywhere. The Luscapana choice."
                            selected={data.hullType === 'Small River Cruiser'}
                            onClick={() => setData({ ...data, hullType: 'Small River Cruiser' })}
                         />
                         <SelectCard 
                            title="Narrowboat (Steel)"
                            desc="Premium Option (~£55k). Classic steel hull. Warm, spacious, durable. Higher maintenance cost."
                            selected={data.hullType === 'Narrowboat'}
                            onClick={() => setData({ ...data, hullType: 'Narrowboat' })}
                         />
                      </div>
                  </div>

                   {/* Layout Selector */}
                   <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                         <LayoutIcon className="text-purple-600" size={20}/> Service Hatch Configuration
                      </h3>
                      <div className="space-y-3">
                         <SelectCard 
                            title="Side Hatch (Towpath)"
                            desc="Best for Oxford Canal. Customers queue along the path. Requires precise mooring."
                            selected={data.serviceType === 'Side Hatch (Towpath)'}
                            onClick={() => setData({ ...data, serviceType: 'Side Hatch (Towpath)' })}
                         />
                         <SelectCard 
                            title="Bow Well (Walk-up)"
                            desc="Customers step onto the front deck (bow) to order. Safer for queues."
                            selected={data.serviceType === 'Bow Hatch (Walk-up)'}
                            onClick={() => setData({ ...data, serviceType: 'Bow Hatch (Walk-up)' })}
                         />
                      </div>
                      <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-xs text-green-800 flex items-center gap-2">
                          <ShieldCheck size={16}/>
                          <span><strong>Note:</strong> Since customers do not enter the boat interior, you have ZERO passenger liability requirements.</span>
                      </div>
                  </div>

                  {/* Concept Input */}
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                         <Coffee className="text-cyan-600" size={20}/> Concept
                      </h3>
                      <textarea 
                        className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 outline-none h-24 text-sm resize-none"
                        placeholder="e.g., 'The Floating Meeple': A hatch-service coffee boat..."
                        value={data.concept}
                        onChange={(e) => setData({ ...data, concept: e.target.value })}
                      />
                      <button 
                        onClick={handleGenerate}
                        disabled={loading || !data.concept}
                        className="w-full mt-4 bg-cyan-700 hover:bg-cyan-800 text-white font-bold py-4 rounded-lg flex flex-col items-center justify-center gap-1 disabled:opacity-50 transition-colors shadow-lg shadow-cyan-200/50"
                      >
                         <div className="flex items-center gap-2">
                            {loading ? <Loader2 className="animate-spin"/> : <Sparkles/>}
                            <span>Chart Strategy</span>
                         </div>
                         <span className="text-[10px] uppercase font-medium opacity-80">Bank-side Service Plan</span>
                      </button>
                  </div>
              </div>

              {/* Strategy Output */}
              <div className="lg:col-span-2">
                 {data.strategy ? (
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full overflow-y-auto max-h-[800px]">
                       <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                          <div className="bg-cyan-100 p-2 rounded-lg text-cyan-600">
                              <Anchor size={24} />
                          </div>
                          <div>
                              <h2 className="text-xl font-bold text-slate-800">Captain's Strategy</h2>
                              <p className="text-sm text-slate-500">Plan for {data.tradingZone}</p>
                          </div>
                       </div>
                       <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                          {renderContent(data.strategy)}
                       </div>
                    </div>
                 ) : (
                    <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                        <Anchor size={48} className="mb-4 opacity-50" />
                        <h3 className="text-xl font-bold text-slate-600 mb-2">Prepare to Launch</h3>
                        <p className="max-w-md">
                            Select your hull (Small River Cruiser recommended for budget), hatch type, and trading zone to generate a detailed bank-side service plan including Red Board protocols and mooring hacks.
                        </p>
                    </div>
                 )}
              </div>
           </div>
        )}

        {/* TAB 2: SYSTEMS & POWER */}
        {activeTab === 'systems' && (
            <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <Gauge className="text-teal-600" size={20}/> Onboard Resources
                        </h3>
                        
                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <InputGroup 
                                label="Water Tank (Litres)" 
                                value={data.freshWaterTank} 
                                onChange={(v) => setData({ ...data, freshWaterTank: v })} 
                                placeholder={data.hullType === 'Small River Cruiser' ? "e.g. 100" : "e.g. 500"}
                            />
                            <InputGroup 
                                label="Battery Bank (Ah)" 
                                value={data.batteryBank} 
                                onChange={(v) => setData({ ...data, batteryBank: v })} 
                                placeholder={data.hullType === 'Small River Cruiser' ? "e.g. 220" : "e.g. 440"}
                            />
                            <InputGroup 
                                label="Solar Array (Watts)" 
                                value={data.solarArray} 
                                onChange={(v) => setData({ ...data, solarArray: v })} 
                                placeholder="e.g. 200"
                            />
                        </div>

                        <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                            <h4 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                                <Calculator size={16}/> Endurance Calculator
                            </h4>
                            
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-600">Water Capacity (Coffees)</span>
                                        <span className="font-bold text-teal-600">~{coffeesPerRefill} cups</span>
                                    </div>
                                    <div className="w-full bg-slate-200 rounded-full h-2">
                                        <div className="bg-teal-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">Based on 0.4L usage per cup (brew + rinse)</p>
                                </div>

                                <div>
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="text-slate-600">Battery Runtime (Inverter)</span>
                                        <span className="font-bold text-yellow-600">~{batteryEndurance} hours</span>
                                    </div>
                                    <div className="w-full bg-slate-200 rounded-full h-2">
                                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">Assumes 50% depth of discharge limit on Lead Acid</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50 text-blue-900 p-6 rounded-xl border border-blue-100">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Droplets className="text-blue-500" size={20}/> Water Logistics
                        </h3>
                         <ul className="space-y-3 text-sm">
                            <li><strong>Refill Points:</strong> Aristotle Lane (Jericho), Osney Lock, Abingdon Road.</li>
                            <li><strong>Strategy:</strong> {data.hullType === 'Small River Cruiser' ? "Cruisers usually have small tanks (100L). You will need to refill daily or carry jerry cans." : "Large tanks (500L) allow 3-4 days of trading between fills."}</li>
                        </ul>
                     </div>
                </div>

                <div className="space-y-6">
                    {/* Appliance Load Simulator */}
                    <div className="bg-slate-900 text-slate-200 p-6 rounded-xl shadow-md border border-slate-700">
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                            <Zap className="text-yellow-400" size={20}/> Inverter Load Simulator
                        </h3>
                        <p className="text-xs text-slate-400 mb-6">
                            Standard boat inverters (Victron Multiplus) trip at <strong>3000W</strong>. Can you run your galley?
                        </p>

                        <div className="space-y-3 mb-6">
                            <ToggleItem 
                                label="Espresso Machine" 
                                watts={2500} 
                                active={appliances.coffeeMachine} 
                                onToggle={() => setAppliances({...appliances, coffeeMachine: !appliances.coffeeMachine})}
                            />
                            <ToggleItem 
                                label="Coffee Grinder" 
                                watts={350} 
                                active={appliances.grinder} 
                                onToggle={() => setAppliances({...appliances, grinder: !appliances.grinder})}
                            />
                            <ToggleItem 
                                label="Panini Press" 
                                watts={2000} 
                                active={appliances.paniniPress} 
                                onToggle={() => setAppliances({...appliances, paniniPress: !appliances.paniniPress})}
                            />
                            <ToggleItem 
                                label="Kettle / Boiler" 
                                watts={1000} 
                                active={appliances.waterHeater} 
                                onToggle={() => setAppliances({...appliances, waterHeater: !appliances.waterHeater})}
                            />
                            <ToggleItem 
                                label="Fridges & Lights" 
                                watts={160} 
                                active={appliances.lightsSound} 
                                onToggle={() => setAppliances({...appliances, lightsSound: !appliances.lightsSound})}
                            />
                        </div>

                        <div className="pt-4 border-t border-slate-700">
                            <div className="flex justify-between items-end mb-2">
                                <span className="text-sm font-bold uppercase tracking-wider">Total Load</span>
                                <span className={`text-2xl font-mono font-bold ${isOverload ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                                    {currentLoad}W
                                </span>
                            </div>
                            <div className="w-full bg-slate-700 rounded-full h-4 overflow-hidden relative">
                                <div 
                                    className={`h-full transition-all duration-300 ${isOverload ? 'bg-red-500' : currentLoad > 2500 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                                    style={{ width: `${Math.min((currentLoad / 3000) * 100, 100)}%` }}
                                ></div>
                                <div className="absolute top-0 right-0 h-full w-0.5 bg-red-500/50"></div> {/* 3000W Marker */}
                            </div>
                            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                                <span>0W</span>
                                <span>3000W Limit</span>
                            </div>
                            {isOverload && (
                                <div className="mt-3 bg-red-500/20 border border-red-500/50 rounded p-2 flex items-center gap-2 text-red-200 text-xs">
                                    <AlertCircle size={14}/>
                                    <strong>CRITICAL:</strong> Inverter will trip! Turn something off.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* TAB 3: LOGISTICS */}
        {activeTab === 'logistics' && (
            <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
               <div className="space-y-6">
                   <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                       <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                           <Map className="text-cyan-600" size={20}/> Trading Zone
                       </h3>
                       <div className="space-y-2">
                           <SelectCard 
                              title="Oxford Canal (Jericho)" 
                              desc="High student footfall. Narrowboats & Small Cruisers only. Towpath is narrow." 
                              selected={data.tradingZone === 'Oxford Canal (Jericho)'}
                              onClick={() => setData({ ...data, tradingZone: 'Oxford Canal (Jericho)' })}
                           />
                           <SelectCard 
                              title="River Thames (Folly Bridge)" 
                              desc="Tourist heavy. All boats allowed. Towpath is wider for queues." 
                              selected={data.tradingZone === 'River Thames (Folly Bridge)'}
                              onClick={() => setData({ ...data, tradingZone: 'River Thames (Folly Bridge)' })}
                           />
                           <SelectCard 
                              title="Roving Trader (Continuous)" 
                              desc="Move every 14 days. Covers whole network. Hard for regulars." 
                              selected={data.tradingZone === 'Roving Trader'}
                              onClick={() => setData({ ...data, tradingZone: 'Roving Trader' })}
                           />
                       </div>
                   </div>

                   <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                      <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                         <ShieldCheck className="text-blue-600" size={20}/> Regulatory Context
                      </h3>
                      <div className="space-y-4 text-sm text-slate-600">
                          <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg">
                              <h4 className="font-bold text-blue-800 text-xs uppercase mb-1">Environment Agency (EA)</h4>
                              <p>Controls the <strong>River Thames</strong>. Requires a separate commercial license. Issues "Red Board" warnings.</p>
                          </div>
                          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                              <h4 className="font-bold text-slate-700 text-xs uppercase mb-1">Canal & River Trust (CRT)</h4>
                              <p>Controls the <strong>Oxford Canal</strong> (north of Isis Lock). Strict 14-day mooring rules. Roving trader permits required.</p>
                          </div>
                      </div>
                   </div>
               </div>

               <div className="space-y-6">
                    {/* Marine Infrastructure Directory */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Wrench className="text-orange-500" size={20}/> Oxford Boat Yards & Services
                        </h3>
                        <p className="text-xs text-slate-500 mb-4">Contact these services for fuel, pump-out, and emergencies.</p>
                        
                        <div className="space-y-3">
                            <YardCard 
                                name="College Cruisers" 
                                loc="Jericho (Combe Rd)" 
                                services={["Diesel", "Gas Bottles", "Pump-out", "Water"]}
                                desc="Vital. The ONLY fuel/pump-out stop in central Oxford."
                                contact="01865 554343"
                            />
                            <YardCard 
                                name="Bossoms Boatyard" 
                                loc="Binsey / Port Meadow" 
                                services={["Hull Repairs", "Painting", "Engine Servicing"]}
                                desc="Historic yard. Go here for serious mechanical failures."
                                contact="01865 247780"
                            />
                            <YardCard 
                                name="Oxford Cruisers" 
                                loc="Eynsham (North)" 
                                services={["Hull Blacking", "Welding", "Dry Dock"]}
                                desc="Essential for your biennial hull survey and maintenance."
                                contact="01865 881698"
                            />
                        </div>
                    </div>

                    <div className="bg-red-50 text-red-900 p-6 rounded-xl border border-red-100">
                      <h3 className="font-bold mb-4 flex items-center gap-2">
                         <AlertCircle className="text-red-500" size={20}/> River Conditions (Red Boards)
                      </h3>
                      <p className="text-sm mb-4">
                         Always check the Environment Agency warnings before moving. "Strong Stream Advice" (Red Boards) means you likely cannot trade or move safely.
                      </p>
                      
                      <div className="bg-white p-4 rounded-lg shadow-sm border border-red-100 mb-4">
                          <h4 className="font-bold text-red-700 text-xs uppercase mb-1">Live Agency Data</h4>
                          <a 
                            href="https://www.gov.uk/guidance/river-thames-current-river-conditions" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 text-sm font-medium text-slate-700 hover:text-red-600 hover:underline"
                          >
                              <span>View Current Thames Conditions</span>
                              <ExternalLink size={14}/>
                          </a>
                      </div>

                      <ul className="list-disc ml-5 text-sm space-y-1">
                          <li><strong>Insurance Void:</strong> Most policies are void if you move during Red Boards.</li>
                          <li><strong>Trading Stop:</strong> Customers cannot safely approach the hatch in high flow.</li>
                          <li><strong>Duration:</strong> Can last weeks in winter. Have a land-based contingency plan!</li>
                      </ul>
                   </div>
               </div>
            </div>
        )}

        {/* TAB 4: FINANCE */}
        {activeTab === 'finance' && (
            <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
                
                <div className="space-y-6">
                    {/* Acquisition Costs */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <PoundSterling size={20} className="text-yellow-500"/> Startup Capital (CapEx)
                        </h3>
                        <ul className="text-sm space-y-3 mb-6">
                            <li className="flex justify-between border-b border-slate-100 pb-2">
                                <span>Used Vessel ({data.hullType || 'Not Selected'})</span> 
                                <span className="font-mono">£{acquisitionCosts.hull.toLocaleString()}</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-100 pb-2">
                                <span>Marine Survey (Mandatory)</span> 
                                <span className="font-mono">£{acquisitionCosts.survey.toLocaleString()}</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-100 pb-2">
                                <span>Cafe Conversion (Fit-out)</span> 
                                <span className="font-mono">£{acquisitionCosts.fitOut.toLocaleString()}</span>
                            </li>
                            <li className="flex justify-between border-b border-slate-100 pb-2">
                                <span>Solar & Power Upgrade</span> 
                                <span className="font-mono">£{acquisitionCosts.solarUpgrade.toLocaleString()}</span>
                            </li>
                            <li className="flex justify-between pt-2">
                                <span className="font-bold text-slate-800">Total Launch Cost</span> 
                                <span className="font-mono font-bold text-orange-600">
                                    £{(acquisitionCosts.hull + acquisitionCosts.survey + acquisitionCosts.fitOut + acquisitionCosts.solarUpgrade).toLocaleString()}
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Running Costs */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <TrendingUp className="text-emerald-600" size={20}/> Annual Running Costs
                        </h3>
                        
                        <div className="space-y-4">
                            <InputGroup 
                                label="License Fee (CRT/EA)" 
                                value={data.licenseCost} 
                                onChange={(v) => setData({ ...data, licenseCost: v })} 
                                placeholder={data.hullType === 'Small River Cruiser' ? "~600" : "~1200"}
                            />
                            <InputGroup 
                                label="Mooring Fee (Oxford is High!)" 
                                value={data.mooringCost} 
                                onChange={(v) => setData({ ...data, mooringCost: v })} 
                                placeholder="~4000+ for Residential/Commercial"
                            />
                            <InputGroup 
                                label="Maintenance (Blacking/Engine)" 
                                value={data.maintenanceCost} 
                                onChange={(v) => setData({ ...data, maintenanceCost: v })} 
                                placeholder={data.hullType === 'Small River Cruiser' ? "~500 (Outboard)" : "~1000 (Inboard)"}
                            />
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-100">
                            <div className="flex justify-between items-center">
                                <span className="text-slate-600 font-medium">Monthly Burn Rate</span>
                                <span className="text-2xl font-bold text-emerald-600">£{calculateMarineCosts()}</span>
                            </div>
                            <p className="text-xs text-slate-400 mt-2 text-right">Fixed costs only (No stock/staff).</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Seasonality Impact */}
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <Sun className="text-orange-500" size={20}/> Seasonal Reality Check
                        </h3>
                        <p className="text-xs text-slate-500 mb-6">Estimated Daily Revenue Variance (Oxford Average)</p>
                        
                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-bold text-orange-600 flex items-center gap-2"><Sun size={14}/> Summer (Jul-Aug)</span>
                                    <span className="font-mono">£600 / day</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-3">
                                    <div className="bg-orange-500 h-3 rounded-full" style={{ width: '90%' }}></div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">Tourists, warm weather, long days.</p>
                            </div>

                            <div>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-bold text-cyan-600 flex items-center gap-2"><CloudSnow size={14}/> Winter (Jan-Feb)</span>
                                    <span className="font-mono">£150 / day</span>
                                </div>
                                <div className="w-full bg-slate-100 rounded-full h-3">
                                    <div className="bg-cyan-500 h-3 rounded-full" style={{ width: '25%' }}></div>
                                </div>
                                <p className="text-[10px] text-slate-400 mt-1">Red boards, muddy towpaths, short days.</p>
                            </div>
                        </div>

                        <div className="mt-6 p-3 bg-slate-50 border border-slate-200 rounded-lg flex gap-3 items-start">
                            <Flame className="text-red-500 flex-shrink-0" size={18}/>
                            <p className="text-xs text-slate-600">
                                <strong>Heating Note:</strong> {data.hullType === 'Small River Cruiser' ? "Fiberglass cruisers have poor insulation and get very cold in winter. A decent diesel heater or shore power connection is mandatory for staff comfort." : "Steel narrowboats with multi-fuel stoves retain heat better."}
                            </p>
                        </div>
                    </div>

                    {/* Road to Level 4 */}
                    <div className="bg-violet-50 p-8 rounded-xl shadow-sm border border-violet-100 flex flex-col justify-center">
                        <h3 className="text-xl font-bold text-violet-900 mb-2 flex items-center gap-2">
                            <TrendingUp size={24}/> Road to Level 4: The FabLab
                        </h3>
                        <p className="text-violet-800 text-sm mb-6 leading-relaxed">
                            The boat is your "Flagship" destination. Now you need vertical integration. Instead of buying hobby supplies, you will Manufacture them.
                        </p>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-violet-100">
                                <h4 className="font-bold text-violet-700 text-sm mb-1">Cost Efficiency</h4>
                                <p className="text-xs text-slate-600">
                                    3D printing spare parts for the boat (hooks, latches) and custom souvenirs for tourists increases margin by ~400%.
                                </p>
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-violet-100">
                                <h4 className="font-bold text-violet-700 text-sm mb-1">Space Strategy</h4>
                                <p className="text-xs text-slate-600">
                                    {data.hullType === 'Small River Cruiser' ? "Cruisers have zero spare space. You definitely need a separate land-based workshop." : "Narrowboats are tight. A separate workshop allows for industrial scale printing."}
                                </p>
                            </div>
                        </div>
                        <button className="w-full mt-6 py-3 flex items-center justify-center gap-2 bg-violet-600 text-white font-bold rounded-lg hover:bg-violet-700 transition-colors shadow-lg shadow-violet-200">
                            Next Level: Luscapana FabLab <ArrowRight size={16}/>
                        </button>
                    </div>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};

// UI Helpers
const LayoutIcon = ({ size, className }: { size: number, className: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><line x1="3" x2="21" y1="9" y2="9"/><line x1="9" x2="9" y1="21" y2="9"/></svg>
);

const TabButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
    <button 
      onClick={onClick}
      className={`flex-1 min-w-[140px] py-4 flex items-center justify-center gap-2 text-sm font-bold transition-all border-b-2 ${
        active ? 'border-cyan-500 text-cyan-600 bg-cyan-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
      }`}
    >
      {icon} {label}
    </button>
  );

const SelectCard = ({ title, desc, selected, onClick, disabled }: { title: string, desc: string, selected: boolean, onClick: () => void, disabled?: boolean }) => (
    <button 
        onClick={onClick}
        disabled={disabled}
        className={`w-full text-left p-4 rounded-lg border transition-all ${
            disabled ? 'opacity-50 cursor-not-allowed bg-slate-100 border-slate-200' :
            selected ? 'border-cyan-500 bg-cyan-50 ring-1 ring-cyan-500' : 'border-slate-200 hover:border-cyan-300 hover:bg-slate-50'
        }`}
    >
        <div className="flex justify-between items-center mb-1">
            <span className={`font-bold ${selected ? 'text-cyan-800' : 'text-slate-700'}`}>{title}</span>
            {selected && <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
    </button>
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

const ToggleItem = ({ label, watts, active, onToggle }: { label: string, watts: number, active: boolean, onToggle: () => void }) => (
    <div 
        onClick={onToggle}
        className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all ${active ? 'bg-slate-800 border-yellow-500/50' : 'bg-slate-800/50 border-slate-700 hover:bg-slate-800'}`}
    >
        <div className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded border flex items-center justify-center ${active ? 'bg-yellow-500 border-yellow-500' : 'border-slate-500'}`}>
                {active && <Zap size={10} className="text-slate-900" />}
            </div>
            <span className={`text-sm ${active ? 'text-white' : 'text-slate-400'}`}>{label}</span>
        </div>
        <span className="font-mono text-xs text-slate-500">{watts}W</span>
    </div>
);

const YardCard = ({ name, loc, services, desc, contact }: { name: string, loc: string, services: string[], desc: string, contact?: string }) => (
    <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:border-orange-300 transition-colors group">
        <div className="flex justify-between items-start mb-2">
            <div>
                <h4 className="font-bold text-slate-800">{name}</h4>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                    <MapPin size={10} className="text-orange-500"/> {loc}
                </div>
            </div>
            {contact && (
                <a href={`tel:${contact}`} className="text-xs font-mono bg-orange-50 text-orange-700 px-2 py-1 rounded hover:bg-orange-100 flex items-center gap-1">
                    <Phone size={10}/> {contact}
                </a>
            )}
        </div>
        <p className="text-xs text-slate-500 mb-3 leading-relaxed">{desc}</p>
        <div className="flex flex-wrap gap-1">
            {services.map((s, i) => (
                <span key={i} className="text-[10px] uppercase font-bold bg-slate-50 text-slate-600 px-1.5 py-0.5 rounded border border-slate-100">
                    {s}
                </span>
            ))}
        </div>
    </div>
);

export default BoatCafeLevel3;
