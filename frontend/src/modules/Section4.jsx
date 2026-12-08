import { useDialog } from '../components/DialogContext';
export default function Section4() {
  const { openQuiz } = useDialog();
  return (
<div className="dark"><section className="split"><div><div className="eyebrow">A moment for yourself</div><h2>Take two minutes to understand your thinking habits.</h2></div><div><p>Start with a short, private reflection. No diagnosis, no personality labels, no right answers.</p><button className="btn" onClick={openQuiz}>Explore your thinking habits</button></div></section></div>
  );
}
