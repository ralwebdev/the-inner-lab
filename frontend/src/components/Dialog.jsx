import { useEffect, useRef, useState } from 'react';
import { useDialog } from './DialogContext';
import { submitEnquiry } from '../services/enquiryService';

const questions = ['I notice when my attention drifts.', 'I distinguish my assumptions from facts.', 'I consider evidence that challenges my beliefs.', 'I reflect on decisions after making them.'];
const prompts = ['Try noticing a distraction and gently returning to your task.', 'Write one fact and one interpretation about a recent event.', 'Ask what evidence would change your mind.', 'Spend two minutes reviewing a recent decision.'];

function LeadForm({ course, setDialog }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  async function submit(event) {
    event.preventDefault(); const form = new FormData(event.currentTarget);
    setSubmitting(true); setError('');
    try { await submitEnquiry({ name: form.get('name').trim(), email: form.get('email').trim(), goal: form.get('goal').trim(), course, consent: 'yes' }); setDialog({ type: 'saved' }); }
    catch (err) { setError(err.message || 'Unable to submit your interest. Please try again.'); }
    finally { setSubmitting(false); }
  }
  return <><h2>Register interest</h2><p>{course}</p><form onSubmit={submit}><label htmlFor="name">Name</label><input id="name" name="name" required maxLength={200} autoComplete="name" /><label htmlFor="email">Email</label><input id="email" name="email" type="email" required maxLength={254} autoComplete="email" /><label htmlFor="goal">What would you like to learn? (optional)</label><textarea id="goal" name="goal" rows="3" maxLength={5000} /><label className="option"><input type="checkbox" required /> I agree to share this information with The Inner Lab to respond to my enquiry.</label>
    {/* <p className="small muted">Your enquiry will be stored in Google Sheets. No payment is collected.</p> */}

    {error && <p role="alert">{error}</p>}<button type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit interest'}</button></form></>;
}
function Reflection({ setDialog }) {
  function submit(event) { event.preventDefault(); const form = new FormData(event.currentTarget); const answers = questions.map((_, i) => Number(form.get('q' + i))); const lowest = Math.min(...answers); setDialog({ type: 'result', items: prompts.filter((_, i) => answers[i] === lowest) }); }
  return <><h2>Thinking habits reflection</h2><p className="muted">Private, non-validated reflection. Not a psychological assessment.</p><form onSubmit={submit}>{questions.map((question, i) => <fieldset key={question}><legend>{i + 1}. {question}</legend>{['Rarely', 'Sometimes', 'Often'].map((label, j) => <label className="option" key={label}><input type="radio" name={'q' + i} value={j} required />{label}</label>)}</fieldset>)}<button>See reflection</button></form></>;
}
function Resource({ title, items }) {
  function download() { const url = URL.createObjectURL(new Blob([title + '\n\n' + items.map((x, i) => `${i + 1}. ${x}\n\n________________________\n`).join('\n')], { type: 'text/plain' })); const a = document.createElement('a'); a.href = url; a.download = title.toLowerCase().replaceAll(' ', '-') + '.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  return <><h2>{title}</h2><p>Use these prompts privately in a notebook.</p><ol>{items.map(item => <li key={item}>{item}</li>)}</ol><button onClick={download}>Download text worksheet</button></>;
}
export default function Dialog() {
  const { dialog, setDialog, close, openLead } = useDialog(); const ref = useRef(null);
  useEffect(() => { const node = ref.current; if (dialog && !node.open) node.showModal(); if (!dialog && node.open) node.close(); }, [dialog]);
  return <dialog ref={ref} onClose={close} aria-label="The Inner Lab"><button aria-label="Close dialog" className="close" onClick={close}>×</button>{dialog?.type === 'lead' && <LeadForm course={dialog.course} setDialog={setDialog} />}{dialog?.type === 'quiz' && <Reflection setDialog={setDialog} />}{dialog?.type === 'resource' && <Resource title={dialog.title} items={dialog.items} />}{dialog?.type === 'saved' && <><h2>Interest submitted</h2><p>Your enquiry has been received. This is not a confirmed registration, and no payment has been collected.</p><button onClick={close}>Done</button></>}{dialog?.type === 'result' && <><h2>Your next experiment</h2><p>Based on your own responses, consider these practices:</p><ul>{dialog.items.map(item => <li key={item}>{item}</li>)}</ul><p className="muted">This is not a score or diagnosis. Answers are not stored.</p><button onClick={() => openLead('Free introductory masterclass')}>Explore the free class</button></>}</dialog>;
}
