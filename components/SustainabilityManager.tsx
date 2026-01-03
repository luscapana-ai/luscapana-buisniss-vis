import React, { useState } from 'react';
import { generateEcoAudit } from '../services/gemini';
import { 
  Leaf, Loader2, Award, Zap, Truck, Recycle, CheckCircle, AlertTriangle 
} from 'lucide-react';

interface Props {
  mobilePower: string;
  mobileVehicle: string;
  printMaterial: string; // implied from print shop prompt logic usually, but we'll ask user here if missing
}

const SustainabilityManager: React.FC<Props> = ({ mobilePower, mobileVehicle }) => {
  const [report, setReport] = useState('');
  const [loading, setLoading] = useState(false);
  const [wasteStrategy, setWasteStrategy] = useState('Standard');

  const handleGenerate = async () => {
    setLoading(true);
    const context = `
      Mobile Vehicle: ${mobileVehicle || 'Not defined'}
      Mobile Power: ${mobilePower || 'Not defined'}
      Waste Strategy: ${wasteStrategy}
      Location: Oxford, UK (Strict Zero Emission Zone)
    `;
    const result = await generateEcoAudit(context);
    setReport(result);
    setLoading(false);
  };

  const calculateEcoScore = () => {
      let score = 50; // Base
      if (mobilePower === 'Lithium/Solar') score += 20;
      if (mobileVehicle === 'Electric TukTuk') score += 20;
      if (mobileVehicle === 'Vintage Van') score -= 10; // Diesel
      if (wasteStrategy === 'Zero Waste / Reusables') score += 15;
      return Math.min(100, Math.max(0, score));
  };

  const score = calculateEcoScore();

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
      
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Leaf size={200} />
        </div>
        <div className="relative z-10 flex justify-between items-center">
           <div>
               <h1 className="text-3xl font-bold mb-2">Oxford Eco-Audit</h1>
               <p className="text-emerald-100 text-lg max-w-2xl">
                  Ensure Luscapana thrives in Oxford's Zero Emission Zone. Audit your fleet, power, and waste strategy.
               </p>
           </div>
           <div className="hidden md:block text-center bg-white/10 rounded-xl p-4 backdrop-blur-md border border-white/20">
               <span className="block text-emerald-200 text-xs uppercase tracking-wider font-bold mb-1">Eco Score</span>
               <span className={`text-4xl font-bold ${score >= 80 ? 'text-green-300' : score >= 50 ? 'text-yellow-300' : 'text-red-300'}`}>
                   {score}/100
               </span>
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <Zap className="text-emerald-600" size={20}/> Inputs
                  </h3>
                  
                  <div className="space-y-4">
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <span className="block text-xs font-bold text-slate-500 uppercase mb-1">Vehicle (Level 1)</span>
                          <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                              <Truck size={16}/> {mobileVehicle || "Not selected"}
                          </div>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                          <span className="block text-xs font-bold text-slate-500 uppercase mb-1">Power Source</span>
                          <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                              <Zap size={16}/> {mobilePower || "Not selected"}
                          </div>
                      </div>
                      
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Waste Policy</label>
                          <select 
                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                            value={wasteStrategy}
                            onChange={(e) => setWasteStrategy(e.target.value)}
                          >
                              <option>Standard Recycling</option>
                              <option>Compostable Packaging Only</option>
                              <option>Zero Waste / Reusables</option>
                          </select>
                      </div>

                      <button 
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-emerald-200"
                      >
                        {loading ? <Loader2 className="animate-spin"/> : <Award/>}
                        Run Audit
                      </button>
                  </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <Recycle className="text-green-500" size={20}/> Quick Tips
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-600">
                      <li className="flex gap-2">
                          <CheckCircle size={16} className="text-green-500 flex-shrink-0"/>
                          <span>Switch to <strong>Oat Milk</strong> default (lower carbon than dairy).</span>
                      </li>
                      <li className="flex gap-2">
                          <CheckCircle size={16} className="text-green-500 flex-shrink-0"/>
                          <span>Use <strong>PLA Filament</strong> (corn starch) instead of ABS for 3D printing.</span>
                      </li>
                      <li className="flex gap-2">
                          <AlertTriangle size={16} className="text-orange-500 flex-shrink-0"/>
                          <span><strong>Diesel Generators</strong> are banned in some Oxford markets.</span>
                      </li>
                  </ul>
              </div>
          </div>

          <div className="lg:col-span-2">
            {report ? (
                 <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full">
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                        <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                            <Leaf size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Sustainability Report</h2>
                            <p className="text-sm text-slate-500">Oxford City Council Compliance Check</p>
                        </div>
                    </div>
                    <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                        {renderContent(report)}
                    </div>
                 </div>
            ) : (
                <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                    <Leaf size={64} className="mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-600 mb-2">Green Your Business</h3>
                    <p className="max-w-md">
                        Generate an audit to see how your operational choices impact your carbon footprint and Oxford regulatory compliance.
                    </p>
                </div>
            )}
          </div>
      </div>
    </div>
  );
};

export default SustainabilityManager;