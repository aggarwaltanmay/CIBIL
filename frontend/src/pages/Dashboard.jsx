import React, { useEffect, useState } from 'react';
import { fetchApplicants } from '../api';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, Shield } from 'lucide-react';

export default function DashboardPage() {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchApplicants()
      .then(data => {
        setApplicants(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const getRiskIcon = (risk) => {
    if (risk.includes('Low')) return <ShieldCheck size={18} className="text-green" />;
    if (risk.includes('High')) return <ShieldAlert size={18} className="text-red" />;
    return <Shield size={18} className="text-blue" />;
  };

  return (
    <div>
      <h2 className="text-3xl mb-1 text-gradient">Application Dashboard</h2>
      <p className="text-muted mb-6">Review recent thin-file applicant alternative credit evaluations.</p>

      {loading ? (
        <div className="flex items-center gap-2"><div className="spinner" /> Loading applicants...</div>
      ) : (
        <div className="glass-panel">
          <table>
            <thead>
              <tr>
                <th>Applicant ID</th>
                <th>Name</th>
                <th>Employment</th>
                <th>Alt-Score</th>
                <th>Risk Level</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applicants.map(app => (
                <tr key={app.id}>
                  <td className="text-muted font-mono">{app.id}</td>
                  <td className="font-semibold">{app.name}</td>
                  <td>{app.employmentStatus}</td>
                  <td>
                    <span className="font-bold text-lg">{app.altScore}</span>
                  </td>
                  <td>
                    <span className={`badge badge-${app.riskLevel.split(' ')[0]}`}>
                      <span className="flex items-center gap-2">
                        {getRiskIcon(app.riskLevel)}
                        {app.riskLevel}
                      </span>
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn-secondary"
                      onClick={() => navigate(`/applicant/${app.id}`)}
                    >
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
