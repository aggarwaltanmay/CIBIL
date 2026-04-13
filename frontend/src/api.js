const API_URL = 'http://127.0.0.1:5001/api';

export const fetchApplicants = async () => {
  const res = await fetch(`${API_URL}/applicants`);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

export const fetchApplicantDetails = async (id) => {
  const res = await fetch(`${API_URL}/applicants/${id}`);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
};

export const runAIAnalysis = async (id) => {
  const res = await fetch(`${API_URL}/applicants/${id}/analyze`, { method: 'POST' });
  if (!res.ok) throw new Error("Failed to post");
  return res.json();
};

export const createApplicant = async (data) => {
  const res = await fetch(`${API_URL}/applicants`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Failed to create applicant");
  return res.json();
};

export const uploadApplicantStatement = async (formData) => {
  const res = await fetch(`${API_URL}/applicants/upload-statement`, {
    method: 'POST',
    body: formData
  });
  if (!res.ok) throw new Error("Failed to upload statement");
  return res.json();
};

export const fetchConfig = async () => {
  const res = await fetch(`${API_URL}/config`);
  return res.json();
};

export const updateConfig = async (data) => {
  const res = await fetch(`${API_URL}/config`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};
