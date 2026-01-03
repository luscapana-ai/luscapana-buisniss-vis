import React, { useState } from 'react';
import { generateBusinessPlan, generateBusinessPlanImprovements, generateCompetitorAnalysis, generateSWOT } from '../services/gemini';
import { Loader2, Sparkles, MapPin, Target, Lightbulb, Swords, Clipboard, Check, ShieldCheck, Crosshair } from 'lucide-react';
import { BusinessIdentity, SWOTAnalysis } from '../types';

interface Props {
  identity: BusinessIdentity;
  onUpdateIdentity: (key: keyof BusinessIdentity, value: string) => void;
  plan: string;
  setPlan: (plan: string) => void;
  competitorAnalysis: string;
  setCompetitorAnalysis: (analysis: string) => void;
}

const PlanGenerator: React.FC<Props> = ({ 
    identity, onUpdateIdentity, plan, setPlan, competitorAnalysis, setCompetitorAnalysis 
}) => {
  const [improvements, setImprovements] = useState<string>('');
  const [swot, setSwot] = useState<SWOTAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [improving, setImproving] = useState(false);
  const [analyzingCompetitors, setAnalyzingCompetitors] = useState(false);
  const [generatingSwot, setGeneratingSwot] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setImprovements('');
    setCompetitorAnalysis('');
    setSwot(null);
    const result = await generateBusinessPlan(identity.focus, identity.location);
    setPlan(result);
    setLoading(false);
  };

  const handleImprove = async () => {
    if (!plan) return;
    setImproving(true);
    const result = await generateBusinessPlanImprovements(plan);
    setImprovements(result);
    setImproving(false);
  };

  const handleCompetitors = async () => {
    setAnalyzingCompetitors(true);
    const result = await generateCompetitorAnalysis(identity.focus, identity.location);
    setCompetitorAnalysis(result);
    setAnalyzingCompetitors(false);
  };

  const handleSWOT = async () => {
    setGeneratingSwot(true);
    const result = await generateSWOT(identity.focus, identity.location);
    if (result) setSwot(result);
    setGeneratingSwot(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(plan + '\n\n' + improvements + '\n\n' + competitorAnalysis);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-bold text-slate-800 mt-6 mb-3 border-b pb-2 border-slate-200">{line.replace('## ', '')}</h2>;
      }
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-semibold text-slate-700 mt-5 mb-2">{line.replace('### ', '')}</h3>;
      }
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={index} className="font-bold text-slate-800 my-2">{line.replace(/\*\*/g, '')}</p>;
      }
      if (line.startsWith('* ') || line.startsWith('- ')) {
        return <li key={index} className="ml-5 list-disc text-slate-600 my-1">{line.replace(/[*|-] /, '')}</li>;
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return <p key={index} className="text-slate-600 leading-relaxed mb-2">{line.replace(/\*\*/g, '')}</p>;
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Sparkles className="text-indigo-600" aria-hidden="true" />
          AI Business Consultant
        </h2>
        <p className="text-slate-600 mb-6">
          We are building the strategy for: <span className="font-bold text-indigo-700">{identity.focus || "Luscapana Concept"}</span>
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="business-focus" className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <Target size={16} aria-hidden="true" />
              Refine Business Focus
            </label>
            <textarea
              id="business-focus"
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              rows={3}
              value={identity.focus}
              onChange={(e) => onUpdateIdentity('focus', e.target.value)}
              placeholder="e.g., A cozy cafe that sells Warhammer minis and hosts chess tournaments..."
              aria-label="Describe your specific business focus"
            />
          </div>
          <div>
            <label htmlFor="location-context" className="block text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <MapPin size={16} aria-hidden="true" />
              Location Context
            </label>
            <textarea
              id="location-context"
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              rows={3}
              value={identity.location}
              onChange={(e) => onUpdateIdentity('location', e.target.value)}
              placeholder="e.g., Near Oxford Brookes University, targeting students..."
              aria-label="Describe your location context within Oxford"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-6">
            <button
              onClick={handleGenerate}
              disabled={loading}
              aria-label="Generate Strategic Business Plan"
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-md hover:shadow-lg transform active:scale-95"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" aria-hidden="true" /> Developing Strategy...
                </>
              ) : (
                'Generate Strategic Plan'
              )}
            </button>
            <button
              onClick={handleCompetitors}
              disabled={analyzingCompetitors}
              aria-label="Analyze Competitors"
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 border border-slate-300"
            >
               {analyzingCompetitors ? <Loader2 className="animate-spin" size={18} aria-hidden="true"/> : <Swords size={18} aria-hidden="true" />}
               Competitor Intel
            </button>
            <button
              onClick={handleSWOT}
              disabled={generatingSwot}
              aria-label="Generate SWOT Analysis"
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 border border-slate-300"
            >
               {generatingSwot ? <Loader2 className="animate-spin" size={18} aria-hidden="true"/> : <Crosshair size={18} aria-hidden="true" />}
               SWOT Matrix
            </button>
        </div>
      </div>

      {swot && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 animate-fade-in">
              <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <ShieldCheck className="text-indigo-600"/> SWOT Matrix
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                  <SwotCard title="Strengths" items={swot.strengths} color="green" />
                  <SwotCard title="Weaknesses" items={swot.weaknesses} color="red" />
                  <SwotCard title="Opportunities" items={swot.opportunities} color="blue" />
                  <SwotCard title="Threats" items={swot.threats} color="amber" />
              </div>
          </div>
      )}

      {competitorAnalysis && (
        <div className="bg-slate-50 p-6 rounded-xl shadow-inner border border-slate-200 animate-fade-in" aria-live="polite">
            <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2"><Swords className="text-red-500" aria-hidden="true"/> Competitive Landscape</h3>
            <div className="prose prose-sm prose-slate max-w-none">
                {renderContent(competitorAnalysis)}
            </div>
        </div>
      )}

      {plan && (
        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-indigo-600 animate-fade-in relative" aria-live="polite">
          <div className="absolute top-4 right-4">
            <button 
                onClick={copyToClipboard}
                className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                aria-label="Copy plan to clipboard"
            >
                {copied ? <Check size={20} className="text-green-500" /> : <Clipboard size={20} />}
            </button>
          </div>
          
          <div className="prose prose-slate max-w-none">
            {renderContent(plan)}
          </div>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Lightbulb className="text-amber-500" size={24} aria-hidden="true" />
              Strategic Consultant Feedback
            </h3>
            
            {!improvements ? (
              <div className="bg-amber-50 border border-amber-100 rounded-lg p-6">
                <p className="text-amber-800 mb-4 font-medium">
                  Would you like an AI critique of this plan?
                </p>
                <p className="text-amber-700 text-sm mb-4">
                   Our consultant model will review the generated procedures, analyze risks specific to Oxford's economy, and suggest creative revenue streams.
                </p>
                <button
                  onClick={handleImprove}
                  disabled={improving}
                  aria-label="Generate AI improvements for this plan"
                  className="bg-white border border-amber-200 text-amber-700 hover:bg-amber-100 hover:border-amber-300 font-semibold py-2 px-4 rounded-lg transition-all flex items-center gap-2 shadow-sm"
                >
                  {improving ? (
                    <>
                      <Loader2 className="animate-spin" size={16} aria-hidden="true" /> Consulting AI...
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} aria-hidden="true" /> Get Strategic Improvements
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-xl p-6 shadow-sm animate-fade-in" aria-live="polite">
                <h4 className="text-indigo-900 font-bold text-lg mb-4 border-b border-indigo-200 pb-2">Consultant Recommendations</h4>
                <div className="prose prose-indigo max-w-none text-slate-700">
                    {renderContent(improvements)}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

const SwotCard = ({ title, items, color }: { title: string, items: string[], color: string }) => {
    const colorClasses = {
        green: 'bg-emerald-50 border-emerald-200 text-emerald-800',
        red: 'bg-red-50 border-red-200 text-red-800',
        blue: 'bg-blue-50 border-blue-200 text-blue-800',
        amber: 'bg-amber-50 border-amber-200 text-amber-800'
    };

    return (
        <div className={`p-4 rounded-lg border ${colorClasses[color as keyof typeof colorClasses]}`}>
            <h4 className="font-bold uppercase tracking-wider text-sm mb-3 border-b border-black/10 pb-2">{title}</h4>
            <ul className="space-y-2">
                {items?.map((item, i) => (
                    <li key={i} className="text-sm flex items-start gap-2">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-50 flex-shrink-0"></span>
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PlanGenerator;