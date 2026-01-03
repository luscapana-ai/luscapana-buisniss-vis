
import React, { useState, useEffect, useRef } from 'react';
import { Save, X, Check, Loader2, NotebookPen } from 'lucide-react';
import { Tab } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  activeTab: Tab;
  notes: Record<string, string>;
  setNotes: (notes: Record<string, string>) => void;
}

const Notepad: React.FC<Props> = ({ isOpen, onClose, activeTab, notes, setNotes }) => {
  const [content, setContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  // Refs to track state without triggering re-renders inside effects
  const contentRef = useRef(content);
  const prevTabRef = useRef(activeTab);

  // Sync content ref
  useEffect(() => {
    contentRef.current = content;
  }, [content]);

  // Load content when tab changes AND save previous tab's content
  useEffect(() => {
    // If the tab has changed (and it's not the very first render)
    if (prevTabRef.current !== activeTab) {
        const tabToSave = prevTabRef.current;
        const textToSave = contentRef.current;

        // 1. Auto-save the PREVIOUS tab's content
        if (textToSave) {
            setNotes(prev => ({
                ...prev,
                [tabToSave]: textToSave
            }));
        }

        // 2. Load the NEW tab's content
        // We use the prop 'notes' directly here. 
        // Note: If 'notes' is stale in this closure, it might load old data, 
        // but since 'notes' is in dependency, this effect recreates.
        setContent(notes[activeTab] || '');
        
        // 3. Update ref
        prevTabRef.current = activeTab;
        setSaved(false);
    } else {
        // First load or notes prop updated externally
        // Only update local content if it's empty to avoid overwriting user typing
        if (!content && notes[activeTab]) {
             setContent(notes[activeTab]);
        }
    }
  }, [activeTab, notes, setNotes]);

  // Debounced Auto-save (Every 3 seconds of inactivity)
  useEffect(() => {
      const timer = setTimeout(() => {
          if (content && content !== notes[activeTab]) {
              setSaving(true);
              setNotes(prev => ({ ...prev, [activeTab]: content }));
              setTimeout(() => {
                  setSaving(false);
                  setSaved(true);
              }, 500);
          }
      }, 3000);
      return () => clearTimeout(timer);
  }, [content, activeTab, notes, setNotes]);


  const handleManualSave = () => {
    setSaving(true);
    setNotes(prev => ({
      ...prev,
      [activeTab]: content
    }));
    
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }, 600);
  };

  const getContextTitle = () => {
    switch(activeTab) {
      case Tab.DASHBOARD: return 'Dashboard Notes';
      case Tab.PLANNER: return 'Strategic Plan Notes';
      case Tab.COSTS: return 'Menu Strategy Notes';
      case Tab.LEVEL_1_MOBILE: return 'Mobile Unit Notes';
      case Tab.MARKET_STALL: return 'Market Stall Notes';
      case Tab.BOAT_CAFE: return 'Boat Cafe Notes';
      case Tab.LEVEL_4_PRINTING: return 'FabLab Notes';
      case Tab.LEVEL_5_LAND: return 'Land Acquisition Notes';
      case Tab.MENU_DESIGN: return 'Menu Design Notes';
      case Tab.RESOURCES: return 'Resource Contacts';
      default: return 'General Notes';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end pointer-events-none">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/20 pointer-events-auto backdrop-blur-sm transition-opacity" 
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Drawer */}
      <div className="w-full max-w-md bg-white h-full shadow-2xl pointer-events-auto flex flex-col animate-fade-in border-l border-slate-200">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div className="flex items-center gap-2 text-slate-800 font-bold">
            <NotebookPen size={20} className="text-indigo-600"/>
            <h3>{getContextTitle()}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-slate-200 rounded-full text-slate-500 transition-colors"
            aria-label="Close Notepad"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 p-4 bg-[#fdfbf7]">
          <textarea
            className="w-full h-full bg-transparent resize-none outline-none text-slate-700 leading-relaxed font-medium placeholder-slate-400 font-mono text-sm"
            placeholder={`Type your ideas for ${getContextTitle()} here...`}
            value={content}
            onChange={(e) => {
                setContent(e.target.value);
                setSaved(false);
            }}
            spellCheck={false}
          />
        </div>

        <div className="p-4 border-t border-slate-100 bg-white flex justify-between items-center">
          <div className="text-xs text-slate-400 flex flex-col">
             <span>{saved ? 'Saved to storage.' : saving ? 'Saving...' : 'Unsaved changes.'}</span>
             <span className="text-[10px] opacity-70">Auto-saves on tab switch</span>
          </div>
          <button
            onClick={handleManualSave}
            disabled={saving || saved}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg font-bold text-sm transition-all shadow-sm ${
              saved 
                ? 'bg-green-100 text-green-700' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md active:scale-95'
            }`}
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : saved ? <Check size={16} /> : <Save size={16} />}
            {saving ? 'Saving...' : saved ? 'Saved' : 'Save Notes'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Notepad;