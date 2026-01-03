import React, { useState } from 'react';
import { LUSCAPANA_CATALOG, ActivityDetail, FavoriteItem } from '../types';
import { generateActivityDatabaseEntry } from '../services/gemini';
import { 
  Search, Database, Loader2, Info, ShoppingBag, Users, AlertTriangle, 
  Building, TrendingUp, Sparkles, ClipboardList, Thermometer, Briefcase, Scale, ShieldCheck, Heart 
} from 'lucide-react';

interface Props {
  favorites: FavoriteItem[];
  onToggleFavorite: (item: FavoriteItem) => void;
}

const ActivityDatabase: React.FC<Props> = ({ favorites, onToggleFavorite }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'favorites' | 'hobbies' | 'sports' | 'games'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
  const [activityData, setActivityData] = useState<Record<string, ActivityDetail>>({});
  const [loading, setLoading] = useState(false);
  const [activeDetailTab, setActiveDetailTab] = useState<'strategy' | 'operations' | 'compliance'>('strategy');

  // Flatten the catalog for searching
  const allActivities = [
    ...LUSCAPANA_CATALOG.hobbies.map(n => ({ name: n, cat: 'hobbies' })),
    ...LUSCAPANA_CATALOG.sports.map(n => ({ name: n, cat: 'sports' })),
    ...LUSCAPANA_CATALOG.games.map(n => ({ name: n, cat: 'games' }))
  ];

  const filteredList = allActivities.filter(item => {
    const isFav = favorites.some(f => f.name === item.name);
    
    if (selectedCategory === 'favorites' && !isFav) return false;
    if (selectedCategory !== 'all' && selectedCategory !== 'favorites' && item.cat !== selectedCategory) return false;

    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleSelect = async (name: string, category: string) => {
    setSelectedActivity(name);
    setActiveDetailTab('strategy'); // Reset tab
    
    if (activityData[name]) return;

    setLoading(true);
    try {
      const details = await generateActivityDatabaseEntry(name, category);
      if (details) {
        setActivityData(prev => ({ ...prev, [name]: details }));
      }
    } catch (err) {
      console.error("Failed to fetch details", err);
    }
    setLoading(false);
  };

  const currentDetail = selectedActivity ? activityData[selectedActivity] : null;
  const isSelectedFav = selectedActivity ? favorites.some(f => f.name === selectedActivity) : false;

  const renderDetailContent = () => {
    if (!currentDetail) return null;

    switch (activeDetailTab) {
      case 'strategy':
        return (
          <div role="tabpanel" id="panel-strategy" aria-labelledby="tab-strategy" className="space-y-6 animate-fade-in">
             <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100">
                <h3 className="text-indigo-900 font-bold mb-3 flex items-center gap-2">
                  <Sparkles size={18} className="text-indigo-600" aria-hidden="true"/> The Luscapana Twist
                </h3>
                <p className="text-indigo-800 text-sm leading-relaxed">
                  {currentDetail.integrationStrategy || "Loading strategy..."}
                </p>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                   <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <TrendingUp size={18} className="text-emerald-500" aria-hidden="true"/> Revenue Streams
                   </h3>
                   <ul className="space-y-3">
                      {currentDetail.revenueStreams?.map((stream, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                           <span className="bg-emerald-100 text-emerald-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold flex-shrink-0" aria-hidden="true">{i+1}</span>
                           {stream}
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                   <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <Users size={18} className="text-blue-500" aria-hidden="true"/> Target Audience
                   </h3>
                   <p className="text-sm text-slate-600 leading-relaxed">
                      {currentDetail.targetAudience}
                   </p>
                </div>
             </div>
          </div>
        );
      case 'operations':
        return (
          <div role="tabpanel" id="panel-operations" aria-labelledby="tab-operations" className="space-y-6 animate-fade-in">
             <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                   <ClipboardList size={18} className="text-slate-500" aria-hidden="true"/> Daily Operations
                </h3>
                <div className="space-y-4">
                  {currentDetail.operationalSteps?.map((step, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="flex-col items-center hidden md:flex" aria-hidden="true">
                         <div className="w-px h-full bg-slate-200"></div>
                      </div>
                      <div className="flex-1 bg-slate-50 p-3 rounded-lg text-sm text-slate-700">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>
             </div>

             <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                   <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <ShoppingBag size={18} className="text-orange-500" aria-hidden="true"/> Equipment Checklist
                   </h3>
                   <ul className="space-y-2">
                      {currentDetail.equipmentNeeded?.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                           <div className="w-1.5 h-1.5 bg-orange-400 rounded-full" aria-hidden="true"></div>
                           {item}
                        </li>
                      ))}
                   </ul>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                   <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <Thermometer size={18} className="text-red-400" aria-hidden="true"/> Seasonal Considerations
                   </h3>
                   <p className="text-sm text-slate-600 leading-relaxed">
                      {currentDetail.seasonalNotes || "Standard operation year-round."}
                   </p>
                </div>
             </div>
          </div>
        );
      case 'compliance':
        return (
           <div role="tabpanel" id="panel-compliance" aria-labelledby="tab-compliance" className="space-y-6 animate-fade-in">
              <div className="bg-amber-50 rounded-xl p-6 border border-amber-100">
                 <h3 className="text-amber-900 font-bold mb-3 flex items-center gap-2">
                    <ShieldCheck size={18} className="text-amber-600" aria-hidden="true"/> Regulation & Safety
                 </h3>
                 <p className="text-amber-800 text-sm leading-relaxed">
                    {currentDetail.regulationNotes}
                 </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                 <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                       <Building size={18} className="text-indigo-500" aria-hidden="true"/> Oxford Partners
                    </h3>
                    <ul className="space-y-2">
                       {currentDetail.oxfordPartners?.map((item, i) => (
                         <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                            <Briefcase size={14} className="mt-0.5 text-slate-400" aria-hidden="true"/>
                            {item}
                         </li>
                       ))}
                    </ul>
                 </div>
                 <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                       <Scale size={18} className="text-slate-500" aria-hidden="true"/> Cost Tier Analysis
                    </h3>
                    <div className="flex items-center gap-3 mb-2">
                       <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                          currentDetail.startupCostTier?.includes('High') ? 'bg-red-100 text-red-700' :
                          currentDetail.startupCostTier?.includes('Medium') ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                       }`}>
                          {currentDetail.startupCostTier}
                       </span>
                    </div>
                    <p className="text-xs text-slate-500">
                       Estimated initial capital required for equipment, stock, and basic setup in Oxford.
                    </p>
                 </div>
              </div>
           </div>
        );
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-140px)] gap-6">
      
      {/* Left Sidebar */}
      <div className="md:w-1/3 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
            <Database size={20} className="text-indigo-600" aria-hidden="true" />
            Activity Database
          </h2>
          
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} aria-hidden="true" />
            <input
              type="text"
              aria-label="Search catalog for hobbies, sports, or games"
              placeholder="Search catalog..."
              className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide" role="tablist" aria-label="Category filters">
             <button 
                role="tab"
                aria-selected={selectedCategory === 'all'}
                aria-label="Filter by All"
                onClick={() => setSelectedCategory('all')} 
                className={`text-xs px-3 py-1.5 rounded-full capitalize whitespace-nowrap transition-colors ${selectedCategory === 'all' ? 'bg-slate-800 text-white font-medium' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                All
              </button>
              <button 
                role="tab"
                aria-selected={selectedCategory === 'favorites'}
                aria-label="Filter by Favorites"
                onClick={() => setSelectedCategory('favorites')} 
                className={`text-xs px-3 py-1.5 rounded-full capitalize whitespace-nowrap transition-colors flex items-center gap-1 ${selectedCategory === 'favorites' ? 'bg-rose-500 text-white font-medium' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                <Heart size={10} fill="currentColor" /> Favorites
              </button>
            {['hobbies', 'sports', 'games'].map(cat => (
              <button 
                key={cat}
                role="tab"
                aria-selected={selectedCategory === cat}
                aria-label={`Filter by ${cat}`}
                onClick={() => setSelectedCategory(cat as any)} 
                className={`text-xs px-3 py-1.5 rounded-full capitalize whitespace-nowrap transition-colors ${
                  selectedCategory === cat 
                    ? 'bg-slate-800 text-white font-medium' 
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredList.map((item) => {
            const isFav = favorites.some(f => f.name === item.name);
            return (
              <div key={item.name} className="flex gap-1 group">
                <button
                  onClick={() => handleSelect(item.name, item.cat)}
                  aria-label={`View business details for ${item.name} (${item.cat})`}
                  aria-current={selectedActivity === item.name ? 'true' : undefined}
                  className={`flex-1 text-left px-4 py-3 rounded-lg text-sm flex justify-between items-center transition-colors ${
                    selectedActivity === item.name 
                      ? 'bg-indigo-600 text-white font-medium shadow-md' 
                      : 'hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <span className="truncate">{item.name}</span>
                  <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
                    selectedActivity === item.name 
                      ? 'bg-white/20 text-white'
                      : item.cat === 'hobbies' ? 'bg-pink-100 text-pink-700' :
                        item.cat === 'sports' ? 'bg-emerald-100 text-emerald-700' :
                        'bg-orange-100 text-orange-700'
                  }`}>
                    {item.cat}
                  </span>
                </button>
                <button 
                  onClick={() => onToggleFavorite({ name: item.name, category: item.cat })}
                  className={`px-2 rounded-lg transition-colors flex items-center justify-center ${
                      isFav ? 'text-rose-500 bg-rose-50' : 'text-slate-300 hover:text-rose-400 hover:bg-slate-50'
                  }`}
                  aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
                >
                    <Heart size={16} fill={isFav ? "currentColor" : "none"} />
                </button>
              </div>
            );
          })}
          {filteredList.length === 0 && (
            <div className="p-8 text-center text-slate-400 text-sm">
              <Info size={24} className="mx-auto mb-2 opacity-50" aria-hidden="true"/>
              No activities found.
            </div>
          )}
        </div>
      </div>

      {/* Right Area: Detail View */}
      <div className="md:w-2/3 flex flex-col bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden relative" aria-live="polite">
        {selectedActivity ? (
          <>
            {loading && !currentDetail ? (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center text-slate-500">
                <Loader2 size={48} className="animate-spin mb-4 text-indigo-600" aria-hidden="true" />
                <p className="font-medium text-lg">Consulting Luscapana Archives...</p>
                <p className="text-sm mt-2 text-slate-400">Analyzing Oxford market data for {selectedActivity}</p>
              </div>
            ) : null}

            {currentDetail ? (
              <div className="flex-1 flex flex-col h-full">
                {/* Header Section */}
                <div className="bg-slate-900 p-8 text-white relative overflow-hidden flex-shrink-0">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Database size={120} aria-hidden="true" />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <span className="px-2 py-0.5 rounded border border-white/20 text-xs font-bold uppercase tracking-wider text-slate-300">
                              {currentDetail.category}
                            </span>
                            {currentDetail.isVerified && (
                                <span className="px-2 py-0.5 rounded bg-blue-500/20 border border-blue-500/30 text-blue-200 text-xs font-bold flex items-center gap-1">
                                    <ShieldCheck size={10} /> Verified Data
                                </span>
                            )}
                            {currentDetail.viabilityScore && (
                              <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold" aria-label={`Viability Score: ${currentDetail.viabilityScore} out of 10`}>
                                <TrendingUp size={12} aria-hidden="true"/> Score: {currentDetail.viabilityScore}/10
                              </div>
                            )}
                        </div>
                        <button
                           onClick={() => onToggleFavorite({ name: currentDetail.name, category: currentDetail.category })}
                           className={`p-2 rounded-full backdrop-blur-md border transition-all ${
                               isSelectedFav ? 'bg-rose-500 border-rose-600 text-white' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                           }`}
                        >
                            <Heart size={20} fill={isSelectedFav ? "currentColor" : "none"} />
                        </button>
                    </div>
                    
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">{currentDetail.name}</h1>
                    <p className="text-slate-300 text-lg leading-relaxed max-w-2xl">
                      {currentDetail.description}
                    </p>
                    
                    {currentDetail.viabilityReason && (
                        <p className="mt-4 text-sm text-slate-400 italic border-l-2 border-slate-600 pl-3">
                           "{currentDetail.viabilityReason}"
                        </p>
                    )}
                  </div>
                </div>

                {/* Tabs Navigation */}
                <div className="flex border-b border-slate-200 px-6 bg-white sticky top-0 z-20" role="tablist" aria-label="Business Detail Sections">
                  <button 
                    role="tab"
                    id="tab-strategy"
                    aria-selected={activeDetailTab === 'strategy'}
                    aria-controls="panel-strategy"
                    onClick={() => setActiveDetailTab('strategy')}
                    className={`px-4 py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeDetailTab === 'strategy' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    <Briefcase size={16} aria-hidden="true"/> Strategy
                  </button>
                  <button 
                    role="tab"
                    id="tab-operations"
                    aria-selected={activeDetailTab === 'operations'}
                    aria-controls="panel-operations"
                    onClick={() => setActiveDetailTab('operations')}
                    className={`px-4 py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeDetailTab === 'operations' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    <ClipboardList size={16} aria-hidden="true"/> Operations
                  </button>
                  <button 
                    role="tab"
                    id="tab-compliance"
                    aria-selected={activeDetailTab === 'compliance'}
                    aria-controls="panel-compliance"
                    onClick={() => setActiveDetailTab('compliance')}
                    className={`px-4 py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeDetailTab === 'compliance' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    <ShieldCheck size={16} aria-hidden="true"/> Compliance
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
                  {renderDetailContent()}
                </div>
              </div>
            ) : (
                !loading && (
                    <div className="flex-1 flex flex-col items-center justify-center text-red-400">
                        <AlertTriangle size={32} className="mb-2" aria-hidden="true" />
                        <p>Data unavailable. Please try again.</p>
                    </div>
                )
            )}
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 bg-slate-50/30">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6" aria-hidden="true">
                <Database size={32} className="text-slate-300" />
            </div>
            <p className="text-xl font-medium text-slate-600">Select an activity</p>
            <p className="text-sm max-w-sm text-center mt-2 text-slate-400">
              Unlock detailed business intelligence, operational roadmaps, and revenue strategies for any item in the Luscapana catalog.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivityDatabase;