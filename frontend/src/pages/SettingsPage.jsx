import React, { useState, useEffect } from 'react';
import { Sliders, Save, Cpu, ShieldAlert } from 'lucide-react';
import { fetchConfig, updateConfig } from '../api';

export default function SettingsPage() {
  const [config, setConfig] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchConfig().then(setConfig).catch(console.error);
  }, []);

  const handleSave = async () => {
    setSaving(true);
    await updateConfig(config);
    setSaving(false);
    alert("Algorithm successfully synced to Backend Engine.");
  }
  
  if (!config) return <div className="layout items-center justify-center w-full"><div className="spinner"></div></div>;

  return (
    <div>
      <h2 className="text-3xl mb-1 text-gradient">Engine Settings</h2>
      <p className="text-muted mb-6">Configure the algorithmic weighting and GenAI integration parameters in Real-Time.</p>

      <div className="grid grid-cols-2">
        <div className="glass-panel">
          <h3 className="text-xl font-semibold flex items-center gap-2 mb-4"><Sliders className="text-accent-blue" /> Algorithm Weights</h3>
          
          <div className="mb-4">
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Utility Payments Emphasis</label>
              <span className="text-accent-cyan">{config.utilityEmphasis}x</span>
            </div>
            <input type="range" style={{ width: '100%' }} min="0" max="100" value={config.utilityEmphasis} onChange={e => setConfig({...config, utilityEmphasis: Number(e.target.value)})} />
            <p className="text-sm text-muted mt-2">Impact of consistent residential bill payments on score.</p>
          </div>

          <div className="mb-4 mt-6">
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Overdraft Penalty Severity</label>
              <span className="text-accent-red">{config.overdraftPenalty}x</span>
            </div>
            <input type="range" style={{ width: '100%' }} min="0" max="250" value={config.overdraftPenalty} onChange={e => setConfig({...config, overdraftPenalty: Number(e.target.value)})} />
            <p className="text-sm text-muted mt-2">Points deducted per discrete overdraft occurrence.</p>
          </div>
        </div>

        <div className="glass-panel">
          <h3 className="text-xl font-semibold flex items-center gap-2 mb-4"><Cpu className="text-accent-green" /> GenAI Configuration</h3>
          
          <div className="glass-panel mb-4" style={{ background: 'rgba(0,0,0,0.2)', padding: '16px' }}>
             <div className="flex justify-between items-center">
               <div>
                 <h4 className="font-semibold mb-1">Strict Output Mode</h4>
                 <p className="text-sm text-muted">Force AI to avoid optimistic assumptions on missing data.</p>
               </div>
               <input type="checkbox" checked={config.strictMode} onChange={e => setConfig({...config, strictMode: e.target.checked})} style={{ width: '20px', height: '20px' }} />
             </div>
          </div>

          <div className="glass-panel" style={{ background: 'rgba(0,0,0,0.2)', padding: '16px' }}>
             <div className="flex justify-between items-center">
               <div>
                 <h4 className="font-semibold mb-1 flex items-center gap-2">Generate Guarantor Forms <ShieldAlert size={14} className="text-accent-red" /></h4>
                 <p className="text-sm text-muted">Auto-attach PDF logic for High-Risk applicants.</p>
               </div>
               <input type="checkbox" defaultChecked={false} style={{ width: '20px', height: '20px' }} />
             </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button className="btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? <><div className="spinner" /> Saving State...</> : <><Save size={18} /> Commit Settings to Engine</>}
        </button>
      </div>
    </div>
  );
}
