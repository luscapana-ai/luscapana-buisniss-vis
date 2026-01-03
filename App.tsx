
import React, { useState, useEffect } from 'react';
import { Tab, BusinessIdentity, MenuProduct, MarketStallData, BoatCafeData, PrintShopData, MobileCafeData, LandData, EventData, MerchData, GameLibraryData } from './types';
import PlanGenerator from './components/PlanGenerator';
import CostAnalysis from './components/CostAnalysis';
import ResourceHub from './components/ResourceHub';
import Dashboard from './components/Dashboard';
import MobileCafeLevel1 from './components/MobileCafeLevel1';
import MarketStallLevel2 from './components/MarketStallLevel2';
import BoatCafeLevel3 from './components/BoatCafeLevel3';
import PrintShopLevel4 from './components/PrintShopLevel4';
import LandAcquisitionLevel5 from './components/LandAcquisitionLevel5';
import EventPlanner from './components/EventPlanner';
import MenuBuilder from './components/MenuBuilder';
import MerchStore from './components/MerchStore';
import OnlineOpsCenter from './components/OnlineOpsCenter';
import GameLibrary from './components/GameLibrary';
import StartupGuide from './components/StartupGuide';
import Notepad from './components/Notepad';
import { 
  LayoutDashboard, Calculator, BookOpen, 
  Instagram, Facebook, Linkedin, Youtube, FileText, Store, Anchor, Printer, Truck, Globe, Palette, NotebookPen, Ticket, ShoppingBag, Wifi, Download, MapPin, Gamepad2, ClipboardList
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [showNotepad, setShowNotepad] = useState(false);
  
  const safeParse = <T,>(key: string, fallback: T): T => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (e) {
      return fallback;
    }
  };

  const [identity, setIdentity] = useState<BusinessIdentity>(() => safeParse('luscapana_identity', {
      hobby: '',
      sport: '',
      game: '',
      focus: 'A cafe that has multiple sports screening',
      location: 'Jericho, Oxford'
  }));

  const [plan, setPlan] = useState<string>(() => localStorage.getItem('luscapana_plan') || '');
  const [competitorAnalysis, setCompetitorAnalysis] = useState<string>(() => localStorage.getItem('luscapana_competitor') || '');
  const [menuItems, setMenuItems] = useState<MenuProduct[]>(() => safeParse('luscapana_menu', []));
  const [mobilePlan, setMobilePlan] = useState<MobileCafeData>(() => safeParse('luscapana_mobile', { concept: '', strategy: '', vehicleType: 'Vintage Van', powerSource: 'LPG/Generator', tradingPitch: 'Industrial Estate' }));
  const [marketPlan, setMarketPlan] = useState<MarketStallData>(() => safeParse('luscapana_market', { concept: '', strategy: '' }));
  const [boatPlan, setBoatPlan] = useState<BoatCafeData>(() => safeParse('luscapana_boat', { concept: '', strategy: '' }));
  const [printShopData, setPrintShopData] = useState<PrintShopData>(() => safeParse('luscapana_print', { targetHobby: '', itemToPrint: '', productionPlan: '' }));
  const [landData, setLandData] = useState<LandData>(() => safeParse('luscapana_land', { requirements: '', preferredDistrict: '', strategyReport: '', estimatedBudget: 0, propertyType: 'Industrial Unit' }));
  const [eventData, setEventData] = useState<EventData>(() => safeParse('luscapana_event', { title: '', type: 'Tournament', targetAudience: '', strategy: '', ticketPrice: 0, capacity: 0, costPerHead: 0 }));
  const [merchData, setMerchData] = useState<MerchData>(() => safeParse('luscapana_merch', { collectionTheme: '', aiConcepts: '', items: [] }));
  const [notes, setNotes] = useState<Record<string, string>>(() => safeParse('luscapana_notes', {}));
  const [gameLibraryData, setGameLibraryData] = useState<GameLibraryData>(() => safeParse('luscapana_games', { items: [], wishlistGenre: '' }));

  useEffect(() => localStorage.setItem('luscapana_identity', JSON.stringify(identity)), [identity]);
  useEffect(() => localStorage.setItem('luscapana_plan', plan), [plan]);
  useEffect(() => localStorage.setItem('luscapana_menu', JSON.stringify(menuItems)), [menuItems]);
  useEffect(() => localStorage.setItem('luscapana_land', JSON.stringify(landData)), [landData]);
  useEffect(() => localStorage.setItem('luscapana_notes', JSON.stringify(notes)), [notes]);

  const updateIdentity = (key: keyof BusinessIdentity, value: string) => {
    setIdentity(prev => ({ ...prev, [key]: value }));
  };

  const getMobileCost = () => mobilePlan.vehicleType === 'Vintage Van' ? 30000 : 15000;
  const getMarketCost = () => 3250;
  const getBoatCost = () => boatPlan.hullType === 'Narrowboat' ? 65000 : 22000;
  const getPrintShopCost = () => 4100;
  const getLandCost = () => 5000;

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD:
          return <Dashboard 
            identity={identity} 
            planExists={!!plan}
            onNavigate={setActiveTab}
            mobileCost={getMobileCost()}
            marketCost={getMarketCost()}
            boatCost={getBoatCost()}
            printShopCost={getPrintShopCost()}
            franchiseCost={getLandCost()}
          />;
      case Tab.STARTUP_GUIDE:
        return <StartupGuide identity={identity} />;
      case Tab.PLANNER:
        return <PlanGenerator 
            identity={identity} 
            onUpdateIdentity={updateIdentity} 
            plan={plan}
            setPlan={setPlan}
            competitorAnalysis={competitorAnalysis}
            setCompetitorAnalysis={setCompetitorAnalysis}
        />;
      case Tab.COSTS:
        return <CostAnalysis identity={identity} menuItems={menuItems} setMenuItems={setMenuItems} />;
      case Tab.LEVEL_1_MOBILE:
        return <MobileCafeLevel1 data={mobilePlan} setData={setMobilePlan} />;
      case Tab.MARKET_STALL:
        return <MarketStallLevel2 data={marketPlan} setData={setMarketPlan} />;
      case Tab.BOAT_CAFE:
        return <BoatCafeLevel3 data={boatPlan} setData={setBoatPlan} />;
      case Tab.LEVEL_4_PRINTING:
        return <PrintShopLevel4 data={printShopData} setData={setPrintShopData} />;
      case Tab.LEVEL_5_LAND:
        return <LandAcquisitionLevel5 data={landData} setData={setLandData} />;
      case Tab.EVENT_PLANNER:
        return <EventPlanner data={eventData} setData={setEventData} />;
      case Tab.GAME_LIBRARY:
        return <GameLibrary data={gameLibraryData} setData={setGameLibraryData} />;
      case Tab.MENU_DESIGN:
        return <MenuBuilder menuItems={menuItems} />;
      case Tab.MERCHANDISE:
        return <MerchStore data={merchData} setData={setMerchData} identity={identity} />;
      case Tab.ONLINE_OPS:
        return <OnlineOpsCenter />;
      case Tab.RESOURCES:
        return <ResourceHub />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <aside className="w-20 md:w-64 bg-white border-r border-slate-200 fixed h-full z-50 transition-all flex flex-col no-print">
        <div className="h-20 flex items-center justify-center md:justify-start md:px-6 border-b border-slate-100 flex-shrink-0">
           <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">L</div>
           <span className="ml-3 font-bold text-xl text-slate-800 hidden md:block">Luscapana</span>
        </div>
        <nav className="p-4 space-y-2 flex-1 overflow-y-auto">
          <NavButton active={activeTab === Tab.DASHBOARD} onClick={() => setActiveTab(Tab.DASHBOARD)} icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavButton active={activeTab === Tab.STARTUP_GUIDE} onClick={() => setActiveTab(Tab.STARTUP_GUIDE)} icon={<ClipboardList size={20} className="text-indigo-600" />} label="Startup Blueprint" />
          <NavButton active={activeTab === Tab.PLANNER} onClick={() => setActiveTab(Tab.PLANNER)} icon={<FileText size={20} />} label="Strategic Plan" />
          <NavButton active={activeTab === Tab.COSTS} onClick={() => setActiveTab(Tab.COSTS)} icon={<Calculator size={20} />} label="Menu Strategy" />
          <div className="pt-4 pb-1 border-t border-slate-100">
             <p className="px-3 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 hidden md:block">Expansions</p>
             <NavButton active={activeTab === Tab.LEVEL_1_MOBILE} onClick={() => setActiveTab(Tab.LEVEL_1_MOBILE)} icon={<Truck size={20} className="text-emerald-500" />} label="L1: Mobile Unit" />
             <NavButton active={activeTab === Tab.MARKET_STALL} onClick={() => setActiveTab(Tab.MARKET_STALL)} icon={<Store size={20} className="text-orange-500" />} label="L2: Market Stall" />
             <NavButton active={activeTab === Tab.BOAT_CAFE} onClick={() => setActiveTab(Tab.BOAT_CAFE)} icon={<Anchor size={20} className="text-cyan-500" />} label="L3: Boat Cafe" />
             <NavButton active={activeTab === Tab.LEVEL_4_PRINTING} onClick={() => setActiveTab(Tab.LEVEL_4_PRINTING)} icon={<Printer size={20} className="text-violet-500" />} label="L4: Print Shop" />
             <NavButton active={activeTab === Tab.LEVEL_5_LAND} onClick={() => setActiveTab(Tab.LEVEL_5_LAND)} icon={<MapPin size={20} className="text-emerald-600" />} label="L5: Land Scout" />
          </div>
        </nav>
      </aside>
      <main className="flex-1 ml-20 md:ml-64 p-8 md:p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-semibold text-slate-800">
                {activeTab === Tab.STARTUP_GUIDE ? 'Startup Blueprint' : 'Executive Overview'}
            </h2>
            <button onClick={() => setShowNotepad(!showNotepad)} className="p-2 text-slate-500 hover:text-indigo-600">
                <NotebookPen size={24} />
            </button>
        </header>
        {renderContent()}
      </main>
      <Notepad isOpen={showNotepad} onClose={() => setShowNotepad(false)} activeTab={activeTab} notes={notes} setNotes={setNotes} />
    </div>
  );
}

const NavButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button onClick={onClick} className={`w-full flex items-center p-3 rounded-lg transition-all ${active ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'}`}>
    <span className={`${active ? 'text-indigo-600' : 'text-slate-400'}`}>{icon}</span>
    <span className="ml-3 hidden md:block">{label}</span>
  </button>
);

export default App;
