
import React from 'react';
import { BusinessIdentity, Tab } from '../types';
import { 
  LayoutDashboard, Truck, Store, Anchor, Printer, MapPin, Gamepad2, FileText, TrendingUp, Wifi, Briefcase, ClipboardList, ArrowRight
} from 'lucide-react';

interface Props {
  identity: BusinessIdentity;
  planExists: boolean;
  onNavigate: (tab: Tab) => void;
  mobileCost: number;
  marketCost: number;
  boatCost: number;
  printShopCost: number;
  franchiseCost: number;
}

const Dashboard: React.FC<Props> = ({ 
  identity, planExists, onNavigate,
  mobileCost, marketCost, boatCost, printShopCost, franchiseCost
}) => {
  const conceptDefined = identity.hobby || identity.sport || identity.game;
  const totalInvestment = mobileCost + marketCost + boatCost + printShopCost + franchiseCost;

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
            <LayoutDashboard size={200} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
                <h1 className="text-3xl font-bold mb-2">Empire Dashboard</h1>
                <p className="text-indigo-200 text-lg max-w-2xl">
                    Command center for Luscapana Oxford. Track expansion, financials, and strategy.
                </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl min-w-[240px]">
                <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-1">Total Est. Investment</p>
                <div className="text-3xl font-mono font-bold text-white">£{totalInvestment.toLocaleString()}</div>
                <div className="text-xs text-indigo-200 mt-1">Across 5 active levels</div>
            </div>
        </div>
      </div>

      {/* STARTUP QUICK ACTION */}
      <div className="bg-indigo-600 p-6 rounded-2xl text-white flex flex-col md:flex-row justify-between items-center gap-4 shadow-lg border-b-4 border-indigo-800">
          <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl">
                  <ClipboardList size={32} />
              </div>
              <div>
                  <h3 className="text-xl font-bold">New: Startup Blueprint</h3>
                  <p className="text-indigo-100 text-sm">Step-by-step procedures and capital costs for Oxford.</p>
              </div>
          </div>
          <button 
            onClick={() => onNavigate(Tab.STARTUP_GUIDE)}
            className="bg-white text-indigo-600 font-bold py-2 px-6 rounded-lg hover:bg-indigo-50 flex items-center gap-2 transition-all"
          >
              View Guide <ArrowRight size={18} />
          </button>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full">
            <div className="flex justify-between items-start mb-4">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <Store className="text-indigo-500" size={20}/> Concept ID
                </h3>
                <button onClick={() => onNavigate(Tab.PLANNER)} className="text-xs text-indigo-600 hover:text-indigo-800 font-medium bg-indigo-50 px-2 py-1 rounded">Edit</button>
            </div>
            {conceptDefined ? (
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {identity.hobby && <span className="bg-pink-100 text-pink-800 text-xs px-2 py-1 rounded-md font-bold">{identity.hobby}</span>}
                        {identity.sport && <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-md font-bold">{identity.sport}</span>}
                        {identity.game && <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-md font-bold">{identity.game}</span>}
                    </div>
                    <p className="text-sm text-slate-600 italic border-l-2 border-indigo-200 pl-3">"{identity.focus}"</p>
                </div>
            ) : (
                <div className="text-center py-10">
                    <button onClick={() => onNavigate(Tab.PLANNER)} className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg">Launch Planner</button>
                </div>
            )}
        </div>

        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Briefcase className="text-blue-500" size={20}/> Operations Map
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                 <StatusItem label="L1: Mobile Unit" done={true} cost={mobileCost} onClick={() => onNavigate(Tab.LEVEL_1_MOBILE)} icon={<Truck size={16}/>} color="text-emerald-600" bg="bg-emerald-50" />
                 <StatusItem label="L2: Market Stall" done={true} cost={marketCost} onClick={() => onNavigate(Tab.MARKET_STALL)} icon={<Store size={16}/>} color="text-orange-600" bg="bg-orange-50" />
                 <StatusItem label="L3: Boat Cafe" done={true} cost={boatCost} onClick={() => onNavigate(Tab.BOAT_CAFE)} icon={<Anchor size={16}/>} color="text-cyan-600" bg="bg-cyan-50" />
                 <StatusItem label="L4: Print Shop" done={true} cost={printShopCost} onClick={() => onNavigate(Tab.LEVEL_4_PRINTING)} icon={<Printer size={16}/>} color="text-violet-600" bg="bg-violet-50" />
                 <StatusItem label="L5: Land Scout" done={true} cost={franchiseCost} onClick={() => onNavigate(Tab.LEVEL_5_LAND)} icon={<MapPin size={16}/>} color="text-emerald-600" bg="bg-emerald-50" />
            </div>
        </div>
      </div>
    </div>
  );
};

const StatusItem = ({ label, done, cost, onClick, icon, color, bg }: any) => (
    <div onClick={onClick} className="flex flex-col p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md bg-white border-slate-200">
        <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg ${bg} ${color}`}>{icon}</div>
            <span className="text-sm font-bold text-slate-800">{label}</span>
        </div>
        <div className="flex justify-between items-end mt-auto">
            <span className="text-xs font-mono font-bold text-slate-600">£{cost.toLocaleString()}</span>
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
        </div>
    </div>
);

export default Dashboard;
