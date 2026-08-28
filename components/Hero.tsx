"use client";
import { ArrowDownLeft, ArrowDownRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect,useState } from "react";
import type { Locale } from "@/lib/i18n";
const images=["/images/hero/hero-01.png","/images/hero/hero-02.png","/images/hero/hero-03.png"];
export function Hero({locale,t}:{locale:Locale;t:any}){
 const [active,setActive]=useState(0); useEffect(()=>{const timer=window.setInterval(()=>setActive(c=>(c+1)%t.slides.length),6500);return()=>window.clearInterval(timer)},[t.slides.length]);
 const move=(d:number)=>setActive(c=>(c+d+t.slides.length)%t.slides.length); const current=t.slides[active]; const Down=locale==="ar"?ArrowDownLeft:ArrowDownRight;
 return <section id="top" className="hero-shell">{images.map((image,i)=><div key={image} className={`hero-image ${i===active?"hero-image-active":""}`} style={{backgroundImage:`url(${image})`}} aria-hidden={i!==active}/>)}<div className="hero-wash"/><div className="hero-grid"/>
   <div className="hero-content page-x"><div className="hero-copy"><p className="eyebrow text-white/75">{current.eyebrow}</p><h1 key={current.name+active} className="hero-title hero-title-animate">{current.name}</h1><p key={current.description} className="hero-description hero-title-animate">{current.description}</p></div>
   <div className="hero-bottom"><a className="hero-discover" href="#collection"><span>{t.discover}</span><Down size={18} strokeWidth={1.5}/></a><div className="hero-pagination"><button onClick={()=>move(locale==="ar"?1:-1)} aria-label={t.previous}><ChevronLeft size={17}/></button><span className="font-mono text-[11px] tracking-[0.18em]">{String(active+1).padStart(2,"0")} / {String(t.slides.length).padStart(2,"0")}</span><button onClick={()=>move(locale==="ar"?-1:1)} aria-label={t.next}><ChevronRight size={17}/></button></div></div></div>
   <div className="hero-facts" key={`facts-${active}`}>{current.facts.map(([value,label]:[string,string])=><div key={label}><span>{value}</span><small>{label}</small></div>)}</div>
 </section>
}
