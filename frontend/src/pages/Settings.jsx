import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Server, Palette, Shield, Save, Check } from 'lucide-react';

const SettingsSection = ({ icon: Icon, title, children, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-panel hud-corners p-6 mb-6"
  >
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cyber-border">
      <div className="w-8 h-8 border border-cyber-border bg-black/50 flex items-center justify-center">
        <Icon size={16} className="text-cyber-neonCyan" />
      </div>
      <h3 className="font-mono text-sm text-white tracking-wider">{title}</h3>
    </div>
    {children}
  </motion.div>
);

const InputField = ({ label, value, onChange, placeholder, type = 'text' }) => (
  <div className="mb-4">
    <label className="data-label mb-2">{label}</label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      className="w-full bg-transparent border border-cyber-border px-3 py-2 font-mono text-sm text-white focus:border-cyber-neonCyan focus:outline-none transition-colors"
      placeholder={placeholder}
    />
  </div>
);

const Settings = () => {
  const [saved, setSaved] = useState(false);
  const [theme, setTheme] = useState('cyberpunk');
  const [accentColor, setAccentColor] = useState('#05d9e8');

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <header className="mb-12 border-b border-cyber-border pb-6 flex justify-between items-end">
        <div>
          <p className="data-label text-cyber-neonCyan mb-2">MODULE_04 // SYSTEM_CONFIG</p>
          <h1 className="text-3xl font-display text-white tracking-widest">SETTINGS</h1>
        </div>
        <button onClick={handleSave} className="btn-hud-primary">
          {saved ? <Check size={14} /> : <Save size={14} />}
          {saved ? 'SAVED' : 'APPLY_CONFIG'}
        </button>
      </header>

      <SettingsSection icon={Database} title="DATABASE_CONFIG" delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="DB_HOST" value="localhost" placeholder="127.0.0.1" />
          <InputField label="DB_PORT" value="5432" placeholder="5432" />
          <InputField label="DB_NAME" value="portfolio_cms" placeholder="database_name" />
          <InputField label="DB_USER" value="cms_user" placeholder="username" />
        </div>
        <div className="mt-4 flex items-center gap-3 text-[10px] font-mono">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-green-400">CONNECTION_ACTIVE</span>
          <span className="text-cyber-muted">// PostgreSQL 15.x</span>
        </div>
      </SettingsSection>

      <SettingsSection icon={Server} title="REDIS_CACHE" delay={0.2}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InputField label="REDIS_HOST" value="localhost" placeholder="127.0.0.1" />
          <InputField label="REDIS_PORT" value="6379" placeholder="6379" />
        </div>
        <div className="mt-2 border border-cyber-border bg-black/30 p-4">
          <span className="data-label">CACHE_STATS</span>
          <div className="grid grid-cols-3 gap-4 mt-3">
            <div>
              <span className="font-mono text-[10px] text-cyber-muted block">HIT_RATE</span>
              <span className="font-display text-xl text-white">94.2%</span>
            </div>
            <div>
              <span className="font-mono text-[10px] text-cyber-muted block">KEYS_STORED</span>
              <span className="font-display text-xl text-white">1,847</span>
            </div>
            <div>
              <span className="font-mono text-[10px] text-cyber-muted block">AVG_LATENCY</span>
              <span className="font-display text-xl text-cyber-neonCyan">14ms</span>
            </div>
          </div>
        </div>
      </SettingsSection>

      <SettingsSection icon={Palette} title="THEME_ENGINE" delay={0.3}>
        <div className="mb-6">
          <span className="data-label mb-3">PRESET_THEMES</span>
          <div className="flex gap-3 mt-2">
            {[
              { id: 'cyberpunk', label: 'CYBERPUNK', colors: ['#05d9e8', '#ff2a6d', '#7b2cbf'] },
              { id: 'synthwave', label: 'SYNTHWAVE', colors: ['#ff71ce', '#01cdfe', '#05ffa1'] },
              { id: 'matrix', label: 'MATRIX', colors: ['#00ff41', '#008f11', '#003b00'] },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={`flex-1 border p-4 transition-all cursor-pointer ${
                  theme === t.id ? 'border-cyber-neonCyan bg-cyber-neonCyan/5' : 'border-cyber-border hover:border-cyber-muted'
                }`}
              >
                <div className="flex gap-1 mb-3">
                  {t.colors.map((c, i) => (
                    <span key={i} className="w-4 h-4 rounded-full" style={{ background: c }}></span>
                  ))}
                </div>
                <span className="font-mono text-[10px] tracking-widest text-cyber-muted">{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="data-label mb-3">ACCENT_COLOR</span>
          <div className="flex items-center gap-4 mt-2">
            <input
              type="color"
              value={accentColor}
              onChange={(e) => setAccentColor(e.target.value)}
              className="w-10 h-10 bg-transparent border border-cyber-border cursor-pointer"
            />
            <span className="font-mono text-sm text-white">{accentColor.toUpperCase()}</span>
            <div className="h-6 flex-1 rounded" style={{ background: `linear-gradient(to right, ${accentColor}, transparent)` }}></div>
          </div>
        </div>
      </SettingsSection>

      <SettingsSection icon={Shield} title="API_SECURITY" delay={0.4}>
        <InputField label="GITHUB_TOKEN" value="ghp_xxxx••••••••••••" type="password" placeholder="ghp_..." />
        <InputField label="CORS_ORIGIN" value="http://localhost:5173" placeholder="https://yourdomain.com" />
        <div className="mt-2 p-3 border border-cyber-neonPink/30 bg-cyber-neonPink/5">
          <span className="font-mono text-[10px] text-cyber-neonPink tracking-widest">⚠ WARNING: Do not expose API tokens in production builds</span>
        </div>
      </SettingsSection>
    </div>
  );
};

export default Settings;
