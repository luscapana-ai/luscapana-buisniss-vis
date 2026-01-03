
import React, { useState } from 'react';
import { MembershipData, BusinessIdentity, MembershipTier } from '../types';
import { generateMembershipPerks } from '../services/gemini';
import { 
  CreditCard, Loader2, Sparkles, Users, Crown, Star, Shield, 
  Trophy, Map, CheckCircle, TrendingUp, ArrowRight
} from 'lucide-react';

interface Props {
  data: MembershipData;
  setData: (data: MembershipData) => void;
  identity: BusinessIdentity;
}

const MembershipClub: React.FC<Props> = ({ data, setData, identity }) => {
  const [loading, setLoading] = useState(false);
  
  const handleGenerate = async () => {
    setLoading(true);
    const generatedTiers = await generateMembershipPerks(identity.focus);
    if (generatedTiers) {
      // Ensure colors are assigned correctly
      const coloredTiers = generatedTiers.map((t, i) => ({
          ...t,
          color: i === 0 ? 'bronze' : i === 1 ? 'silver' : 'gold'
      })) as MembershipTier[];
      
      setData({ 
          ...data, 
          tiers: coloredTiers,
          gamificationStrategy: "The 'Luscapana Passport': Visit the Mobile Van, Market Stall, and Boat Cafe in one month to unlock 'Legend' status perks for the next month."
      });
    }
    setLoading(false);
  };

  const calculateMRR = () => {
      if (!data.tiers || data.tiers.length === 0) return 0;
      // Assumption: 60% Bronze, 30% Silver, 10% Gold
      const t1 = data.tiers[0].price * (data.projectedMembers * 0.6);
      const t2 = data.tiers[1].price * (data.projectedMembers * 0.3);
      const t3 = data.tiers[2].price * (data.projectedMembers * 0.1);
      return t1 + t2 + t3;
  };

  const updateTierPrice = (index: number, newPrice: number) => {
      const updated = [...data.tiers];
      updated[index].price = newPrice;
      setData({ ...data, tiers: updated });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      
      <div className="bg-gradient-to-r from-amber-600 to-yellow-600 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <Crown size={200} />
        </div>
        <div className="relative z-10">
           <h1 className="text-3xl font-bold mb-2">Membership & Loyalty</h1>
           <p className="text-amber-100 text-lg max-w-2xl">
              Build a recurring revenue engine. Turn casual visitors into loyal 'Citizens of Luscapana' with tiered perks and gamified rewards.
           </p>
        </div>
      </div>

      {!data.tiers || data.tiers.length === 0 ? (
          <div className="bg-white p-12 rounded-xl shadow-sm border border-slate-200 text-center flex flex-col items-center">
              <Users size={64} className="text-slate-300 mb-6" />
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Initialize Loyalty Program</h3>
              <p className="text-slate-500 max-w-md mb-8">
                  Let AI design 3 membership tiers (Bronze, Silver, Gold) with perks specifically tailored to: <strong>{identity.focus}</strong>.
              </p>
              <button 
                onClick={handleGenerate}
                disabled={loading}
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 px-8 rounded-xl flex items-center gap-3 transition-colors shadow-lg shadow-amber-200 text-lg"
              >
                  {loading ? <Loader2 className="animate-spin" /> : <Sparkles />}
                  Generate Membership Model
              </button>
          </div>
      ) : (
          <div className="space-y-8">
              
              {/* Tiers Grid */}
              <div className="grid md:grid-cols-3 gap-6">
                  {data.tiers.map((tier, idx) => (
                      <div key={idx} className={`relative bg-white rounded-xl shadow-sm border-2 overflow-hidden transition-transform hover:-translate-y-1 ${
                          tier.color === 'gold' ? 'border-yellow-400' : 
                          tier.color === 'silver' ? 'border-slate-300' : 'border-orange-200'
                      }`}>
                          <div className={`p-4 text-center text-white font-bold uppercase tracking-wider ${
                              tier.color === 'gold' ? 'bg-gradient-to-r from-yellow-400 to-amber-500' : 
                              tier.color === 'silver' ? 'bg-gradient-to-r from-slate-400 to-slate-500' : 'bg-gradient-to-r from-orange-400 to-orange-600'
                          }`}>
                              {tier.name}
                          </div>
                          
                          <div className="p-6">
                              <div className="flex justify-center items-baseline mb-6">
                                  <span className="text-sm font-bold text-slate-500 align-top">£</span>
                                  <input 
                                    type="number" 
                                    value={tier.price} 
                                    onChange={(e) => updateTierPrice(idx, parseFloat(e.target.value))}
                                    className="text-4xl font-extrabold text-slate-800 w-20 text-center border-b border-slate-200 focus:border-amber-500 outline-none mx-1"
                                  />
                                  <span className="text-slate-400 text-sm">/mo</span>
                              </div>

                              <ul className="space-y-4">
                                  {tier.perks.map((perk, pIdx) => (
                                      <li key={pIdx} className="flex items-start gap-3 text-sm text-slate-600">
                                          <CheckCircle size={16} className={`flex-shrink-0 mt-0.5 ${
                                              tier.color === 'gold' ? 'text-yellow-500' : 
                                              tier.color === 'silver' ? 'text-slate-400' : 'text-orange-400'
                                          }`} />
                                          {perk}
                                      </li>
                                  ))}
                              </ul>
                          </div>
                      </div>
                  ))}
              </div>

              {/* Revenue Projector */}
              <div className="grid lg:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                      <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2">
                          <TrendingUp className="text-emerald-600" size={20}/> Revenue Projector
                      </h3>
                      
                      <div className="mb-8">
                          <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                              <span>Total Members</span>
                              <span className="bg-slate-100 px-2 py-1 rounded">{data.projectedMembers}</span>
                          </div>
                          <input 
                            type="range" 
                            min="0" 
                            max="500" 
                            step="10"
                            value={data.projectedMembers || 0}
                            onChange={(e) => setData({ ...data, projectedMembers: parseInt(e.target.value) })}
                            className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                          />
                          <div className="flex justify-between text-xs text-slate-400 mt-2">
                              <span>0</span>
                              <span>500 Members</span>
                          </div>
                      </div>

                      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-xl text-center">
                          <span className="block text-emerald-600 text-xs font-bold uppercase tracking-wider mb-1">Estimated MRR (Monthly Recurring Revenue)</span>
                          <span className="text-4xl font-bold text-emerald-800">£{calculateMRR().toFixed(2)}</span>
                          <p className="text-xs text-emerald-600/70 mt-2">Based on 60/30/10 tier split assumption</p>
                      </div>
                  </div>

                  <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100 flex flex-col">
                      <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                          <Trophy className="text-indigo-600" size={20}/> Gamification Strategy
                      </h3>
                      <div className="flex-1 bg-white p-4 rounded-lg border border-indigo-100 shadow-sm mb-4">
                          <h4 className="font-bold text-slate-800 text-sm mb-2 flex items-center gap-2">
                              <Map size={16} className="text-indigo-400"/> The Luscapana Passport
                          </h4>
                          <p className="text-sm text-slate-600 leading-relaxed">
                              {data.gamificationStrategy || "Generate a strategy to see details."}
                          </p>
                      </div>
                      <button 
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full py-3 flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors"
                      >
                          {loading ? <Loader2 className="animate-spin" size={16}/> : <Sparkles size={16}/>}
                          Regenerate Concepts
                      </button>
                  </div>
              </div>
          </div>
      )}
    </div>
  );
};

export default MembershipClub;