
import React, { useState } from 'react';
import { EventData } from '../types';
import { generateEventStrategy } from '../services/gemini';
import { 
  Calendar, Loader2, Users, Ticket, TrendingUp, Sparkles, Mic2, Monitor, Globe, Server, Hash, Gamepad2, Twitch
} from 'lucide-react';

interface Props {
  data: EventData;
  setData: (data: EventData) => void;
}

const EventPlanner: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!data.title || !data.type) return;
    setLoading(true);
    const plan = await generateEventStrategy(data.title, data.type, data.targetAudience, data.format || 'Physical Venue', data.platform);
    setData({ ...data, strategy: plan });
    setLoading(false);
  };

  const calculateProfit = () => {
      const revenue = data.ticketPrice * data.capacity;
      const costs = data.costPerHead * data.capacity;
      return (revenue - costs).toFixed(2);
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
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Ticket size={200} />
        </div>
        <div className="relative z-10">
           <h1 className="text-3xl font-bold mb-2">Event & Tournament Operations</h1>
           <p className="text-purple-100 text-lg max-w-2xl">
              Organize physical gatherings or global online esports tournaments. Manage brackets, streaming, and community engagement.
           </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <Calendar className="text-purple-600" size={20}/> Event Setup
                  </h3>
                  
                  <div className="space-y-4">
                      {/* Mode Switch */}
                      <div className="flex bg-slate-100 p-1 rounded-lg">
                          <button 
                            onClick={() => setData({...data, format: 'Physical Venue'})}
                            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${data.format !== 'Online Esports' ? 'bg-white shadow text-purple-700' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                              <Users size={14}/> In-Person
                          </button>
                          <button 
                            onClick={() => setData({...data, format: 'Online Esports'})}
                            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${data.format === 'Online Esports' ? 'bg-white shadow text-cyan-700' : 'text-slate-500 hover:text-slate-700'}`}
                          >
                              <Globe size={14}/> Online Esports
                          </button>
                      </div>

                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Event Title</label>
                          <input 
                            type="text" 
                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-purple-500 outline-none"
                            placeholder={data.format === 'Online Esports' ? "Luscapana Cyber Cup" : "Oxford Catan Championship"}
                            value={data.title}
                            onChange={(e) => setData({...data, title: e.target.value})}
                          />
                      </div>
                      
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Format Type</label>
                          <select 
                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-purple-500 outline-none"
                            value={data.type}
                            onChange={(e) => setData({...data, type: e.target.value as any})}
                          >
                              <option value="Tournament">Competitive Tournament</option>
                              <option value="Workshop">Workshop / Training</option>
                              <option value="Social">Social / Mixer</option>
                              <option value="Launch">Product Launch</option>
                          </select>
                      </div>

                      {data.format === 'Online Esports' && (
                          <div className="animate-fade-in space-y-4 pt-2 border-t border-slate-100">
                              <div>
                                  <label className="block text-xs font-bold text-cyan-600 uppercase mb-1">Hosting Platform</label>
                                  <select 
                                    className="w-full p-2 border border-cyan-200 bg-cyan-50 rounded focus:ring-2 focus:ring-cyan-500 outline-none"
                                    value={data.platform}
                                    onChange={(e) => setData({...data, platform: e.target.value as any})}
                                  >
                                      <option value="Discord">Discord (Community)</option>
                                      <option value="Battlefy">Battlefy (Bracket Management)</option>
                                      <option value="Start.gg">Start.gg (FGC / Smash)</option>
                                      <option value="Faceit">Faceit (CS:GO / TF2)</option>
                                      <option value="Custom Lobby">In-Game Custom Lobby</option>
                                  </select>
                              </div>
                          </div>
                      )}

                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Target Audience</label>
                          <input 
                            type="text" 
                            className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-purple-500 outline-none"
                            placeholder="e.g. Students, Families, Hardcore Gamers"
                            value={data.targetAudience}
                            onChange={(e) => setData({...data, targetAudience: e.target.value})}
                          />
                      </div>
                  </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                     <TrendingUp className="text-emerald-600" size={20}/> Profit Projector
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Ticket (£)</label>
                          <input 
                            type="number" 
                            className="w-full p-2 border border-slate-300 rounded"
                            value={data.ticketPrice || ''}
                            onChange={(e) => setData({...data, ticketPrice: parseFloat(e.target.value)})}
                          />
                      </div>
                      <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Capacity</label>
                          <input 
                            type="number" 
                            className="w-full p-2 border border-slate-300 rounded"
                            value={data.capacity || ''}
                            onChange={(e) => setData({...data, capacity: parseFloat(e.target.value)})}
                          />
                      </div>
                  </div>
                  
                  <div className="mb-4">
                      <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Cost Per Head (£)</label>
                      <input 
                        type="number" 
                        className="w-full p-2 border border-slate-300 rounded"
                        placeholder="e.g. Prizes, snacks"
                        value={data.costPerHead || ''}
                        onChange={(e) => setData({...data, costPerHead: parseFloat(e.target.value)})}
                      />
                  </div>

                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
                      <span className="text-sm font-bold text-slate-600">Est. Profit</span>
                      <span className="text-xl font-bold text-emerald-600">£{calculateProfit()}</span>
                  </div>
              </div>

              <button 
                onClick={handleGenerate}
                disabled={loading || !data.title}
                className="w-full bg-purple-700 hover:bg-purple-800 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-purple-200"
              >
                {loading ? <Loader2 className="animate-spin"/> : <Sparkles/>}
                Generate Run-of-Show
              </button>
          </div>

          <div className="lg:col-span-2 space-y-6">
            
            {/* Esports Directory (Visible in Online Mode) */}
            {data.format === 'Online Esports' && (
                <div className="bg-slate-900 rounded-xl p-6 border border-slate-700 text-white animate-fade-in">
                    <h3 className="font-bold mb-4 flex items-center gap-2 text-cyan-400">
                        <Globe size={20}/> Global Esports Circuit Directory
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        <EsportsCard 
                            name="Battlefy" 
                            url="https://battlefy.com/"
                            desc="The gold standard for tournament bracket management. Supports League of Legends, Valorant, etc."
                            tags={['Brackets', 'Team Mgmt']}
                        />
                        <EsportsCard 
                            name="Start.gg" 
                            url="https://www.start.gg/"
                            desc="Formerly Smash.gg. Essential for Fighting Game Community (FGC) events like Street Fighter and Tekken."
                            tags={['FGC', 'Offline/Online']}
                        />
                        <EsportsCard 
                            name="Faceit" 
                            url="https://www.faceit.com/"
                            desc="Automated tournament platform with anti-cheat. Best for CS:GO, TF2, and FPS games."
                            tags={['FPS', 'Anti-Cheat']}
                        />
                        <EsportsCard 
                            name="Toornament" 
                            url="https://www.toornament.com/"
                            desc="Professional tournament engine. Great for leagues and long-running seasons."
                            tags={['Leagues', 'Whitelabel']}
                        />
                        <EsportsCard 
                            name="Community Gaming" 
                            url="https://www.communitygaming.io/"
                            desc="Modern platform often used for Web3 and grassroots crypto-gaming tournaments."
                            tags={['Payouts', 'Crypto']}
                        />
                        <EsportsCard 
                            name="Challonge" 
                            url="https://challonge.com/"
                            desc="Simple, no-nonsense bracket generator. Good for casual community nights."
                            tags={['Casual', 'Simple']}
                        />
                    </div>
                </div>
            )}

            {data.strategy ? (
                 <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 h-full">
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                        <div className="bg-purple-100 p-2 rounded-lg text-purple-600">
                            {data.format === 'Online Esports' ? <Monitor size={24}/> : <Mic2 size={24} />}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-800">Event Strategy</h2>
                            <p className="text-sm text-slate-500">{data.type} Plan for {data.title} ({data.format})</p>
                        </div>
                    </div>
                    <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600">
                        {renderContent(data.strategy)}
                    </div>
                 </div>
            ) : (
                <div className="bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center p-12 text-center text-slate-400 h-64">
                    <Calendar size={64} className="mb-4 opacity-50" />
                    <h3 className="text-xl font-bold text-slate-600 mb-2">Plan Your Event</h3>
                    <p className="max-w-md">
                        Define your event parameters to generate a run-of-show, marketing hook, and logistics checklist.
                    </p>
                </div>
            )}
          </div>
      </div>
    </div>
  );
};

const EsportsCard = ({ name, url, desc, tags }: { name: string, url: string, desc: string, tags: string[] }) => (
    <a href={url} target="_blank" rel="noopener noreferrer" className="block bg-slate-800 border border-slate-700 p-4 rounded-lg hover:border-cyan-500 transition-colors group">
        <div className="flex justify-between items-start mb-2">
            <h4 className="font-bold text-white group-hover:text-cyan-400 transition-colors">{name}</h4>
            <div className="flex gap-1">
                {tags.map((t, i) => (
                    <span key={i} className="text-[10px] uppercase bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded">{t}</span>
                ))}
            </div>
        </div>
        <p className="text-xs text-slate-400">{desc}</p>
    </a>
);

export default EventPlanner;
