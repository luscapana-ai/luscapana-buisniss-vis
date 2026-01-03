
import React, { useState } from 'react';
import { GameLibraryData, GameLibraryItem } from '../types';
import { generateGameSuggestions } from '../services/gemini';
import { 
  Gamepad2, Search, Plus, Trash2, Sparkles, Loader2, Monitor, Trophy, Cpu, Users, Zap, Signal, MousePointer2, Calculator
} from 'lucide-react';

interface Props {
  data: GameLibraryData;
  setData: (data: GameLibraryData) => void;
}

const GameLibrary: React.FC<Props> = ({ data, setData }) => {
  const [loading, setLoading] = useState(false);
  
  // Form State
  const [newTitle, setNewTitle] = useState('');
  const [newPlatform, setNewPlatform] = useState<GameLibraryItem['platform']>('PC');
  const [newGenre, setNewGenre] = useState('');
  const [newEsports, setNewEsports] = useState(false);
  const [newHardware, setNewHardware] = useState<GameLibraryItem['hardware']>('PC - Mid Spec');

  // Hardware Calculator State
  const [pcCount, setPcCount] = useState(5);
  const [consoleCount, setConsoleCount] = useState(2);
  const [simCount, setSimCount] = useState(0);

  const handleAddGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;

    const newItem: GameLibraryItem = {
        id: Date.now().toString(),
        title: newTitle,
        category: 'Video Game', // Defaulting to Video Game for this specialized view
        platform: newPlatform,
        genre: newGenre,
        rating: 'TBC',
        esportsPotential: newEsports,
        teamSize: newEsports ? '5v5' : '1v1', // Default
        tournamentFormat: 'Single Elimination',
        hardware: newHardware,
        inStock: true
    };

    setData({
        ...data,
        items: [...data.items, newItem]
    });

    setNewTitle('');
    setNewGenre('');
  };

  const handleRemoveGame = (id: string) => {
      setData({
          ...data,
          items: data.items.filter(i => i.id !== id)
      });
  };

  const handleGenerate = async () => {
      if (!data.wishlistGenre) return;
      setLoading(true);
      const suggestions = await generateGameSuggestions(data.wishlistGenre);
      if (suggestions) {
          setData({
              ...data,
              items: [...data.items, ...suggestions]
          });
      }
      setLoading(false);
  };

  // Cost estimates
  const COST_PC = 1500; // PC + Monitor + Peripherals
  const COST_CONSOLE = 500; // Console + Controller + TV share
  const COST_SIM = 3000; // Wheel + Pedals + Seat + PC

  const totalHardwareCost = (pcCount * COST_PC) + (consoleCount * COST_CONSOLE) + (simCount * COST_SIM);

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in font-sans">
        
        {/* Header - Dark Mode Aesthetic */}
        <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden border border-slate-800">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <Gamepad2 size={250} />
            </div>
            {/* Neon Accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            <Signal size={12}/> Online
                        </span>
                        <span className="bg-purple-500/20 text-purple-400 border border-purple-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                            <Trophy size={12}/> Ranked
                        </span>
                    </div>
                    <h1 className="text-4xl font-black mb-2 tracking-tight text-white">
                        LUSCAPANA <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">ARSENAL</span>
                    </h1>
                    <p className="text-slate-400 text-lg max-w-2xl">
                        Command center for your venue's digital library. Manage competitive titles, track hardware requirements, and deploy tournaments.
                    </p>
                </div>
                
                <div className="flex gap-4">
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center min-w-[100px]">
                        <div className="text-3xl font-bold text-white">{data.items.filter(i => i.esportsPotential).length}</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Esports Titles</div>
                    </div>
                    <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700 text-center min-w-[100px]">
                        <div className="text-3xl font-bold text-white">{data.items.length}</div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Total Games</div>
                    </div>
                </div>
            </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
            
            {/* Left Col: Management Tools (4 cols) */}
            <div className="lg:col-span-4 space-y-6">
                
                {/* AI Agent */}
                <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-800">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Sparkles className="text-purple-500" size={20}/> Esports Scout
                    </h3>
                    <p className="text-xs text-slate-400 mb-4">
                        Deploy AI agent to find trending competitive games for a specific genre.
                    </p>
                    <div className="relative">
                        <Search className="absolute left-3 top-3 text-slate-500" size={16}/>
                        <input 
                            type="text"
                            className="w-full pl-9 p-3 bg-slate-950 border border-slate-700 rounded-lg focus:ring-1 focus:ring-purple-500 outline-none text-sm text-white placeholder-slate-600 mb-3"
                            placeholder="e.g. 'Tactical Shooters' or 'Fighting Games'"
                            value={data.wishlistGenre}
                            onChange={(e) => setData({...data, wishlistGenre: e.target.value})}
                        />
                    </div>
                    <button 
                        onClick={handleGenerate}
                        disabled={loading || !data.wishlistGenre}
                        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50 transition-colors shadow-lg shadow-purple-900/20"
                    >
                        {loading ? <Loader2 className="animate-spin"/> : <Search size={18}/>}
                        Scout Games
                    </button>
                </div>

                {/* Hardware Calculator */}
                <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-800">
                    <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                        <Calculator className="text-cyan-500" size={20}/> Hardware Budget
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <div className="flex justify-between text-xs text-slate-400 mb-1">
                                <span>High-Spec PCs (£1.5k)</span>
                                <span>{pcCount}</span>
                            </div>
                            <input type="range" min="0" max="20" value={pcCount} onChange={e => setPcCount(parseInt(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"/>
                        </div>
                        <div>
                            <div className="flex justify-between text-xs text-slate-400 mb-1">
                                <span>Consoles (£500)</span>
                                <span>{consoleCount}</span>
                            </div>
                            <input type="range" min="0" max="10" value={consoleCount} onChange={e => setConsoleCount(parseInt(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"/>
                        </div>
                        <div>
                            <div className="flex justify-between text-xs text-slate-400 mb-1">
                                <span>Sim Rigs (£3k)</span>
                                <span>{simCount}</span>
                            </div>
                            <input type="range" min="0" max="5" value={simCount} onChange={e => setSimCount(parseInt(e.target.value))} className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-purple-500"/>
                        </div>
                        <div className="pt-4 border-t border-slate-700 flex justify-between items-center">
                            <span className="text-sm font-bold text-slate-300">Est. CapEx</span>
                            <span className="text-xl font-bold text-cyan-400">£{totalHardwareCost.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Manual Add */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Plus className="text-emerald-600" size={20}/> Manual Entry
                    </h3>
                    <form onSubmit={handleAddGame} className="space-y-3">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Game Title</label>
                            <input 
                                className="w-full p-2 border border-slate-300 rounded text-sm bg-slate-50 focus:bg-white transition-colors"
                                placeholder="e.g. Valorant"
                                value={newTitle}
                                onChange={e => setNewTitle(e.target.value)}
                                required
                            />
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Platform</label>
                                <select 
                                    className="w-full p-2 border border-slate-300 rounded text-sm"
                                    value={newPlatform}
                                    onChange={e => setNewPlatform(e.target.value as any)}
                                >
                                    <option>PC</option>
                                    <option>PlayStation 5</option>
                                    <option>Xbox Series X</option>
                                    <option>Nintendo Switch</option>
                                    <option>VR Headset</option>
                                    <option>Sim Rig</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Hardware</label>
                                <select 
                                    className="w-full p-2 border border-slate-300 rounded text-sm"
                                    value={newHardware}
                                    onChange={e => setNewHardware(e.target.value as any)}
                                >
                                    <option>PC - High Spec</option>
                                    <option>PC - Mid Spec</option>
                                    <option>Console</option>
                                    <option>Sim Rig</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Genre</label>
                            <input 
                                className="w-full p-2 border border-slate-300 rounded text-sm"
                                placeholder="FPS / MOBA / Racing"
                                value={newGenre}
                                onChange={e => setNewGenre(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center gap-2 pt-2 pb-2">
                            <input 
                                type="checkbox" 
                                id="esports" 
                                checked={newEsports}
                                onChange={e => setNewEsports(e.target.checked)}
                                className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                            />
                            <label htmlFor="esports" className="text-sm font-medium text-slate-700 select-none cursor-pointer">
                                Competitive / Esports Ready?
                            </label>
                        </div>

                        <button type="submit" className="w-full bg-slate-800 text-white font-bold py-2 rounded hover:bg-slate-700 text-sm shadow-md transition-all">
                            Add to Arsenal
                        </button>
                    </form>
                </div>
            </div>

            {/* Right Col: Game Grid (8 cols) */}
            <div className="lg:col-span-8">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-[600px] flex flex-col">
                    <div className="p-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                        <div className="flex items-center gap-2 text-slate-700 font-bold">
                            <Monitor size={18}/> Installed Games
                        </div>
                        <div className="flex gap-2">
                            <span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-slate-500 font-mono">PC: {data.items.filter(i => i.platform === 'PC').length}</span>
                            <span className="text-[10px] bg-white border border-slate-200 px-2 py-1 rounded text-slate-500 font-mono">Console: {data.items.filter(i => i.platform !== 'PC').length}</span>
                        </div>
                    </div>
                    
                    <div className="p-6 bg-slate-100/50 flex-1 overflow-y-auto">
                        {data.items.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-50 py-20">
                                <MousePointer2 size={64} className="mb-4"/>
                                <p className="font-medium">No games installed.</p>
                                <p className="text-sm">Add titles manually or use the Scout.</p>
                            </div>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-4">
                                {data.items.map((game) => (
                                    <div key={game.id} className="bg-white border border-slate-200 rounded-xl p-4 hover:shadow-md transition-all group relative overflow-hidden">
                                        {/* Hardware Badge */}
                                        <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] font-bold uppercase rounded-bl-xl ${
                                            game.hardware?.includes('High Spec') ? 'bg-red-500 text-white' : 
                                            game.hardware === 'Console' ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-600'
                                        }`}>
                                            {game.hardware || 'Standard'}
                                        </div>

                                        <div className="flex justify-between items-start mb-3 mt-1">
                                            <div>
                                                <h4 className="font-bold text-slate-800 text-lg leading-tight mb-1">{game.title}</h4>
                                                <span className="text-xs text-slate-500 font-medium bg-slate-100 px-2 py-0.5 rounded">{game.genre || 'General'}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-2 mb-4">
                                            <div className="flex items-center gap-2 text-xs text-slate-600">
                                                <Monitor size={14} className="text-slate-400"/>
                                                <span>{game.platform}</span>
                                            </div>
                                            {game.esportsPotential && (
                                                <div className="flex items-center gap-2 text-xs text-purple-700 font-bold">
                                                    <Trophy size={14}/>
                                                    <span>Esports Ready ({game.teamSize || 'Team'})</span>
                                                </div>
                                            )}
                                            {game.tournamentFormat && (
                                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                                    <Zap size={14} className="text-slate-400"/>
                                                    <span>Format: {game.tournamentFormat}</span>
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex justify-between items-center pt-3 border-t border-slate-100">
                                            <div className="flex gap-1">
                                                {game.esportsPotential && <span className="w-2 h-2 rounded-full bg-purple-500" title="Esports"></span>}
                                                {game.platform === 'PC' && <span className="w-2 h-2 rounded-full bg-cyan-500" title="PC"></span>}
                                                {game.platform !== 'PC' && <span className="w-2 h-2 rounded-full bg-blue-500" title="Console"></span>}
                                            </div>
                                            <button 
                                                onClick={() => handleRemoveGame(game.id)}
                                                className="text-slate-300 hover:text-red-500 transition-colors p-1"
                                                aria-label="Uninstall game"
                                            >
                                                <Trash2 size={16}/>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    </div>
  );
};

export default GameLibrary;
