import { createContext, useContext, useState } from 'react';
const DialogContext = createContext(null);
export function DialogProvider({ children }) {
  const [dialog, setDialog] = useState(null);
  const openLead = course => setDialog({ type: 'lead', course });
  const openQuiz = () => setDialog({ type: 'quiz' });
  const openResource = (title, items) => setDialog({ type: 'resource', title, items });
  return <DialogContext.Provider value={{ dialog, setDialog, openLead, openQuiz, openResource, close: () => setDialog(null) }}>{children}</DialogContext.Provider>;
}
export function useDialog() { return useContext(DialogContext); }
