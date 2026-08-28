"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";

export function Navigation({locale,t}:{locale:Locale;t:any}){
 const [open,setOpen]=useState(false); const [scrolled,setScrolled]=useState(false);
 useEffect(()=>{ const onScroll=()=>setScrolled(window.scrollY>42); onScroll(); window.addEventListener("scroll",onScroll,{passive:true}); return()=>window.removeEventListener("scroll",onScroll);},[]);
 const links=[[t.residences,"#collection"],[t.philosophy,"#experience"],[t.place,"#place"],[t.interiors,"#interiors"],[t.journal,"#journal"]];
 const languageHref=locale==="en"?"/ar":"/en";
 const switchLanguage=(event:React.MouseEvent<HTMLAnchorElement>)=>{event.preventDefault();window.location.href=languageHref+(window.location.hash||"");};
 return <header className={`nav-shell ${scrolled?"nav-scrolled":""}`}>
   <a href="#top" className="wordmark" aria-label="Palaus home">PALAUS</a>
   <nav className="primary-nav hidden items-center gap-8 xl:flex" aria-label="Primary navigation">{links.map(([label,href])=><a key={href} href={href} className="nav-link">{label}</a>)}</nav>
   <div className="nav-actions hidden sm:flex">
     <a href={languageHref} onClick={switchLanguage} className="language-switch" aria-label="Change language">{t.language}</a>
     <a href="#contact" className="nav-enquire">{t.enquiry}</a>
   </div>
   <button type="button" className="mobile-trigger xl:hidden" aria-label={open?t.close:t.open} onClick={()=>setOpen(v=>!v)}>{open?<X size={18}/>:<Menu size={18}/>}</button>
   <div className={`mobile-menu ${open?"mobile-menu-open":""}`}>{links.map(([label,href])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a href={languageHref} onClick={switchLanguage}>{t.language}</a><a href="#contact" onClick={()=>setOpen(false)}>{t.enquiry}</a></div>
 </header>
}
