import { RouteButtons } from './LearningSections';
import { RouteDetail } from './LearningSections';
import { PreviewRegistration } from './LearningSections';
import { Stages } from './LearningSections';
export default function V6Section2() {  return (<div className="il6-journey-wrap"><section className="il6-journey" id="journey">
<div className="eyebrow">The Inner Lab · Integrated learning map</div><div className="il6-head"><div><h2>One mind. Many crossroads.</h2><p className="lede">Twenty practical pillars for the way you think, learn and make choices. Begin with a question that matters to you.</p></div><div className="il6-numbers"><span><b>6</b>pathways</span><span><b>20</b>pillars</span><span><b>8</b>stages</span></div></div>
<div className="il6-route-layout"><div><h3>What brings you here today?</h3><RouteButtons /></div><RouteDetail /></div>
<div className="lead-band"><div><div className="eyebrow">Complimentary access · The Inner Lab</div><h3>Take the next step in your thinking journey.</h3><p>Register once to access selected lessons, guided exercises and your complete reflection profile. No payment required for the preview.</p></div><PreviewRegistration /></div><div className="il6-stage-title"><h3>Your journey from awareness to wisdom</h3><p className="muted">Explore any stage. The journey is iterative, not a test or a rigid sequence.</p></div><Stages />
</section></div>); }
