import { useDialog } from '../components/DialogContext';
import MediaSlot from './MediaSlot';
export default function Section13() {
  const { openLead } = useDialog();
  return (
<div className="band"><section id="testimonials"><div className="eyebrow">Learner voices</div><h2>Experiences, not promises.</h2><MediaSlot slot="testimonialSlot">Learner video testimonials · coming soon</MediaSlot><div className="tile"><h3>Founding cohort feedback</h3><p>Verified learner testimonials will be published here after the first cohort, with permission. No testimonials have been fabricated.</p><button className="secondary" onClick={() => openLead("Founding cohort feedback and updates")}>Be part of the first cohort</button></div></section></div>
  );
}
