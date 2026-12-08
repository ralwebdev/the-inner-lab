import { useState } from 'react';
import { useDialog } from '../components/DialogContext';
import { audienceData } from './audienceData';

const labels = ['Everyone', 'Students', 'Working professionals', 'Everyday learners'];
const descriptions = ['Everyday challenges and practical starting points.', 'Study, confidence, friendships and career choices.', 'Work, leadership, communication and better decisions.', 'For homemakers, teachers, parents, retired adults and curious beginners.'];
export default function Audience() {
  const [selected, setSelected] = useState(0);
  const { openResource } = useDialog();
  return <><div className="audience">{labels.map((label, i) => <button key={label} className="secondary" aria-pressed={selected === i} onClick={() => setSelected(i)}>{label}</button>)}</div><p className="notice" id="audienceText">{descriptions[selected]}</p><div className="grid pain" id="painGrid" aria-live="polite">{audienceData[selected].map(([title, problem, exercise], i) => <article className="tile" key={title}><span className="num">{String(i+1).padStart(2,'0')} / {title}</span><h3>“{problem}”</h3><p>{exercise}</p><button className="secondary" onClick={() => openResource(title, [exercise, 'What did you notice?', 'What would you try differently next time?'])}>Try a practical exercise →</button></article>)}</div></>;
}
