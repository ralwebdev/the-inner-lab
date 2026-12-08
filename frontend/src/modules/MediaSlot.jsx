import { useMedia } from './MediaContext';
export default function MediaSlot({ slot, children }) {
  const { media } = useMedia(); const item = media[slot];
  return <div className="media-slot" id={slot}>{!item ? children : item.type === 'image' ? <img src={item.url} alt={slot === 'photoSlot' ? 'Instructor photograph' : 'Learning media'} /> : <iframe src={item.url} title="Learning video" loading="lazy" allowFullScreen />}</div>;
}
