export const normalize=s=>s.normalize('NFKC').replace(/[\s。、！？!?.,「」]/g,'').toLowerCase();
export function shuffle(a){const copy=[...a];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}return copy}
export function judge(input,item){const n=normalize(input);if(!n)return'empty';return [item.jp,...(item.alternatives||[])].some(s=>normalize(s)===n)?'accepted':'review'}
export function optionsFor(item,pool,key='zh'){const other=shuffle([...new Map(pool.filter(x=>x.id!==item.id&&x[key]!==item[key]).map(x=>[x[key],x])).values()]).slice(0,3);return shuffle([item,...other])}
export function priority(items,records){return [...items].sort((a,b)=>{const score=p=>{const r=records[p.id];if(!r)return 2;return(r.due<=Date.now()?-20:0)+r.familiarity*3-(r.attempts-r.correct)*2-r.hints*.2};return score(a)-score(b)})}
