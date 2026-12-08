import { useDialog } from '../components/DialogContext';
export default function Section6() {
  const { openLead } = useDialog();
  return (
<section id="intro"><div className="eyebrow">Try before you commit</div><h2>Start small. Experience the teaching.</h2><div className="split"><article className="tile"><h3>Discover Your Mind</h3><div className="price">Free</div><p>60-minute live introduction. Learn to tell the difference between a fact and your interpretation, with a guided exercise.</p><button onClick={() => openLead("Free introductory masterclass")}>Register interest</button></article><article className="tile featured"><h3>The Metacognition Experience</h3><div className="price">₹199</div><p>Two-hour practical workshop. Explore self-observation and complete a worksheet to examine one belief. Full ₹199 credit towards a subsequent core course.</p><button onClick={() => openLead("₹199 experiential workshop")}>Explore workshop</button></article></div><p className="muted">Upcoming dates to be confirmed. No payment is taken on this preview.</p></section>
  );
}
