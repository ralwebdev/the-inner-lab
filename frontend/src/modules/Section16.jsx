import { useDialog } from '../components/DialogContext';
export default function Section16() {
  const { openLead } = useDialog();
  return (
<div className="dark"><section><h2>Begin with a question.<br />Not a conclusion.</h2><p>Explore how you think, learn and respond to the world.</p><button className="btn" onClick={() => openLead("Free introductory masterclass")}>Join the introductory masterclass</button></section></div>
  );
}
