import { createContext, useContext, useEffect, useState } from 'react';
import { useDialog } from '../../components/DialogContext';

const LearningContext = createContext(null);
const free = { lesson:[0,5], practice:[0,1], pillar:[1,2,5,10], cross:[0,1,2], day:[0,1], visual:[0,1,2], module:[0,1], scenario:[0,1,8,16,23] };
const preview = { lesson:[1,2,4,8], practice:[2,4,6], pillar:[3,4,7,8,9,11,12,19], cross:[3,4,5], day:[2,3], visual:[3,4,5,6], module:[2,3,4,5,6,7], scenario:[2,3,9,10,17,18,24,25], decision:[0] };
const empty = { lessons:[], exercises:[], days:[] };
function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* The page remains usable for this session. */ } }
export function LearningProvider({ children }) {
  const { setDialog } = useDialog();
  const [progress,setProgress] = useState(() => { const value = read('innerlab-v5-progress',empty); return Object.fromEntries(Object.entries(empty).map(([key]) => [key,Array.isArray(value?.[key]) ? [...new Set(value[key].filter(Number.isInteger))] : []])); });
  const [pillars,setPillars] = useState(() => { const value=read('innerlab-v6-atlas',[]); return Array.isArray(value) ? value.filter(Number.isInteger) : []; });
  const [registered,setRegistered] = useState(() => { try { return localStorage.getItem('innerlab-v6a-preview') === '1'; } catch { return false; } });
  const [route,setRoute] = useState(0); const [stage,setStage] = useState('all');
  useEffect(() => { save('innerlab-v5-progress',progress); },[progress]);
  useEffect(() => { save('innerlab-v6-atlas',pillars); },[pillars]);
  function tier(kind,id) { return free[kind]?.includes(id) ? 'free' : preview[kind]?.includes(id) ? 'registered' : 'member'; }
  function can(kind,id) { const t=tier(kind,id); return t==='free' || (t==='registered' && registered); }
  function mark(key,id,checked=true) { setProgress(old => ({...old,[key]:checked ? [...new Set([...old[key],id])] : old[key].filter(x=>x!==id)})); }
  function unlock() { setRegistered(true); try { localStorage.setItem('innerlab-v6a-preview','1'); } catch { /* Available for the current session. */ } }
  function open(kind,id=0) { setDialog({type:can(kind,id) ? 'learning' : 'learningGate',kind,id}); }
  function action(name,id=0) {
    if (name==='completeLesson') { mark('lessons',id); return; }
    if (name==='il6OpenRoute') { setRoute(id); document.getElementById('journey')?.scrollIntoView({behavior:'smooth'}); return; }
    if (name==='resetProgress') { setDialog({type:'learningReset',kind:'learning'}); return; }
    if (name==='il6Reset') { setDialog({type:'learningReset',kind:'atlas'}); return; }
    if (name==='openReflection') { setDialog({type:'learning',kind:'reflection',id:0}); return; }
    const kinds={openLesson:'lesson',openPractice:'practice',openDecision:'decision'};
    if (kinds[name]) open(kinds[name],id);
  }
  return <LearningContext.Provider value={{progress,pillars,setPillars,registered,unlock,route,setRoute,stage,setStage,tier,can,mark,open,action,setProgress}}>{children}</LearningContext.Provider>;
}
export const useLearning = () => useContext(LearningContext);
