
import React, { useState } from 'react';
import { SearchResult } from '../types';
import { searchMarketIntel, generateReviewResponse } from '../services/gemini';
import { 
  Globe, Search, ExternalLink, Instagram, Facebook, 
  MessageCircle, BarChart3, Wifi, Smartphone, AtSign, Loader2, Sparkles, TrendingUp, MessageSquareWarning, ThumbsDown, Send
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const mockStockData = [
  { day: 'Mon', price: 12.50 },
  { day: 'Tue', price: 12.85 },
  { day: 'Wed', price: 13.10 },
  { day: 'Thu', price: 12.95 },
  { day: 'Fri', price: 13.40 },
  { day: 'Sat', price: 13.80 },
  { day: 'Sun', price: 14.25 },
];

const OnlineOpsCenter: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  // Reputation Manager State
  const [reviewScenario, setReviewScenario] = useState('');
  const [generatedResponse, setGeneratedResponse] = useState('');
  const [loadingResponse, setLoadingResponse] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    const result = await searchMarketIntel(searchQuery);
    setSearchResult(result);
    setLoading(false);
  };

  const handleGenerateResponse = async () => {
      if(!reviewScenario) return;
      setLoadingResponse(true);
      const response = await generateReviewResponse(reviewScenario);
      setGeneratedResponse(response);
      setLoadingResponse(false);
  };

  const loadRandomScenario = () => {
      const scenarios = [
          "I drove all the way to Jericho and the boat wasn't there! No updates on Instagram. Wasted afternoon.",
          "Great concept but the 3D printer was broken and the staff didn't know when it would be fixed.",
          "Market stall food was cold. Not worth £8.50.",
          "Membership perks are a joke. Never any availability for the gaming tables.",
          "Love the idea but the coffee van generator is so loud it ruins the vibe."
      ];
      setReviewScenario(scenarios[Math.floor(Math.random() * scenarios.length)]);
      setGeneratedResponse('');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Globe size={200} />
        </div>
        <div className="relative z-10">
           <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
             <Wifi className="text-blue-400"/> Digital Command Bridge
           </h1>
           <p className="text-blue-200 text-lg max-w-2xl">
              Manage your online footprint. Social media matrix, website status, reputation management, and real-time AI market intelligence.
           </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Social Matrix */}
          <div className="lg:col-span-1 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <Smartphone className="text-pink-600" size={20}/> Social Matrix
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                      <SocialCard 
                        icon={<Instagram size={20}/>} 
                        name="Instagram" 
                        handle="@luscapana_ox" 
                        color="text-pink-600" 
                        bgColor="bg-pink-50"
                        url="https://instagram.com/"
                      />
                      <SocialCard 
                        icon={<MessageCircle size={20}/>} 
                        name="TikTok" 
                        handle="@luscapana" 
                        color="text-black" 
                        bgColor="bg-slate-100"
                        url="https://tiktok.com/"
                      />
                      <SocialCard 
                        icon={<Facebook size={20}/>} 
                        name="Facebook" 
                        handle="/luscapana" 
                        color="text-blue-600" 
                        bgColor="bg-blue-50"
                        url="https://facebook.com/"
                      />
                      <SocialCard 
                        icon={<AtSign size={20}/>} 
                        name="Discord" 
                        handle="Community" 
                        color="text-indigo-600" 
                        bgColor="bg-indigo-50"
                        url="https://discord.com/"
                      />
                  </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <BarChart3 className="text-emerald-600" size={20}/> Web Presence
                  </h3>
                  <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 border border-slate-100 rounded-lg">
                          <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-green-500"></div>
                              <span className="text-sm font-medium text-slate-700">Domain Name</span>
                          </div>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Active</span>
                      </div>
                      <div className="flex justify-between items-center p-3 border border-slate-100 rounded-lg">
                          <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                              <span className="text-sm font-medium text-slate-700">Google Business</span>
                          </div>
                          <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-1 rounded">Pending</span>
                      </div>
                      <button className="w-full text-xs text-blue-600 font-medium hover:underline text-center mt-2">
                          Manage DNS Settings
                      </button>
                  </div>
              </div>

              {/* Market Watch / Stock Card */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                      <TrendingUp className="text-blue-600" size={20}/> Market Watch
                  </h3>
                  <div className="p-4 border border-slate-100 rounded-lg bg-slate-50">
                      <div className="flex justify-between items-start mb-2">
                          <div>
                              <h4 className="text-lg font-bold text-slate-800 mb-1 stock-name">LUSC (Luscapana Index)</h4>
                              <p className="text-xs text-slate-500">Internal Valuation</p>
                          </div>
                          <span className="text-green-600 font-bold bg-green-100 px-2 py-1 rounded text-xs">+14.2%</span>
                      </div>
                      <div className="h-40 w-full mt-4">
                          <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={mockStockData}>
                                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                  <XAxis 
                                    dataKey="day" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{fontSize: 10, fill: '#94a3b8'}}
                                    dy={10}
                                  />
                                  <YAxis 
                                    hide 
                                    domain={['dataMin - 1', 'dataMax + 1']}
                                  />
                                  <Tooltip 
                                    contentStyle={{backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                                    itemStyle={{color: '#1e293b', fontWeight: 'bold'}}
                                    labelStyle={{display: 'none'}}
                                    formatter={(value: number) => [`£${value.toFixed(2)}`, 'Valuation']}
                                  />
                                  <Line 
                                    type="monotone" 
                                    dataKey="price" 
                                    stroke="#2563eb" 
                                    strokeWidth={2} 
                                    dot={{r: 3, fill: '#2563eb', strokeWidth: 0}}
                                    activeDot={{r: 5, strokeWidth: 0}}
                                  />
                              </LineChart>
                          </ResponsiveContainer>
                      </div>
                  </div>
              </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
              
              {/* Reputation Manager */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                  <div className="mb-6">
                      <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-2">
                          <MessageSquareWarning className="text-red-500" size={24}/> Reputation Manager
                      </h3>
                      <p className="text-slate-500 text-sm">
                          Simulate customer complaints and generate professional, diplomatic responses to protect your brand image in Oxford.
                      </p>
                  </div>

                  <div className="bg-red-50 rounded-xl p-4 border border-red-100 mb-4">
                      <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2 font-bold text-red-800 text-sm">
                              <ThumbsDown size={16}/> Simulated Negative Review
                          </div>
                          <button onClick={loadRandomScenario} className="text-xs text-red-600 hover:underline">
                              Load New Scenario
                          </button>
                      </div>
                      <textarea 
                          className="w-full bg-white p-3 rounded-lg border border-red-200 text-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 resize-none h-20"
                          value={reviewScenario}
                          onChange={(e) => setReviewScenario(e.target.value)}
                          placeholder="Click 'Load New Scenario' or type a complaint here..."
                      />
                  </div>

                  <button 
                      onClick={handleGenerateResponse}
                      disabled={loadingResponse || !reviewScenario}
                      className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-red-200 mb-6"
                  >
                      {loadingResponse ? <Loader2 className="animate-spin" size={18}/> : <Send size={18}/>}
                      Draft PR Response
                  </button>

                  {generatedResponse && (
                      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 relative">
                          <span className="absolute top-0 left-6 -translate-y-1/2 bg-white px-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                              Draft Response
                          </span>
                          <p className="text-slate-700 italic leading-relaxed">
                              "{generatedResponse}"
                          </p>
                      </div>
                  )}
              </div>

              {/* Market Intelligence */}
              <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col">
                  <div className="mb-6">
                      <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-2">
                          <Search className="text-blue-500" size={24}/> Live Market Radar
                      </h3>
                      <p className="text-slate-500 text-sm">
                          Use AI with Google Search Grounding to find real-time info on Oxford events, competitor pricing, or trends.
                      </p>
                  </div>

                  <form onSubmit={handleSearch} className="relative mb-8">
                      <input 
                        type="text" 
                        className="w-full p-4 pl-5 pr-14 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm text-lg"
                        placeholder="e.g. 'Upcoming food festivals in Oxford 2025' or 'Board game cafe prices UK'"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <button 
                        type="submit"
                        disabled={loading || !searchQuery}
                        className="absolute right-2 top-2 bottom-2 bg-blue-600 text-white rounded-lg px-4 flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 transition-colors"
                      >
                          {loading ? <Loader2 className="animate-spin"/> : <Sparkles/>}
                      </button>
                  </form>

                  <div className="flex-1 bg-slate-50 rounded-xl p-6 border border-slate-200 overflow-y-auto max-h-[300px]">
                      {searchResult ? (
                          <div className="animate-fade-in">
                              <h4 className="font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">Intelligence Summary</h4>
                              <div className="prose prose-sm prose-slate max-w-none mb-6">
                                  {searchResult.summary.split('\n').map((line, i) => (
                                      <p key={i}>{line}</p>
                                  ))}
                              </div>
                              
                              {searchResult.sources.length > 0 && (
                                  <div>
                                      <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Verified Sources</h5>
                                      <div className="grid gap-2">
                                          {searchResult.sources.map((source, idx) => (
                                              <a 
                                                key={idx} 
                                                href={source.url} 
                                                target="_blank" 
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 p-2 bg-white rounded border border-slate-200 hover:border-blue-400 hover:text-blue-600 transition-colors text-sm text-slate-600 truncate"
                                              >
                                                  <ExternalLink size={14} className="flex-shrink-0"/>
                                                  <span className="truncate">{source.title}</span>
                                              </a>
                                          ))}
                                      </div>
                                  </div>
                              )}
                          </div>
                      ) : (
                          <div className="h-full flex flex-col items-center justify-center text-slate-400 py-12">
                              <Search size={48} className="mb-4 opacity-20"/>
                              <p className="text-center max-w-sm">
                                  Ask the radar anything. It scans the live web to bring you actionable business intelligence.
                              </p>
                              <div className="mt-6 flex flex-wrap justify-center gap-2">
                                  <SuggestionChip text="Oxford student term dates" onClick={setSearchQuery}/>
                                  <SuggestionChip text="Top selling board games 2024" onClick={setSearchQuery}/>
                                  <SuggestionChip text="Gloucester Green market fees" onClick={setSearchQuery}/>
                              </div>
                          </div>
                      )}
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

const SocialCard = ({ icon, name, handle, color, bgColor, url }: any) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className={`p-3 rounded-lg border border-slate-100 flex items-center gap-3 hover:shadow-md transition-shadow cursor-pointer group bg-white`}>
        <div className={`p-2 rounded-full ${bgColor} ${color} group-hover:scale-110 transition-transform`}>
            {icon}
        </div>
        <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-700">{name}</p>
            <p className="text-xs text-slate-400 truncate">{handle}</p>
        </div>
    </a>
);

const SuggestionChip = ({ text, onClick }: { text: string, onClick: (s: string) => void }) => (
    <button 
        onClick={() => onClick(text)}
        className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:border-blue-400 hover:text-blue-600 transition-colors"
    >
        "{text}"
    </button>
);

export default OnlineOpsCenter;