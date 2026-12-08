import { useState } from 'react';
import { clearLeads } from '../services/storage';
import { useDialog } from './DialogContext';
export default function Footer() {
  const [status, setStatus] = useState(''); const { openLead } = useDialog();
  function clear() { try { clearLeads(); setStatus('Local registrations cleared.'); } catch { setStatus('Browser storage unavailable.'); } }
  return <><footer><strong>the inner lab.</strong><p className="muted">Applied metacognition and reflective learning. Educational use only.</p>

    <p className="small">Enquiries are sent to The Inner Lab and stored in Google Sheets. You can remove registrations saved by the earlier prototype from this browser. <button className="secondary" onClick={clear}>Clear local registrations</button></p><p role="status">{status}</p></footer><div className="sticky"><span><strong>Start with awareness</strong><br /><span className="small">Free introductory session</span></span><button onClick={() => openLead('Free introductory masterclass')}>Join</button></div></>;
}
