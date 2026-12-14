import {plain,dayKey} from './news.js';
const feeds={"ai":"https://www.theguardian.com/technology/artificialintelligenceai/rss","tech":"https://www.theguardian.com/technology/rss","economy":"https://www.theguardian.com/business/economics/rss","sports":"https://www.theguardian.com/sport/rss","travel":"https://www.theguardian.com/travel/rss","world":"https://www.theguardian.com/world/rss"};
export function parseTopic(xml,topic,now){
 if(!Object.hasOwn(feeds,topic)||xml.length>1500000)throw Error('feed');
 const rows=[];
 for(const part of xml.split(/<item\b[^>]*>/i).slice(1)){
  const field=name=>part.split('<'+name+'>')[1]?.split('</'+name+'>')[0]||'';
  const title=plain(field('title')),date=Date.parse(plain(field('pubDate')));
  let url;try{url=new URL(plain(field('link')))}catch{continue}
  if(url.origin!=='https://www.theguardian.com'||url.username||url.password||url.pathname.includes('/live/')||(topic==="travel"&&!url.pathname.startsWith("/travel/"))||!title||title.length>200||!Number.isFinite(date)||date>now||now-date>30*864e5)continue;
  const raw=plain(field('description')).split(/<\/p>/i)[0];
  const summary=plain(raw).replace(/Continue reading.*$/i,'').trim();
  const words=summary.split(/\s+/);
  if(words.length<10||summary.length<40||/^(Sign up|Follow |Subscribe|Get our)/i.test(summary))continue;
  const excerpt=words.length<=24?summary:words.slice(0,24).join(' ')+'…';
  rows.push({id:url.href,url:url.href,title,excerpt,publisher:'The Guardian',publishedAt:new Date(date).toISOString(),feed:feeds[topic],textKind:'publisher-excerpt'});
 }
 return [...new Map(rows.map(a=>[a.id,a])).values()].sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt)).slice(0,5);
}
export async function onRequestGet({request}){
 const topic=new URL(request.url).searchParams.get('topic');
 const headers={'Access-Control-Allow-Origin':'*','X-Content-Type-Options':'nosniff'};
 if(!Object.hasOwn(feeds,topic))return Response.json({error:'topic'},{status:400,headers});
 try{
  const now=Date.now();
  const urls=[feeds[topic]];
  if(topic==='economy')urls.unshift('https://www.theguardian.com/business/rss');
  let articles=[];
  for(const url of urls){
   try{
    const response=await fetch(url,{signal:AbortSignal.timeout(4200),headers:{Accept:'application/rss+xml, application/xml'},cf:{cacheEverything:true,cacheTtl:1800}});
    if(!response.ok)continue;
    articles=parseTopic(await response.text(),topic,now);
    if(articles.length)break;
   }catch{}
  }
  if(!articles.length)throw Error('empty');
  return Response.json({topic,selectionDay:dayKey(now),checkedAt:new Date(now).toISOString(),articles},{headers:{...headers,'Cache-Control':'public, max-age=600'}});
 }catch{return Response.json({error:'unavailable'},{status:503,headers})}
}
