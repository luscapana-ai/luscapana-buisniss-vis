import React, { useState } from 'react';
import { StaffingData } from '../types';
import { generateStaffingPlan } from '../services/gemini';
import { 
  Users, Loader2, ClipboardCheck, Clock, UserPlus, Briefcase
} from 'lucide-react';

interface Props {
  data: StaffingData;
  setData: (data: StaffingData) => void;
  activeLevels: string[];
}

const StaffingPortal: React.FC<Props> = ({ data, setData, activeLevels }) => {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const context = activeLevels.join(', ');
    const plan = await generateStaffingPlan(context);
    setData({ roles: plan, rota: '' }); // Simplified for single string return currently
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

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      
      <div className="bg-blue-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Users size={200} />
        </div>
        <div className="relative z-10">
           <h1 className="text-3xl font-bold mb-2">Staffing & HR Portal</h1>
           <p className="text-blue-200 text-lg max-w-2xl">
              Manage your team across the Hub, Market, Boat, and Print Shop.
           </p>
           <div className="mt-4 flex gap-2">
               {activeLevels.map((lvl, i) => (
                   <span key={i} className="bg-blue-800 px-3 py-1 rounded-full text-xs font-medium border border-blue-700">
                       {lvl}
                   </span>
               ))}
           </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <UserPlus className="text-blue-600" size={20}/> Team Generator
                  </h3>
                  <p className="text-sm text-slate-600 mb-4">
                      Based on your current expansion levels, generate a required role list and weekly shift rota structure.
                  </p>
                  <button 
                    onClick={handleGenerate}
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors"
                  >
                     {loading ? <Loader2 className="animate-spin"/> : <ClipboardCheck/>}
                     Generate Structure
                  </button>
              </div>

              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                  <h3 className="font-bold text-slate-700 mb-4 flex items-center gap-2">
                      <Clock className="text-slate-500" size={20}/> Standard Shifts
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-600">
                      <li className="flex justify-between">
                          <span>Early Bird (Prep)</span>
                          <span className="font-mono bg-white px-2 rounded border">06:00 - 14:00</span>
                      </li>
                      <li className="flex justify-between">
                          <span>Core Day</span>
                          <span className="font-mono bg-white px-2 rounded border">09:00 - 17:00</span>
                      </li>
                      <li className="flex justify-between">
                          <span>Late (Events)</span>
                          <span className="font-mono bg-white px-2 rounded border">15:00 - 23:00</span>
                      </li>
                  </ul>
              </div>
          </div>

          <div className="lg:col-span-2">
            {data.roles ? (
                 <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-fade-in">
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                        <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                            <Briefcase size={24} />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">HR Strategy Document</h2>
                            <p className="text-sm text-slate-500">Oxford Branch Operations</p>
                        </div>
                    </div>
                    <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                        {renderContent(data.roles)}
                    </div>
                 </div>
            ) : (
                <div className="h-full bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400">
                    <Users size={64} className="mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-600 mb-2">Team Not Defined</h3>
                    <p className="max-w-md">
                        Click generate to create a comprehensive staffing plan covering all your active business modules.
                    </p>
                </div>
            )}
          </div>
      </div>
    </div>
  );
};

export default StaffingPortal;