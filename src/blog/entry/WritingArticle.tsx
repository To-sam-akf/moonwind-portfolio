'use client';
import '../transformer/TransformerArticle.css';
type Entry={id:string;title:string;url:string;date:string;mood:string;body:string;kind:string};
const base=import.meta.env.BASE_URL;
export default function WritingArticle({entry,loading}:{entry:Entry|undefined;loading:boolean}){
 if(loading)return <div className="article-page"><p role="status">Loading…</p></div>;
 if(!entry)return <div className="article-page"><div className="article-top"><a href={base}>BLOG</a></div><div className="article-heading"><h1>Article not found.</h1><p className="article-lead">This article may have been removed or is not published.</p></div></div>;
 const category=entry.mood==='电影'?'FILM':'LIFE';
 return <div className="article-page"><div className="article-top"><a href={base}>BLOG</a><span> / </span><span>{category}</span></div><div className="article-heading"><p className="article-kicker">{category} <span>✳</span> WRITING</p><h1>{entry.title}</h1><div className="article-meta"><span>月下风</span>{entry.date&&<time>{entry.date}</time>}</div></div><div className="article-layout writing-article-layout"><article className="article-content">{entry.body.split('\n\n').map((paragraph,i)=>{const match=paragraph.trim().match(/^!\[([^\]]*)\]\((media\/[a-zA-Z0-9._-]+)\)$/);return match?<figure key={i}><img src={base+match[2]} alt={match[1]} loading="lazy"/></figure>:<p key={i} style={{whiteSpace:'pre-wrap'}}>{paragraph}</p>})}{entry.url&&<p className="article-original"><a href={entry.url} target="_blank" rel="noreferrer">阅读原文 ↗</a></p>}</article></div></div>
}
