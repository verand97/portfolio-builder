import React from 'react';
import { motion } from 'framer-motion';
import { Users, Code, Activity, GitBranch, ArrowUpRight, Server, Database } from 'lucide-react';

const StatBox = ({ title, value, unit, trend, icon: Icon, color, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="glass-panel p-5 hud-corners"
  >
    <div className="flex justify-between items-start mb-4">
      <span className="data-label">{title}</span>
      <Icon size={14} className={`text-${color} opacity-80`} />
    </div>
    <div className="flex items-baseline gap-2">
      <h3 className="text-3xl font-display text-white">{value}</h3>
      {unit && <span className="text-xs font-mono text-cyber-muted">{unit}</span>}
    </div>
    <div className="mt-4 flex items-center gap-2 text-[10px] font-mono">
      <span className="text-cyber-neonCyan flex items-center"><ArrowUpRight size={10} className="mr-1"/> {trend}</span>
      <span className="text-cyber-muted">vs last cycle</span>
    </div>
  </motion.div>
);

const Dashboard = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-12 flex justify-between items-end border-b border-cyber-border pb-6">
        <div>
          <p className="data-label text-cyber-neonCyan mb-2">MODULE_01 // METRICS</p>
          <h1 className="text-3xl font-display text-white tracking-widest">
            SYSTEM_OVERVIEW
          </h1>
        </div>
        <div className="text-right">
          <p className="font-mono text-xs text-cyber-muted">UPTIME: <span className="text-white">99.99%</span></p>
          <p className="font-mono text-xs text-cyber-muted mt-1">LATENCY: <span className="text-cyber-neonCyan">14ms</span></p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatBox delay={0.1} title="TOTAL_VIEWS" value="8,492" trend="+12.5%" icon={Users} color="cyber-neonCyan" />
        <StatBox delay={0.2} title="ACTIVE_PROJECTS" value="24" trend="+3.2%" icon={Code} color="cyber-neonPink" />
        <StatBox delay={0.3} title="COMMITS_7D" value="142" trend="+18.4%" icon={Activity} color="cyber-neonPurple" />
        <StatBox delay={0.4} title="SYNCED_REPOS" value="48" trend="0.0%" icon={GitBranch} color="white" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="lg:col-span-2 glass-panel p-6 hud-corners"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="data-label text-cyber-neonCyan">CONTRIBUTION_MATRIX // 30D</h3>
            <span className="font-mono text-[10px] bg-cyber-neonCyan/10 text-cyber-neonCyan px-2 py-1 border border-cyber-neonCyan/30">LIVE_DATA</span>
          </div>
          <div className="h-48 flex items-end gap-1 px-2">
            {Array.from({ length: 30 }).map((_, i) => {
              const height = Math.floor(Math.random() * 80) + 20;
              return (
                <div key={i} className="flex-1 group relative h-full flex items-end">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: 0.5 + (i * 0.02) }}
                    className="w-full bg-cyber-neonCyan/20 border-t border-cyber-neonCyan group-hover:bg-cyber-neonCyan transition-all"
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex justify-between font-mono text-[10px] text-cyber-muted px-2">
            <span>T-30</span>
            <span>T-0 (NOW)</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
          className="glass-panel p-6 hud-corners"
        >
          <h3 className="data-label text-cyber-neonPurple mb-6">NODE_STATUS</h3>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="mt-1">
                <Database size={16} className="text-cyber-muted" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-xs text-white">PostgreSQL_DB</span>
                  <span className="font-mono text-[10px] text-green-400">ONLINE</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-none"><div className="h-full bg-green-400 w-full"></div></div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="mt-1">
                <Server size={16} className="text-cyber-muted" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-xs text-white">Redis_Cache</span>
                  <span className="font-mono text-[10px] text-green-400">ACTIVE</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-none"><div className="h-full bg-green-400 w-[95%]"></div></div>
              </div>
            </div>

            <div className="flex items-start gap-4 opacity-60">
              <div className="mt-1">
                <GitBranch size={16} className="text-cyber-muted" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-xs text-white">GitHub_API</span>
                  <span className="font-mono text-[10px] text-cyber-neonPink">RATE_LIMIT</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-none"><div className="h-full bg-cyber-neonPink w-[30%]"></div></div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-cyber-border">
            <button className="btn-hud w-full justify-center">RUN_DIAGNOSTICS</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
