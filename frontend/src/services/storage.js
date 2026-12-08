const KEY = 'innerlab-leads';
export function saveLead(lead) { const records = JSON.parse(localStorage.getItem(KEY) || '[]'); records.push({ ...lead, date: new Date().toISOString() }); localStorage.setItem(KEY, JSON.stringify(records)); }
export function clearLeads() { localStorage.removeItem(KEY); }
