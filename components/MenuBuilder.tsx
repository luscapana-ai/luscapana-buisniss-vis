import React, { useState } from 'react';
import { MenuDesignConfig, MenuProduct } from '../types';
import { Palette, LayoutTemplate, Coffee, Type, Download, Printer } from 'lucide-react';

interface Props {
  menuItems: MenuProduct[];
}

const MenuBuilder: React.FC<Props> = ({ menuItems }) => {
  const [config, setConfig] = useState<MenuDesignConfig>({
      theme: 'Modern',
      showPrices: true,
      accentColor: '#4f46e5',
      fontStyle: 'Sans'
  });

  const getThemeStyles = () => {
      switch(config.theme) {
          case 'Rustic':
              return {
                  container: "bg-[#f3e9d2] border-8 border-double border-[#8b5e3c]",
                  header: "font-serif text-[#5c3a21] border-b-2 border-[#8b5e3c]",
                  itemTitle: "font-serif font-bold text-[#3e2723]",
                  price: "font-mono text-[#8b5e3c]",
                  bgPattern: "opacity-10 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"
              };
          case 'Tech':
              return {
                  container: "bg-slate-900 border border-slate-700",
                  header: "font-mono text-cyan-400 border-b border-slate-700 uppercase tracking-widest",
                  itemTitle: "font-mono text-white",
                  price: "text-emerald-400",
                  bgPattern: "opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"
              };
          case 'Elegant':
            return {
                container: "bg-white border border-slate-200",
                header: "font-serif text-slate-800 text-center italic",
                itemTitle: "font-serif font-bold text-slate-900",
                price: "font-serif italic text-slate-600",
                bgPattern: ""
            };
          default: // Modern
             return {
                container: "bg-white border border-slate-100 shadow-xl",
                header: "font-sans font-black text-slate-900 tracking-tighter",
                itemTitle: "font-sans font-bold text-slate-800",
                price: "font-bold text-indigo-600",
                bgPattern: ""
            };
      }
  };

  const theme = getThemeStyles();

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
       
       <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                <Palette className="text-pink-500" /> Menu Designer
            </h2>
            <button className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-700 transition-colors">
                <Download size={16}/> Export PDF
            </button>
       </div>

       <div className="grid lg:grid-cols-3 gap-8">
           {/* Controls */}
           <div className="lg:col-span-1 space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <LayoutTemplate size={18}/> Theme Settings
                    </h3>
                    
                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Style Preset</label>
                            <div className="grid grid-cols-2 gap-2">
                                {['Modern', 'Rustic', 'Tech', 'Elegant'].map((t) => (
                                    <button 
                                        key={t}
                                        onClick={() => setConfig({...config, theme: t as any})}
                                        className={`p-2 text-sm rounded border ${config.theme === t ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-bold' : 'border-slate-200 hover:bg-slate-50'}`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Typography</label>
                             <div className="flex gap-2">
                                <button onClick={() => setConfig({...config, fontStyle: 'Sans'})} className={`flex-1 p-2 border rounded ${config.fontStyle === 'Sans' ? 'bg-slate-100 font-bold' : ''}`}>Sans</button>
                                <button onClick={() => setConfig({...config, fontStyle: 'Serif'})} className={`flex-1 p-2 border rounded font-serif ${config.fontStyle === 'Serif' ? 'bg-slate-100 font-bold' : ''}`}>Serif</button>
                                <button onClick={() => setConfig({...config, fontStyle: 'Mono'})} className={`flex-1 p-2 border rounded font-mono ${config.fontStyle === 'Mono' ? 'bg-slate-100 font-bold' : ''}`}>Mono</button>
                             </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                             <span className="text-sm text-slate-700">Show Prices</span>
                             <button 
                                onClick={() => setConfig({...config, showPrices: !config.showPrices})}
                                className={`w-10 h-6 rounded-full p-1 transition-colors ${config.showPrices ? 'bg-green-500' : 'bg-slate-300'}`}
                             >
                                 <div className={`w-4 h-4 rounded-full bg-white transition-transform ${config.showPrices ? 'translate-x-4' : ''}`}></div>
                             </button>
                        </div>
                    </div>
                </div>
           </div>

           {/* Preview Canvas */}
           <div className="lg:col-span-2">
                <div className={`w-full aspect-[1/1.41] ${theme.container} p-12 relative overflow-hidden shadow-2xl transition-all duration-500`}>
                    <div className={`absolute inset-0 ${theme.bgPattern}`}></div>
                    
                    <div className="relative z-10 h-full flex flex-col">
                        <header className={`text-center mb-12 pb-4 ${theme.header}`}>
                             <h1 className="text-4xl mb-2">LUSCAPANA</h1>
                             <p className="text-sm opacity-70 tracking-widest uppercase">Est. 2025 • Oxford</p>
                        </header>

                        <div className="flex-1 space-y-6">
                            {/* Coffee Section */}
                            <div>
                                <h3 className={`text-lg mb-4 uppercase tracking-widest opacity-80 ${config.theme === 'Tech' ? 'text-cyan-600' : 'text-slate-500'}`}>Signatures</h3>
                                <div className="space-y-4">
                                    {menuItems.map((item) => (
                                        <div key={item.id} className="flex justify-between items-baseline group">
                                            <div className="flex-1">
                                                <div className="flex items-baseline">
                                                    <span className={`text-lg ${theme.itemTitle}`}>{item.name}</span>
                                                    <div className={`flex-1 border-b mx-4 opacity-20 ${config.theme === 'Tech' ? 'border-cyan-500' : 'border-black'}`}></div>
                                                </div>
                                                <p className={`text-xs mt-1 max-w-md ${config.theme === 'Tech' ? 'text-slate-400' : 'text-slate-500'}`}>
                                                    Premium single origin blend with notes of hazelnut.
                                                </p>
                                            </div>
                                            {config.showPrices && (
                                                <span className={`text-lg ${theme.price}`}>£{item.sellingPrice.toFixed(2)}</span>
                                            )}
                                        </div>
                                    ))}
                                    {menuItems.length === 0 && (
                                        <p className="text-center italic opacity-50 py-10">Add items in 'Menu Strategy' to populate.</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <footer className="text-center text-xs opacity-50 mt-auto">
                             <p>Follow us @luscapana_oxford</p>
                             <p>Please inform staff of any allergies.</p>
                        </footer>
                    </div>
                </div>
           </div>
       </div>
    </div>
  );
};

export default MenuBuilder;