import { useDialog } from '../components/DialogContext';
export default function Section7() {
  const { openLead } = useDialog();
  return (
<section className="split"><div><div className="eyebrow">Learner voices</div><h2>Real experiences matter.</h2><p>Read verified learner feedback as it becomes available after the founding cohort.</p><a className="btn" href="#testimonials">Learner testimonials</a></div><div className="tile"><h3>What would you like to learn?</h3><p>Try a free class and decide whether the approach fits your needs.</p><button onClick={() => openLead("Free introductory masterclass")}>Try a free class</button></div></section>
  );
}
