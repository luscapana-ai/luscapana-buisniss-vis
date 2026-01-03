
import React, { useState } from 'react';
import { LandData, NegotiationTarget } from '../types';
import { generateLandStrategy, generateNegotiationTargets } from '../services/gemini';
import { 
  MapPin, Loader2, Warehouse, Trees, Building2, Search, Compass, PoundSterling, Scaling, FileSignature, AlertCircle, Briefcase, Handshake, Users, BarChart
} from 'lucide-react';

interface Props {
  data: LandData;
  setData: (data: LandData) => void;
}

const LandAcquisitionLevel5: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);
  const [loadingNegotiation, setLoadingNegotiation] = useState(false);

  const handleGenerate = async () => {
    if (!data.requirements || !data.propertyType) return;
    setLoading(true);
    const plan = await generateLandStrategy(
        data.requirements, 
        data.preferredDistrict || 'Greater Oxford', 
        data.propertyType,
        data.size || 0,
        data.tenure || 'Leasehold'
    );
    setData({ ...data, strategyReport: plan });
    setLoading(false);
  };

  const handleNegotiationAnalysis = async () => {
      if (!data.preferredDistrict || !data.propertyType) return;
      setLoadingNegotiation(true);
      const targets = await generateNegotiationTargets(data.preferredDistrict, data.propertyType);
      if (targets) {
          setData({ ...data, negotiationTargets: targets });
      }
      setLoadingNegotiation(false);
  };

  // Financial Estimation Logic
  const getRentEstimate = () => {
      let rate = 0; // £ per sq ft
      // Oxford Commercial Averages 2024 (Approx)
      switch(data.propertyType) {
          case 'Industrial Unit': rate = 16; break;
          case 'Retail Unit': rate = 45; break;
          case 'Community Hall': rate = 12; break; 
          case 'Open Land': return data.size ? data.size * 20000 : 0; // Per Acre
          default: rate = 10;
      }
      return data.size ? Math.floor(data.size * rate) : 0;
  };

  const rent = getRentEstimate();
  const rates = Math.floor(rent * 0.499); // UK Business Rates approx multiplier
  const service = Math.floor(rent * 0.10); // 10% Service Charge assumption
  const annualTotal = rent + rates + service;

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
      
      <div className="bg-gradient-to-r from-emerald-800 to-green-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <MapPin size={200} />
        </div>
        <div className="relative z-10">
           <div className="flex items-center gap-2 mb-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Level 5</span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-sm">Land & Space</span>
           </div>
           <h1 className="text-3xl font-bold mb-2">Space Acquisition Scout</h1>
           <p className="text-emerald-100 text-lg max-w-2xl">
              Luscapana needs physical room to grow. Scout warehouses for airsoft, fields for archery, or community halls for gaming tournaments.
           </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <Search className="text-emerald-600" size={20}/> Search Criteria
                  </h3>
                  
                  <div className="space-y-4">
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Property Type</label>
                          <select 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                            value={data.propertyType}
                            onChange={(e) => setData({ ...data, propertyType: e.target.value as any })}
                          >
                              <option value="">Select Type...</option>
                              <option value="Industrial Unit">Industrial Unit / Warehouse</option>
                              <option value="Open Land">Open Land / Green Space</option>
                              <option value="Community Hall">Community Hall / Leisure</option>
                              <option value="Retail Unit">Large Retail Unit</option>
                          </select>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                                  {data.propertyType === 'Open Land' ? 'Acres' : 'Sq Ft'}
                              </label>
                              <input 
                                type="number" 
                                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                                placeholder={data.propertyType === 'Open Land' ? '5' : '2000'}
                                value={data.size || ''}
                                onChange={(e) => setData({ ...data, size: parseFloat(e.target.value) })}
                              />
                          </div>
                          <div>
                              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Tenure</label>
                              <select 
                                className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                                value={data.tenure}
                                onChange={(e) => setData({ ...data, tenure: e.target.value as any })}
                              >
                                  <option value="Leasehold">Lease (Rent)</option>
                                  <option value="Freehold">Freehold (Buy)</option>
                              </select>
                          </div>
                      </div>

                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Usage Need</label>
                          <input 
                            type="text" 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                            placeholder="e.g. High ceilings for drone racing"
                            value={data.requirements}
                            onChange={(e) => setData({ ...data, requirements: e.target.value })}
                          />
                      </div>

                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Preferred District</label>
                          <select 
                            className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                            value={data.preferredDistrict}
                            onChange={(e) => setData({ ...data, preferredDistrict: e.target.value })}
                          >
                              <option value="Greater Oxford">Anywhere in Oxford</option>
                              <option value="Cowley & Horspath">Cowley / Horspath (Industrial)</option>
                              <option value="Botley & Osney">Botley / Osney Mead (Central)</option>
                              <option value="Kidlington">Kidlington (North)</option>
                              <option value="Abingdon">Abingdon (South)</option>
                          </select>
                      </div>

                      <button 
                        onClick={handleGenerate}
                        disabled={loading || !data.requirements || !data.propertyType}
                        className="w-full bg-emerald-800 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-emerald-200"
                      >
                        {loading ? <Loader2 className="animate-spin"/> : <Compass/>}
                        Find Opportunities
                      </button>
                  </div>
              </div>

              {/* Financial Estimates */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <PoundSterling className="text-yellow-600" size={20}/> Estimated Costs
                  </h3>
                  
                  {data.propertyType && data.size ? (
                      data.tenure === 'Leasehold' ? (
                          <div className="space-y-3 text-sm">
                              <div className="flex justify-between border-b border-slate-100 pb-2">
                                  <span className="text-slate-600">Base Rent (Annual)</span>
                                  <span className="font-mono font-bold text-slate-800">£{rent.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between border-b border-slate-100 pb-2">
                                  <span className="text-slate-600">Business Rates (Est)</span>
                                  <span className="font-mono text-slate-600">£{rates.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between border-b border-slate-100 pb-2">
                                  <span className="text-slate-600">Service Charge (10%)</span>
                                  <span className="font-mono text-slate-600">£{service.toLocaleString()}</span>
                              </div>
                              <div className="flex justify-between pt-2">
                                  <span className="font-bold text-emerald-800">Total Annual Liability</span>
                                  <span className="font-mono font-bold text-emerald-600 text-lg">£{annualTotal.toLocaleString()}</span>
                              </div>
                              <p className="text-[10px] text-slate-400 mt-2 italic">Excludes utilities, insurance & VAT. Estimates for Oxford market.</p>
                          </div>
                      ) : (
                          <div className="text-center py-4">
                              <span className="text-4xl font-bold text-slate-800 block mb-2">£{(rent * 15).toLocaleString()}</span>
                              <span className="text-xs text-slate-500 uppercase tracking-wide">Est. Freehold Purchase Price</span>
                              <p className="text-[10px] text-slate-400 mt-2">Based on 15x yield multiplier</p>
                          </div>
                      )
                  ) : (
                      <div className="text-center py-8 text-slate-400 text-sm italic">
                          Enter type and size to calculate costs.
                      </div>
                  )}
              </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            
            {/* Strategy Cards */}
            <div className="grid md:grid-cols-2 gap-4">
                <StrategyCard 
                    title="Lease Strategy" 
                    icon={<FileSignature size={18} className="text-blue-500"/>}
                    items={[
                        "Negotiate a Rent-Free Period (3-6 months) in exchange for a longer lease.",
                        "Ensure a 'Break Clause' is included (e.g. at Year 3) to allow exit if business pivots.",
                        "Check 'permitted use' carefully. Gym/Leisure often needs Change of Use planning."
                    ]}
                />
                <StrategyCard 
                    title="Hidden Costs" 
                    icon={<AlertCircle size={18} className="text-orange-500"/>}
                    items={[
                        "Dilapidations: You must pay to restore the building when you leave.",
                        "Legal Fees: Budget £2,000+ for lease review.",
                        "Stamp Duty (SDLT): Payable on the 'Net Present Value' of the lease rents."
                    ]}
                />
            </div>

            {data.strategyReport ? (
                 <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full">
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                        <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                            {data.propertyType === 'Open Land' ? <Trees size={24} /> : <Warehouse size={24} />}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Acquisition Report</h2>
                            <p className="text-sm text-slate-500">Search Strategy for {data.requirements}</p>
                        </div>
                    </div>
                    <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                        {renderContent(data.strategyReport)}
                    </div>
                 </div>
            ) : (
                <div className="bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400 min-h-[300px]">
                    <Warehouse size={64} className="mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-600 mb-2">Space Scout</h3>
                    <p className="max-w-md">
                        Define your spatial needs to generate a targeted search strategy for Oxford's commercial real estate market.
                    </p>
                </div>
            )}

            {/* Negotiation Targets Section */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2">
                        <Handshake className="text-purple-600" size={20}/> Negotiation Intelligence
                    </h3>
                    <button 
                        onClick={handleNegotiationAnalysis}
                        disabled={loadingNegotiation || !data.preferredDistrict}
                        className="bg-purple-100 text-purple-700 hover:bg-purple-200 text-xs font-bold px-3 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50"
                    >
                        {loadingNegotiation ? <Loader2 className="animate-spin" size={14}/> : <Users size={14}/>}
                        Identify Key Landlords
                    </button>
                </div>

                {!data.negotiationTargets ? (
                    <div className="text-center text-slate-400 text-sm py-8 bg-slate-50 rounded-lg border border-slate-100">
                        <p>Click "Identify Key Landlords" to find relevant agents and institutions in {data.preferredDistrict || 'Oxford'} and see their negotiation analytics.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.negotiationTargets.map((target, idx) => (
                            <div key={idx} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h4 className="font-bold text-slate-800">{target.name}</h4>
                                        <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{target.category}</span>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xs text-slate-400">Flexibility</div>
                                        <div className="font-bold text-purple-600">{target.analytics.negotiationFlexibility}/10</div>
                                    </div>
                                </div>
                                <p className="text-xs text-slate-600 mb-3 italic">"{target.description}"</p>
                                
                                <div className="space-y-2 mb-3">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-500">Typ. Term:</span>
                                        <span className="font-medium">{target.analytics.typicalLeaseTerm}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-slate-500">Risk Appetite:</span>
                                        <span className={`font-bold ${
                                            target.analytics.riskAppetite === 'High' ? 'text-green-600' : 
                                            target.analytics.riskAppetite === 'Medium' ? 'text-yellow-600' : 'text-red-600'
                                        }`}>{target.analytics.riskAppetite}</span>
                                    </div>
                                </div>

                                <div className="bg-purple-50 p-2 rounded text-xs text-purple-800 border border-purple-100">
                                    <strong>Tip:</strong> {target.contactStrategy}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
          </div>
      </div>
    </div>
  );
};

const StrategyCard = ({ title, icon, items }: { title: string, icon: React.ReactNode, items: string[] }) => (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <h4 className="font-bold text-slate-800 mb-3 flex items-center gap-2 text-sm uppercase tracking-wide">
            {icon} {title}
        </h4>
        <ul className="space-y-2">
            {items.map((item, i) => (
                <li key={i} className="text-xs text-slate-600 flex gap-2">
                    <span className="text-slate-400">•</span>
                    {item}
                </li>
            ))}
        </ul>
    </div>
);

export default LandAcquisitionLevel5;