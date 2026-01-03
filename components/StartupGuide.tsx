
import React, { useState } from 'react';
import { BusinessIdentity, StartupRoadmap } from '../types';
import { generateStartupRoadmap } from '../services/gemini';
import { 
  ClipboardList, Loader2, Sparkles, Gavel, Cog, ShieldCheck, 
  PoundSterling, Info, CheckCircle2, AlertTriangle, TrendingDown
} from 'lucide-react';

interface Props {
  identity: BusinessIdentity;
}

const StartupGuide: React.FC<Props> = ({ identity }) => {
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState<StartupRoadmap | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateStartupRoadmap(identity);
    setRoadmap(result);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-2 flex items-center gap-3">
              <ClipboardList className="text-indigo-600" />
              Startup Blueprint
            </h2>
            <p className="text-slate-500">
              How to start your hybrid Hobby, Sport, Game, and Cafe business in Oxford.
            </p>
          </div>
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl flex items-center gap-2 shadow-lg transition-all disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
            {roadmap ? 'Update Roadmap' : 'Generate Guide'}
          </button>
        </div>

        {!roadmap && !loading && (
          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-12 text-center text-slate-400">
            <Info size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">No Roadmap Generated</p>
            <p className="max-w-md mx-auto mt-2">
              Click the button above to analyze your business focus and generate a localized startup strategy for Oxford.
            </p>
          </div>
        )}

        {loading && (
          <div className="py-20 flex flex-col items-center justify-center text-slate-500">
            <Loader2 size={64} className="animate-spin text-indigo-600 mb-4" />
            <p className="text-xl font-bold">Consulting Legal & Financial Frameworks...</p>
            <p>Reviewing Oxford City Council requirements for {identity.location}...</p>
          </div>
        )}

        {roadmap && (
          <div className="space-y-12 animate-fade-in">
            {/* PROCEDURES SECTION */}
            <div className="grid md:grid-cols-3 gap-6">
              <ProcedureCard 
                title="Legal Setup" 
                icon={<Gavel className="text-blue-500" />} 
                items={roadmap.procedures.legal} 
              />
              <ProcedureCard 
                title="Operational Prep" 
                icon={<Cog className="text-slate-600" />} 
                items={roadmap.procedures.operational} 
              />
              <ProcedureCard 
                title="Compliance" 
                icon={<ShieldCheck className="text-emerald-500" />} 
                items={roadmap.procedures.compliance} 
              />
            </div>

            {/* FINANCIAL SECTION */}
            <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <PoundSterling size={160} />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <PoundSterling className="text-emerald-400" size={32} />
                  <h3 className="text-2xl font-bold">Estimated Capital Requirements</h3>
                </div>
                
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div className="md:col-span-1 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl">
                    <p className="text-xs font-bold text-emerald-300 uppercase tracking-widest mb-1">Total Startup Cost</p>
                    <div className="text-4xl font-black">
                      £{roadmap.estimatedCosts.low.toLocaleString()} - £{roadmap.estimatedCosts.high.toLocaleString()}
                    </div>
                    <p className="text-xs text-slate-400 mt-2">Estimates for a medium-scale Oxford venue.</p>
                  </div>
                  
                  <div className="md:col-span-2">
                    <div className="bg-white/5 rounded-xl overflow-hidden border border-white/10">
                      <table className="w-full text-sm">
                        <thead className="bg-white/10 text-left">
                          <tr>
                            <th className="p-3">Cost Item</th>
                            <th className="p-3 text-right">Est. Cost</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                          {roadmap.estimatedCosts.breakdown.map((item, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors">
                              <td className="p-3 text-slate-300">{item.item}</td>
                              <td className="p-3 text-right font-mono text-emerald-400 font-bold">{item.cost}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STRATEGY TIPS */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
                <h4 className="font-bold text-amber-800 flex items-center gap-2 mb-3">
                  <AlertTriangle size={18} /> Startup Red Flags
                </h4>
                <p className="text-sm text-amber-700 leading-relaxed">
                  Avoid signing a lease before checking Use Class E compatibility with your hobby/sport. Oxford's Planning Department is notoriously thorough.
                </p>
              </div>
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-6">
                <h4 className="font-bold text-indigo-800 flex items-center gap-2 mb-3">
                  <TrendingDown size={18} /> Cost-Saving Hacks
                </h4>
                <p className="text-sm text-indigo-700 leading-relaxed">
                  Partner with Oxford Brookes or University clubs for initial equipment rental to lower your Day-1 capital expenditure.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ProcedureCard = ({ title, icon, items }: { title: string; icon: React.ReactNode; items: string[] }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      <h3 className="font-bold text-slate-800 uppercase tracking-wide text-xs">{title}</h3>
    </div>
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-sm text-slate-600">
          <CheckCircle2 size={16} className="text-indigo-400 mt-0.5 flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default StartupGuide;
