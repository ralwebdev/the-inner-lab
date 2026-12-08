import MediaPreview from './MediaPreview';
import MediaSlot from './MediaSlot';
export default function Section5() {
  return (
<section id="media"><div className="eyebrow">See how we learn</div><h2>Meet your instructor. Experience a lesson.</h2><div className="grid"><article className="tile"><MediaSlot slot="photoSlot">Instructor photograph · coming soon</MediaSlot><h3>Meet your instructor</h3></article><article className="tile"><MediaSlot slot="videoSlot">Introductory video · coming soon</MediaSlot><h3>What is metacognition?</h3></article><article className="tile"><MediaSlot slot="classSlot">Classroom image or video · coming soon</MediaSlot><h3>Inside a learning session</h3></article></div><MediaPreview /></section>
  );
}
