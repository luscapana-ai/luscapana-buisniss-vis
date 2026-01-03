import React, { useState } from 'react';
import { BusinessIdentity, MarketingPlan } from '../types';
import { generateMarketingStrategy } from '../services/gemini';
import { Megaphone, Rocket, Calendar, Users, Loader2, Share2, Sparkles, Hash } from 'lucide-react';

interface Props {
  identity: BusinessIdentity;
}

const MarketingStudio: React.FC<Props> = ({ identity }) => {
  const [strategy, setStrategy] = useState<MarketingPlan | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateMarketingStrategy(identity.focus);
    if (result) setStrategy(result);
    setLoading(false);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header / Config */}
      <div className="bg-gradient-to-r from-pink-600 to-rose-600 p-8 rounded-2xl shadow-lg text-white">
        <div className="flex justify-between items-start">
            <div>
                <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
                    <Megaphone aria-hidden="true" /> Marketing Studio
                </h2>
                <p className="text-pink-100 max-w-xl text-lg">
                    Generate launch campaigns, slogans, and influencer strategies tailored to the Oxford market for:
                </p>
                <div className="mt-4 bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg inline-block border border-white/30">
                    <span className="font-semibold">{identity.focus || "Your Concept"}</span>
                </div>
            </div>
            <button 
                onClick={handleGenerate}
                disabled={loading}
                aria-label={strategy ? "Regenerate Marketing Strategy" : "Generate Marketing Strategy"}
                className="bg-white text-pink-700 font-bold py-3 px-6 rounded-xl shadow-lg hover:bg-pink-50 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
                {loading ? <Loader2 className="animate-spin" aria-hidden="true"/> : <Sparkles aria-hidden="true"/>}
                {strategy ? "Regenerate Strategy" : "Generate Strategy"}
            </button>
        </div>
      </div>

      {loading && !strategy && (
        <div className="text-center py-20 text-slate-400">
            <Loader2 size={48} className="animate-spin mx-auto mb-4 text-pink-500" aria-hidden="true" />
            <p className="text-xl font-medium text-slate-600">Brewing creative ideas...</p>
            <p>Analyzing local trends in Oxford...</p>
        </div>
      )}

      {strategy && (
        <div className="grid md:grid-cols-2 gap-8 animate-fade-in" aria-live="polite">
            {/* Slogans */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Hash className="text-pink-500" aria-hidden="true"/> Brand Voice & Slogans
                </h3>
                <div className="space-y-4">
                    {strategy.slogans?.map((slogan, i) => (
                        <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-lg text-slate-700 font-medium italic hover:bg-pink-50 hover:border-pink-200 transition-colors cursor-default">
                            "{slogan}"
                        </div>
                    ))}
                    {(!strategy.slogans || strategy.slogans.length === 0) && (
                        <p className="text-slate-400 italic">No slogans generated.</p>
                    )}
                </div>
            </div>

            {/* Launch Event */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Rocket className="text-indigo-500" aria-hidden="true"/> The Launch Event
                </h3>
                <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 h-full">
                    <h4 className="text-lg font-bold text-indigo-900 mb-2">{strategy.launchEvent?.title || "Event Pending"}</h4>
                    <p className="text-indigo-800 leading-relaxed">{strategy.launchEvent?.description || "Details are currently unavailable."}</p>
                </div>
            </div>

            {/* Content Calendar */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 md:col-span-2">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Calendar className="text-emerald-500" aria-hidden="true"/> 4-Week Content Roadmap
                </h3>
                <div className="grid md:grid-cols-4 gap-4">
                    {strategy.contentCalendar?.map((idea, i) => (
                        <div key={i} className="bg-emerald-50/50 p-4 rounded-lg border border-emerald-100">
                            <span className="block text-xs font-bold text-emerald-600 uppercase tracking-wider mb-2">Week {i+1}</span>
                            <p className="text-sm text-slate-700">{idea}</p>
                        </div>
                    ))}
                     {(!strategy.contentCalendar || strategy.contentCalendar.length === 0) && (
                        <p className="text-slate-400 italic col-span-4 text-center">Calendar data missing.</p>
                    )}
                </div>
            </div>

            {/* Channels & Influencers */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Share2 className="text-blue-500" aria-hidden="true"/> Key Channels
                </h3>
                <div className="flex flex-wrap gap-2">
                    {strategy.socialChannels?.map((channel, i) => (
                        <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
                            {channel}
                        </span>
                    ))}
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Users className="text-orange-500" aria-hidden="true"/> Local Partners
                </h3>
                <ul className="space-y-2">
                    {strategy.localInfluencers?.map((inf, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-600 text-sm">
                            <div className="w-2 h-2 rounded-full bg-orange-400" aria-hidden="true"></div>
                            {inf}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
      )}

      {!strategy && !loading && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 text-center">
            <p className="text-slate-500">Define your business focus in the Planner or Home screen, then click Generate to build your brand.</p>
        </div>
      )}
    </div>
  );
};

export default MarketingStudio;