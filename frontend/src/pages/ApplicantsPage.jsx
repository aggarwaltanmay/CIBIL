import React, { useEffect, useState } from 'react';
import { fetchApplicants, createApplicant, uploadApplicantStatement } from '../api';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ShieldCheck, ShieldAlert, Shield, Plus, X, UploadCloud, Link as LinkIcon, Sparkles } from 'lucide-react';

export default function ApplicantsPage() {
  const [applicants, setApplicants] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', age: '', employmentStatus: 'Full-time', monthlyIncomeEst: '' });
  const [submitting, setSubmitting] = useState(false);
  const [dataMode, setDataMode] = useState('synthetic');
  const [file, setFile] = useState(null);
  
  const navigate = useNavigate();

  const loadData = () => {
    fetchApplicants().then(data => { setApplicants(data); setLoading(false); }).catch(console.error);
  };

  useEffect(() => { loadData(); }, []);

  const handleSynthetic = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await createApplicant(formData);
      closeModal();
    } catch (err) { console.error(err); }
    setSubmitting(false);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return alert('Select a CSV file');
    setSubmitting(true);
    const fd = new FormData();
    fd.append('name', formData.name); fd.append('age', formData.age);
    fd.append('employmentStatus', formData.employmentStatus); fd.append('monthlyIncomeEst', formData.monthlyIncomeEst);
    fd.append('statement', file);
    try {
      await uploadApplicantStatement(fd);
      closeModal();
    } catch (err) { console.error(err); }
    setSubmitting(false);
  };

  const handlePlaid = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(async () => {
      await createApplicant(formData);
      closeModal();
    }, 2500); // Simulate OAuth handshake delay
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({ name: '', age: '', employmentStatus: 'Full-time', monthlyIncomeEst: '' });
    setFile(null);
    loadData();
  };

  const getRiskIcon = (risk) => {
    if (risk.includes('Low')) return <ShieldCheck size={18} className="text-green" />;
    if (risk.includes('High')) return <ShieldAlert size={18} className="text-red" />;
    return <Shield size={18} className="text-blue" />;
  };

  const filtered = applicants.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl mb-1 text-gradient">Applicant Directory</h2>
          <p className="text-muted">Search and manage all alternative credit profiles.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={16} /> Add Applicant
        </button>
      </div>
      
      <div className="glass-panel mb-6 flex gap-4 items-center">
        <div className="flex-1 flex items-center gap-3" style={{ background: 'rgba(0,0,0,0.2)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
          <Search className="text-muted" size={18} />
          <input type="text" placeholder="Search by name or ID..." style={{ background: 'transparent', border: 'none', color: 'white', outline: 'none', width: '100%', fontFamily: 'var(--font-main)' }} value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button className="btn-secondary"><Filter size={16} /> Filters</button>
      </div>

      {loading ? <div className="spinner"></div> : (
        <div className="grid grid-cols-3">
          {filtered.map(app => (
            <div key={app.id} className="glass-panel cursor-pointer" style={{ transition: 'border 0.2s' }} onMouseEnter={e => e.currentTarget.style.border='1px solid var(--accent-cyan)'} onMouseLeave={e => e.currentTarget.style.border='1px solid var(--border-color)'} onClick={() => navigate(`/applicant/${app.id}`)}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{app.name}</h3>
                  <p className="text-sm text-muted font-mono">{app.id}</p>
                </div>
                <span className={`badge badge-${app.riskLevel.split(' ')[0]}`}>{app.riskLevel}</span>
              </div>
              <div className="flex justify-between items-end mt-6">
                <div>
                  <p className="text-sm text-muted mb-1">Alt-Score</p>
                  <p className="text-2xl font-bold text-gradient">{app.altScore}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted mb-1">Status</p>
                  <p className="text-sm font-semibold">{app.employmentStatus}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
           <div className="glass-panel" style={{ width: '450px', background: 'var(--bg-dark)' }}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">New Applicant Setup</h3>
                <button onClick={closeModal} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}><X size={20} /></button>
              </div>

              <div className="flex gap-2 mb-6 p-1" style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                <button onClick={() => setDataMode('synthetic')} className="flex-1 py-2 text-sm font-semibold" style={{ background: dataMode === 'synthetic' ? 'var(--bg-glass)' : 'transparent', borderRadius: '8px', border: 'none', color: dataMode === 'synthetic' ? 'white' : 'var(--text-muted)', cursor: 'pointer' }}>Synthetic</button>
                <button onClick={() => setDataMode('csv')} className="flex-1 py-2 text-sm font-semibold" style={{ background: dataMode === 'csv' ? 'var(--bg-glass)' : 'transparent', borderRadius: '8px', border: 'none', color: dataMode === 'csv' ? 'white' : 'var(--text-muted)', cursor: 'pointer' }}>Upload CSV</button>
                <button onClick={() => setDataMode('plaid')} className="flex-1 py-2 text-sm font-semibold" style={{ background: dataMode === 'plaid' ? 'var(--bg-glass)' : 'transparent', borderRadius: '8px', border: 'none', color: dataMode === 'plaid' ? 'white' : 'var(--text-muted)', cursor: 'pointer' }}>Plaid JSON</button>
              </div>

              <form onSubmit={dataMode === 'csv' ? handleUpload : dataMode === 'plaid' ? handlePlaid : handleSynthetic} className="flex-col gap-4 flex">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted mb-1 block">Full Name</label>
                    <input type="text" required style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white' }} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-sm text-muted mb-1 block">Age</label>
                    <input type="number" required style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white' }} value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-muted mb-1 block">Employment Status</label>
                    <select style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', WebkitAppearance: 'none' }} value={formData.employmentStatus} onChange={e => setFormData({...formData, employmentStatus: e.target.value})}>
                      <option style={{color: 'black'}} value="Full-time">Full-time</option>
                      <option style={{color: 'black'}} value="Part-time">Part-time</option>
                      <option style={{color: 'black'}} value="Freelancer">Freelancer</option>
                      <option style={{color: 'black'}} value="Self-Employed">Self-Employed</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-muted mb-1 block">Est. Monthly Income ($)</label>
                    <input type="number" required style={{ width: '100%', padding: '10px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white' }} value={formData.monthlyIncomeEst} onChange={e => setFormData({...formData, monthlyIncomeEst: e.target.value})} />
                  </div>
                </div>

                {dataMode === 'csv' && (
                  <div className="mt-2 p-6 border-dashed" style={{ border: '2px dashed var(--border-color)', borderRadius: '12px', textAlign: 'center' }}>
                    <UploadCloud className="text-accent-cyan mx-auto mb-2" size={32} />
                    <p className="text-sm mb-2">Upload Raw Statement (.csv)</p>
                    <input type="file" accept=".csv" onChange={e => setFile(e.target.files[0])} style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }} />
                  </div>
                )}
                
                {dataMode === 'plaid' && (
                  <div className="mt-2 p-6" style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '12px', textAlign: 'center' }}>
                    <LinkIcon className="text-accent-green mx-auto mb-2" size={32} />
                    <p className="text-sm mb-2 text-accent-green">Plaid API OAuth Connection</p>
                    <p className="text-xs text-muted">A secure modal will trigger allowing the user to seamlessly authenticate and import payload data.</p>
                  </div>
                )}

                <button type="submit" className="btn-primary flex justify-center items-center gap-2 mt-4" style={{ width: '100%' }} disabled={submitting}>
                  {submitting ? <><div className="spinner" /> {dataMode === 'plaid' ? 'Awaiting Plaid Webhook...' : 'Processing Data...'}</> : 
                   dataMode === 'csv' ? <><UploadCloud size={16} /> Parse Statement</> : 
                   dataMode === 'plaid' ? <><LinkIcon size={16} /> Link Bank Account</> : 
                   <><Sparkles size={16} /> Synthesize Profile</>
                  }
                </button>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}
