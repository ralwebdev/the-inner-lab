import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { configuredMedia, mediaConfig } from './mediaConfig';
const MediaContext = createContext(null);
export function MediaProvider({ children }) {
  const [media, setMedia] = useState(() => configuredMedia(mediaConfig));
  const urls = useRef(new Map());
  useEffect(() => { const activeUrls = urls.current; return () => { activeUrls.forEach(url => URL.revokeObjectURL(url)); activeUrls.clear(); }; }, []);
  function update(slot, config) {
    const previousUrl = urls.current.get(slot);
    if (previousUrl) { URL.revokeObjectURL(previousUrl); urls.current.delete(slot); }
    if (config.file) {
      const url = URL.createObjectURL(config.file); urls.current.set(slot, url);
      setMedia(previous => ({ ...previous, [slot]: { type: 'image', url } }));
    } else setMedia(previous => ({ ...previous, [slot]: { type: 'youtube', url: config.youtube } }));
  }
  return <MediaContext.Provider value={{ media, update }}>{children}</MediaContext.Provider>;
}
export function useMedia() { return useContext(MediaContext); }
