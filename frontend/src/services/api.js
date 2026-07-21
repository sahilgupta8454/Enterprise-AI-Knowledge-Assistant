import axios from 'axios';

const API_BASE = '/api';

export const sendChatMessage = async (message, mode = 'all_in_one', sessionId = 'default') => {
  const res = await axios.post(`${API_BASE}/chat`, {
    message,
    mode,
    session_id: sessionId
  });
  return res.data;
};

export const fetchDocuments = async () => {
  const res = await axios.get(`${API_BASE}/documents`);
  return res.data;
};

export const uploadDocument = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const res = await axios.post(`${API_BASE}/documents/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
  return res.data;
};

export const fetchDBSchema = async () => {
  const res = await axios.get(`${API_BASE}/database/schema`);
  return res.data;
};

export const executeSQL = async (sql) => {
  const res = await axios.post(`${API_BASE}/database/query`, { sql });
  return res.data;
};

export const generateReport = async (title, summary, sections) => {
  const res = await axios.post(`${API_BASE}/reports/generate`, { title, summary, sections });
  return res.data;
};
