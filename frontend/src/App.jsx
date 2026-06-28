import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Terminal, Layout, GitBranch, Settings as SettingsIcon, CodeSquare, Activity } from 'lucide-react';
import CmsEditor from './pages/CmsEditor';
import Dashboard from './pages/Dashboard';
import GithubSync from './pages/GithubSync';
import Settings from './pages/Settings';

const NavItem = ({ to, icon: Icon, label, number }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className="relative group block mb-1">
      <div
        className="flex items-center gap-3 px-4 py-3 transition-all duration-300"
        style={{
          borderLeft: `2px solid ${isActive ? '#05d9e8' : 'transparent'}`,
          background: isActive ? 'rgba(5, 217, 232, 0.05)' : 'transparent',
        }}
        onMouseEnter={(e) => { if (!isActive) { e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.borderLeftColor = '#1e1e2a'; }}}
        onMouseLeave={(e) => { if (!isActive) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderLeftColor = 'transparent'; }}}
      >
        <span className="font-mono text-cyber-muted opacity-50 group-hover:text-cyber-neonCyan transition-colors" style={{ fontSize: '10px', width: '16px' }}>{number}</span>
        <Icon size={16} className={`${isActive ? 'text-cyber-neonCyan' : 'text-cyber-muted'} group-hover:text-white transition-colors`} />
        <span
          className="font-mono tracking-widest group-hover:text-white transition-colors"
          style={{ fontSize: '11px', color: isActive ? '#fff' : '#64748b', fontWeight: isActive ? 700 : 400 }}
        >
          {label}
        </span>
      </div>
    </Link>
  );
};

function AppContent() {
  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#030305', backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
      <div className="scanline animate-scanline"></div>
      
      {/* Sidebar */}
      <div className="flex flex-col z-10 relative" style={{ width: '280px', borderRight: '1px solid #1e1e2a', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(20px)' }}>
        <div className="p-6" style={{ borderBottom: '1px solid #1e1e2a' }}>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center" style={{ width: '32px', height: '32px', background: 'rgba(5, 217, 232, 0.1)', border: '1px solid #05d9e8' }}>
              <Terminal size={16} style={{ color: '#05d9e8' }} />
            </div>
            <div>
              <h1 className="font-display font-bold text-white tracking-widest" style={{ fontSize: '12px' }}>NEXUS_CORE</h1>
              <p className="font-mono mt-1" style={{ fontSize: '10px', color: '#05d9e8', letterSpacing: '0.2em' }}>SYS.ONLINE</p>
            </div>
          </div>
        </div>
        
        <div className="px-6 py-4">
          <p className="data-label mb-4" style={{ color: '#64748b' }}>Navigation</p>
          <nav className="flex flex-col">
            <NavItem to="/" icon={Layout} label="OVERVIEW" number="01" />
            <NavItem to="/editor" icon={CodeSquare} label="VISUAL_EDITOR" number="02" />
            <NavItem to="/integrations" icon={GitBranch} label="DATA_SYNC" number="03" />
            <NavItem to="/settings" icon={SettingsIcon} label="CONFIG" number="04" />
          </nav>
        </div>
        
        <div className="mt-auto p-6" style={{ borderTop: '1px solid #1e1e2a' }}>
          <div className="flex items-center justify-between font-mono" style={{ fontSize: '10px' }}>
            <span style={{ color: '#64748b' }}>MEM_USAGE</span>
            <span style={{ color: '#ff2a6d' }}>84%</span>
          </div>
          <div className="mt-2" style={{ height: '3px', width: '100%', background: 'rgba(255,255,255,0.05)' }}>
            <div style={{ height: '100%', width: '84%', background: '#ff2a6d', position: 'relative' }}>
              <div className="animate-pulse" style={{ position: 'absolute', top: 0, right: 0, width: '6px', height: '100%', background: 'rgba(255,255,255,0.5)' }}></div>
            </div>
          </div>
          <button className="btn-hud w-full mt-6 justify-center">
            <Activity size={14} /> LIVE_PREVIEW
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto relative">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/editor" element={<CmsEditor />} />
          <Route path="/integrations" element={<GithubSync />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
