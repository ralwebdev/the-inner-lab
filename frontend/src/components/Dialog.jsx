import { useEffect, useRef, useState } from 'react';
import { useDialog } from './DialogContext';
import { submitEnquiry } from '../services/enquiryService';
import LearningDialog, { Discovery } from '../modules/v6/LearningDialog';

function LeadForm({ course, setDialog }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  async function submit(event) {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    setSubmitting(true); setError('');
    const learningGoal = form.get('goal').trim(); const phone = form.get('phone').trim(); const role = form.get('role'); const plan = form.get('plan') || '';
    const goal = [learningGoal, 'Profile: '+role, phone ? 'Mobile / WhatsApp: '+phone : '', plan ? 'Membership preference: '+plan : ''].filter(Boolean).join('\n');
    try { await submitEnquiry({ name: form.get('name').trim(), email: form.get('email').trim(), goal, learningGoal, phone, role, plan, course, consent: 'yes' }); setDialog({ type: 'saved' }); }
    catch (err) { setError(err.message || 'Unable to submit your interest. Please try again.'); }
    finally { setSubmitting(false); }
  }
  return <><h2>Register interest</h2><p>{course}</p><form onSubmit={submit}><label htmlFor="name">Name</label><input id="name" name="name" required maxLength={200} autoComplete="name" /><label htmlFor="email">Email</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" /><label htmlFor="phone">Mobile / WhatsApp (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={25} placeholder="Phone number"/><label htmlFor="role">I am a</label><select id="role" name="role" required defaultValue=""><option value="">Choose your profile</option>{['Student','Working professional','Teacher / educator','Homemaker','Independent learner','Other'].map(x=><option key={x}>{x}</option>)}</select>{course.startsWith('Inner Circle membership enquiry')&&<><label htmlFor="plan">Membership preference</label><select id="plan" name="plan" required defaultValue=""><option value="">Select a plan</option>{['Monthly — ₹499','Quarterly — ₹1,299','Annual — ₹3,999','Help me choose'].map(x=><option key={x}>{x}</option>)}</select></>}<label htmlFor="goal">What would you like to learn? (optional)</label><textarea id="goal" name="goal" rows="3" maxLength={4700} /><label className="option"><input type="checkbox" required /> I agree to share this information with The Inner Lab to respond to my enquiry.</label>
    {/* <p className="small muted">Your enquiry will be stored in Google Sheets. No payment is collected.</p> */}

    {error && <p role="alert">{error}</p>}<button type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit interest'}</button></form></>;
}
function Resource({ title, items }) {
  function download() { const url = URL.createObjectURL(new Blob([title + '\n\n' + items.map((x, i) => `${i + 1}. ${x}\n\n________________________\n`).join('\n')], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = title.toLowerCase().replaceAll(' ', '-') + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  return <><h2>{title}</h2><p>Use these prompts privately in a notebook.</p><ol>{items.map(item => <li key={item}>{item}</li>)}</ol><button onClick={download}>Download text worksheet</button></>;
}
export default function Dialog() {
  const { dialog, setDialog, close, openLead } = useDialog(); const ref = useRef(null);
  useEffect(() => { const node = ref.current; if (dialog && !node.open) node.showModal(); if (!dialog && node.open) node.close(); }, [dialog]);
  return <dialog ref={ref} onClose={close} aria-label="The Inner Lab" className={dialog?.type?.startsWith('learning') || dialog?.type==='quiz'?'modal-wide':''}><button aria-label="Close dialog" className="close" onClick={close}>×</button>{dialog?.type === 'lead' && <LeadForm course={dialog.course} setDialog={setDialog} />}{dialog?.type === 'quiz' && <Discovery />}{dialog?.type === 'resource' && <Resource title={dialog.title} items={dialog.items} />}{dialog?.type?.startsWith('learning') && <LearningDialog key={dialog.kind+dialog.id+dialog.type} dialog={dialog}/ >}{dialog?.type === 'saved' && <><h2>Interest submitted</h2><p>Your enquiry has been received. This is not a confirmed registration, and no payment has been collected.</p><button onClick={close}>Done</button></>}{dialog?.type === 'result' && <><h2>Your next experiment</h2><p>Based on your own responses, consider these practices:</p><ul>{dialog.items.map(item => <li key={item}>{item}</li>)}</ul><p className="muted">This is not a score or diagnosis. Answers are not stored.</p><button onClick={() => openLead('Free introductory masterclass')}>Explore the free class</button></>}</dialog>;
}
