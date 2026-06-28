import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { Plus, GripVertical, Settings2, Eye, LayoutTemplate, Type, Image as ImageIcon, Code, Box } from 'lucide-react';

const availableComponents = [
  { id: 'hero', name: 'HERO_MODULE', icon: <LayoutTemplate size={16} /> },
  { id: 'about', name: 'BIO_TEXT_NODE', icon: <Type size={16} /> },
  { id: 'projects', name: 'GITHUB_REPOS', icon: <Code size={16} /> },
  { id: 'gallery', name: 'MEDIA_ARRAY', icon: <ImageIcon size={16} /> },
];

const CmsEditor = () => {
  const [items, setItems] = useState([
    { id: 'hero-1', type: 'hero', title: 'HERO_MODULE_01', config: { heading: 'HELLO WORLD', sub: 'Fullstack Dev' } },
    { id: 'projects-1', type: 'projects', title: 'GITHUB_REPOS_01', config: { limit: 4 } },
  ]);

  return (
    <div className="h-full flex flex-col max-w-7xl mx-auto">
      <header className="p-8 pb-6 border-b border-cyber-border flex justify-between items-end bg-cyber-bg/80 backdrop-blur-md sticky top-0 z-20">
        <div>
          <p className="data-label text-cyber-neonCyan mb-2">MODULE_02 // LAYOUT_ENGINE</p>
          <h1 className="text-3xl font-display font-bold text-white tracking-widest">
            VISUAL_EDITOR
          </h1>
        </div>
        <div className="flex gap-4">
          <button className="btn-hud text-cyber-neonCyan border-cyber-neonCyan/30">
            <Eye size={14} /> PREVIEW_BUILD
          </button>
          <button className="btn-hud-primary">
            COMPILE_LAYOUT
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Editor Canvas */}
        <div className="flex-1 p-8 overflow-y-auto relative">
          {/* Canvas Blueprint Grid Pattern */}
          <div className="absolute inset-0 bg-grid-pattern opacity-50 pointer-events-none -z-10"></div>
          
          <Reorder.Group axis="y" values={items} onReorder={setItems} className="space-y-4">
            {items.map((item, idx) => (
              <Reorder.Item key={item.id} value={item} className="glass-panel p-0 hud-corners flex group">
                <div className="w-8 flex flex-col border-r border-cyber-border bg-black/40">
                  <div className="p-2 flex-1 cursor-grab active:cursor-grabbing text-cyber-muted hover:text-white transition-colors flex flex-col items-center justify-center border-b border-cyber-border/50">
                    <GripVertical size={14} />
                  </div>
                  <div className="py-2 text-center font-mono text-[9px] text-cyber-muted">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                </div>
                
                <div className="flex-1 p-5 flex justify-between items-center bg-cyber-panel group-hover:bg-cyber-panelActive transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 border border-cyber-border bg-black/50 flex items-center justify-center text-cyber-neonCyan">
                      <Box size={18} />
                    </div>
                    <div>
                      <h3 className="font-mono text-sm text-white tracking-wider mb-1">{item.title}</h3>
                      <div className="flex gap-3 text-[10px] font-mono text-cyber-muted">
                        <span>TYPE: {item.type.toUpperCase()}</span>
                        <span>ID: {item.id.split('-')[1]}</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 border border-transparent hover:border-cyber-border hover:bg-black/40 text-cyber-muted hover:text-cyber-neonPink transition-all">
                    <Settings2 size={16} />
                  </button>
                </div>
              </Reorder.Item>
            ))}
          </Reorder.Group>
          
          <button className="mt-8 w-full border border-dashed border-cyber-border bg-black/20 p-8 flex flex-col items-center justify-center text-cyber-muted hover:text-cyber-neonCyan hover:border-cyber-neonCyan/50 hover:bg-cyber-neonCyan/5 transition-all group hud-corners">
            <div className="mb-3 text-cyber-border group-hover:text-cyber-neonCyan transition-colors">
              <Plus size={24} />
            </div>
            <span className="font-mono text-xs tracking-[0.2em] uppercase">Initialize_New_Module</span>
          </button>
        </div>

        {/* Component Library Sidebar */}
        <div className="w-72 border-l border-cyber-border bg-black/40 backdrop-blur-md p-6 flex flex-col overflow-y-auto">
          <h3 className="data-label text-cyber-neonCyan mb-6 border-b border-cyber-border pb-4">NODE_LIBRARY</h3>
          
          <div className="space-y-3">
            {availableComponents.map(comp => (
              <div key={comp.id} className="border border-cyber-border bg-cyber-bg p-3 flex items-center gap-4 cursor-pointer hover:border-cyber-neonCyan hover:bg-cyber-neonCyan/5 transition-all group">
                <div className="text-cyber-muted group-hover:text-cyber-neonCyan p-2 border border-cyber-border/50 bg-black/50">
                  {comp.icon}
                </div>
                <span className="font-mono text-xs text-cyber-muted group-hover:text-white transition-colors">{comp.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CmsEditor;
