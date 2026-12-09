import { useState } from 'react';
import { useDialog } from './DialogContext';
export default function Header() {
  const [open, setOpen] = useState(false); const { openLead } = useDialog();
  return <header><nav><a className="brand" href="#">the inner lab<span style={{color:'var(--accent)'}}>.</span></a><div className={'links'+(open?' open':'')} id="navlinks">{[['journey','Discover'],['atlas','Atlas'],['lessons','Learning Lab'],['practice','Practice Lab'],['decision','Decision Lab'],['courses','Programmes'],['membership','Membership'],['progress','My Learning'],['about','About']].map(([id,label]) => <a key={id} href={'#'+id} onClick={() => setOpen(false)}>{label}</a>)}</div><button className="navcta" onClick={() => openLead('Free introductory masterclass')}>Free masterclass</button><button aria-expanded={open} aria-controls="navlinks" aria-label="Toggle navigation" className="menu secondary" onClick={() => setOpen(!open)}>Menu</button></nav></header>;
}
