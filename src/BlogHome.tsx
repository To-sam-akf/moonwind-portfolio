'use client';
import {lazy,Suspense,useState} from 'react';
import './BlogHome.css';
const base=import.meta.env.BASE_URL;
const WonderGlasses=lazy(()=>import('./WonderGlasses'));
type Article={id:string,title:string,url:string,date:string,mood:string,body:string,kind:string};
type Props={items:Article[]; reduced:boolean};
type Filter='ALL'|'AI'|'FILM'|'LIFE';
export default function BlogHome({items,reduced}:Props){
 const [filter,setFilter]=useState<Filter>('ALL');
 const writings=items.filter(item=>item.kind==='life');
 const visible=writings.filter(item=>filter==='ALL'||(filter==='FILM'?item.mood==='电影':filter==='LIFE'?item.mood!=='电影':false));
 return <div className="blog-home"><section className="blog-hero" aria-label="Introduction"><div className="blog-hero-copy"><span className="blog-kicker">A PERSONAL JOURNAL <span>✳</span></span><h1>PEACE,<br/><em>PIXELS</em><br/>&amp; ME<span>.</span></h1><p>Notes on AI and life.</p></div><div className="blog-hero-art"><Suspense fallback={<div className="blog-art-loading" aria-hidden="true"/>}><WonderGlasses reduced={reduced} transitioning={null} highlighted={null} onHighlight={()=>{}} onNavigate={()=>{}} decorative/></Suspense></div><div className="hero-marginal" aria-hidden="true">CURIOUS BY NATURE <span>✳</span> ALWAYS LEARNING</div></section>
 <section className="blog-writing" aria-labelledby="writing-title"><div className="writing-head"><h2 id="writing-title">WRITING<span>✳</span></h2><div className="blog-filters" aria-label="Filter articles">{(['ALL','AI','FILM','LIFE'] as Filter[]).map(x=><button key={x} type="button" className={filter===x?'active':''} aria-pressed={filter===x} onClick={()=>setFilter(x)}>{x}</button>)}</div></div><div className="blog-list">{(filter==='ALL'||filter==='AI')&&<a className="blog-row" href={`${base}blog/transformer/`}><span className="row-icon-square ai" aria-hidden="true">✳</span><span className="row-body"><strong>如何最简单、通俗地理解 Transformer？</strong><small>AI / RESEARCH</small></span><span className="row-end" aria-hidden="true">↗</span></a>}{visible.map(item=><a className="blog-row" key={item.id} href={`${base}blog/entry/${encodeURIComponent(item.id)}/`}><span className={`row-icon-square ${item.mood==='电影'?'film':'life-icon'}`} aria-hidden="true">{item.mood==='电影'?'▤':'✦'}</span><span className="row-body"><strong>{item.title}</strong><small>{item.mood==='电影'?'FILM':'LIFE'}{item.date?` · ${item.date}`:''}</small></span><span className="row-end" aria-hidden="true">↗</span></a>)}{filter!=='ALL'&&visible.length===0&&filter!=='AI'&&<p className="blog-empty">Nothing here yet.</p>}</div></section></div>
}
