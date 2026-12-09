import { useState } from 'react';
import { modules } from './curriculumData';
import { useLearning } from './v6/LearningContext';
import { AccessBadge } from './v6/LearningSections';
export default function Curriculum() {
  const [count, setCount] = useState(12);
  const { can, open } = useLearning();
  const plans = { 8: ['Essential','₹2,499','4 weeks · 9 live hours','Notice thoughts, question assumptions and recognise emotions.'], 12: ['Professional','₹2,999','4 weeks · 12 live hours','Add focus, habits, philosophy and a personal action plan.'], 20: ['Mastery','₹5,999','8 weeks · 24 live hours','Explore flexible thinking, identity, social influence and applied wisdom.'] };
  const [name, price, duration, description] = plans[count];
  return <><div className="actions">{[[8,'Essential'],[12,'Professional'],[20,'Mastery']].map(([n,label]) => <button key={n} aria-pressed={count === n} className="secondary" onClick={() => setCount(n)}>{label} · {n}</button>)}</div><div className="notice" id="planSummary" aria-live="polite"><strong>{name} · {price}</strong><br/>{duration} · {count} modules<br/>{description}</div><div id="modules">{modules.slice(0,count).map((m,i) => <details key={m.title}><summary><span className="num">{i+1} · {i<8?'Foundational':i<12?'Extended':'Advanced'} · {m.duration} min</span><br/>{m.plain}<div className="access-strip"><AccessBadge kind="module" id={i}/></div></summary><div className="lesson"><p className="muted">{m.title}</p>{can('module',i)?<><p><strong>Try in class:</strong> {m.exercise}</p><p><strong>Remember:</strong> {m.takeaway}</p><p><strong>Why it matters:</strong> {m.benefit}</p></>:<><p>{m.benefit}</p><button onClick={()=>open('module',i)}>Unlock preview →</button></>}</div></details>)}</div></>;
}
