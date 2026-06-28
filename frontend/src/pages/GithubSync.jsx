import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, RefreshCw, Star, ExternalLink, Clock, Zap } from 'lucide-react';

const mockRepos = [
  { id: 1, name: 'nexus-portfolio', description: 'Cyberpunk portfolio builder CMS', language: 'Python', stars: 142, updated: '2h ago' },
  { id: 2, name: 'quantum-api', description: 'High-performance REST API boilerplate', language: 'TypeScript', stars: 89, updated: '5h ago' },
  { id: 3, name: 'neural-dashboard', description: 'Real-time analytics dashboard', language: 'JavaScript', stars: 67, updated: '1d ago' },
  { id: 4, name: 'crypto-sentinel', description: 'Cryptocurrency monitoring system', language: 'Python', stars: 203, updated: '3d ago' },
  { id: 5, name: 'vector-engine', description: 'Custom 2D game engine with WebGL', language: 'Rust', stars: 312, updated: '1w ago' },
  { id: 6, name: 'datastream-cli', description: 'CLI tool for data pipeline management', language: 'Go', stars: 45, updated: '2w ago' },
];

const langColor = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Rust: '#dea584',
  Go: '#00ADD8',
};

const GithubSync = () => {
  const [username, setUsername] = useState('verand97');
  const [syncing, setSyncing] = useState(false);
  const [synced, setSynced] = useState(true);

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => { setSyncing(false); setSynced(true); }, 2000);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-12 border-b border-cyber-border pb-6">
        <p className="data-label text-cyber-neonCyan mb-2">MODULE_03 // INTEGRATIONS</p>
        <h1 className="text-3xl font-display text-white tracking-widest">DATA_SYNC</h1>
      </header>

      {/* GitHub Connection Card */}
      <div className="glass-panel hud-corners p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border border-cyber-border bg-black/50 flex items-center justify-center">
              <GitBranch size={18} className="text-cyber-neonCyan" />
            </div>
            <div>
              <h3 className="font-mono text-sm text-white tracking-wider">GITHUB_CONNECTION</h3>
              <p className="font-mono text-[10px] text-cyber-muted mt-1">
                STATUS: {synced ? <span className="text-green-400">LINKED</span> : <span className="text-cyber-neonPink">DISCONNECTED</span>}
              </p>
            </div>
          </div>
          <button onClick={handleSync} className="btn-hud" disabled={syncing}>
            <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} />
            {syncing ? 'SYNCING...' : 'FORCE_SYNC'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border border-cyber-border bg-black/30 p-4">
            <span className="data-label">USERNAME</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full mt-2 bg-transparent border border-cyber-border px-3 py-2 font-mono text-sm text-white focus:border-cyber-neonCyan focus:outline-none transition-colors"
              placeholder="github_username"
            />
          </div>
          <div className="border border-cyber-border bg-black/30 p-4">
            <span className="data-label">LAST_SYNC</span>
            <div className="flex items-center gap-2 mt-2">
              <Clock size={14} className="text-cyber-muted" />
              <span className="font-mono text-sm text-white">2 minutes ago</span>
            </div>
          </div>
          <div className="border border-cyber-border bg-black/30 p-4">
            <span className="data-label">CACHE_TTL</span>
            <div className="flex items-center gap-2 mt-2">
              <Zap size={14} className="text-cyber-neonCyan" />
              <span className="font-mono text-sm text-white">3600s (Redis)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Repository Grid */}
      <div className="mb-6 flex items-center justify-between">
        <span className="data-label text-cyber-neonPurple">SYNCED_REPOSITORIES ({mockRepos.length})</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockRepos.map((repo, idx) => (
          <motion.div
            key={repo.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="glass-panel hud-corners p-5 group hover:border-cyber-neonCyan/30 transition-colors cursor-pointer"
            style={{ borderColor: '#1e1e2a' }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(5, 217, 232, 0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = '#1e1e2a'}
          >
            <div className="flex items-start justify-between mb-3">
              <h4 className="font-mono text-sm text-white tracking-wider group-hover:text-cyber-neonCyan transition-colors">{repo.name}</h4>
              <ExternalLink size={14} className="text-cyber-muted opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <p className="font-mono text-xs text-cyber-muted mb-4 leading-relaxed">{repo.description}</p>
            <div className="flex items-center justify-between text-[10px] font-mono text-cyber-muted">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: langColor[repo.language] || '#888' }}></span>
                  {repo.language}
                </span>
                <span className="flex items-center gap-1">
                  <Star size={10} /> {repo.stars}
                </span>
              </div>
              <span>{repo.updated}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GithubSync;
