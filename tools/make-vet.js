/* node tools/make-vet.js → ../vet.html
   A one-page checklist for Dr. Dan to vet the game before it goes on the Study Hub: every mode, lesson, table
   and card type, each with a link straight to it (muted) and a tick box plus a notes box (kept in this browser only).
   Built from the CORE block, so new tables or laws show up when this is run again. */
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8'),core=src.split('/*CORE-START*/')[1].split('/*CORE-END*/')[0];
const K=new Function(core+'return {LAW,LEARN,TABLES,TEST,tablesFor}')();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const plain=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim(),cut=(s,n)=>s.length>n?s.slice(0,n-1).replace(/\s\S*$/,'')+'…':s;
let n=0;const row=(href,title,note)=>`<li><label><input type="checkbox" data-k="${++n}"><span><a href="${esc(href)}" target="_blank" rel="noopener">${esc(title)}</a>${note?`<small>${esc(note)}</small>`:''}</span></label></li>`;
const sec=(h,rows)=>`<section><h2>${h}</h2><ol>${rows.join('')}</ol></section>`;
const out=[];
out.push(sec('Modes and big screens',[
 row('./?mute=1&course=3A','🏠 Home page (CHEM 3A)','Course picker, mode tiles, Chemistry Journey badges, 🧭 Tour, Settings (volume, Simple graphics).'),
 row('./?mute=1&course=3A&mode=test','🏆 Tilt Test (CHEM 3A)','10 mixed questions, no hints. End report lists what to practice.'),
 row('./?mute=1&course=1A&mode=test','🏆 Tilt Test (CHEM 1A)','Includes Dalton’s law (gas mixer).'),
 row('./?mute=1&course=3A&mode=tables&level=1','🖥️ Desktop / projector layout','Open on a wide screen (1100 px or more): score display and question card sit beside the table.'),
 row('./?mute=1&course=3A&mode=tables&level=1&lite=1','🐢 Simple graphics (slow phones)','No sparks, trails or painted table; play should still feel the same.')]));
for(const c of ['3A','1A']){
 out.push(sec(`CHEM ${c} · 🎓 Gas School`,K.tablesFor(K.LEARN,c).map((l,i)=>row(`./?mute=1&course=${c}&mode=learn&level=${i+1}`,`${i+1}. ${plain(l.t)}`,cut(plain(l.intro),150)))));
 out.push(sec(`CHEM ${c} · 🎱 Pinball Tables`,K.tablesFor(K.TABLES,c).map((l,i)=>row(`./?mute=1&course=${c}&mode=tables&level=${i+1}`,`${i+1}. ${plain(l.t)}`,
  `Laws: ${l.laws.map(k=>K.LAW[k].name).join(', ')} · ${l.calc>=1?'all numbers':l.calc>0?Math.round(l.calc*100)+'% numbers':'predict only'} · goal ${l.goal}`))));
}
const cards=[];
for(const k of Object.keys(K.LAW)){const L=K.LAW[k],c=L.c||'3A';
 if(L.pred)cards.push(row(`./?mute=1&course=${c}&try=${k}&kind=pred`,`${L.name}: predict ▲ ▼ ＝ (CHEM ${c})`,''));
 if(L.calc)cards.push(row(`./?mute=1&course=${c}&try=${k}&kind=calc`,`${L.name}: number with sig figs (CHEM ${c})`,''));
 if(['gay','charles','boyle','avog','pn'].includes(k))cards.push(row(`./?mute=1&course=${c}&try=${k}&ask=d`,`${L.name}: gas density, flipped (CHEM ${c})`,'New in v1.8; Pinball Tables and Tilt Test only.'));}
out.push(sec('Card types (opens on that question; every Gas Lab question on that table is the same kind, so keep playing to see more)',cards));
const html=`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>Gas Law Pinball · vetting checklist</title><style>
body{font:16px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:#1f2a33;background:#f6f8fb;margin:0;padding:16px}main{max-width:820px;margin:auto}
h1{font-size:22px;margin:0 0 4px}p.lead{margin:0 0 12px;color:#4c5a65}section{background:#fff;border:1px solid #dde4ec;border-radius:14px;padding:10px 14px;margin:12px 0}h2{font-size:17px;margin:4px 0 8px}
ol{list-style:none;margin:0;padding:0}li{border-top:1px solid #eef2f6}li:first-child{border-top:0}label{display:flex;gap:10px;align-items:flex-start;padding:8px 0;cursor:pointer}
input{width:22px;height:22px;flex:none;margin-top:2px}a{font-weight:700;color:#3b4bc4}small{display:block;color:#5b6873;font-size:13.5px}li.done a{color:#5a8f63}
textarea{width:100%;box-sizing:border-box;min-height:140px;font:inherit;border:2px solid #cfd8e2;border-radius:10px;padding:8px}
.bar{position:sticky;top:0;background:#f6f8fb;padding:8px 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap}.bar b{font-size:18px}button{min-height:40px;border-radius:10px;border:2px solid #cfd8e2;background:#fff;font-weight:700;padding:6px 12px;cursor:pointer}
</style></head><body><main><h1>🎱 Gas Law Pinball · vetting checklist</h1>
<p class="lead">Every mode, lesson, table and card type, with a link straight to it. Tick each one when it looks right. Ticks and notes stay in this browser only. Links open muted in a new tab.</p>
<div class="bar"><b id="cnt"></b><button type="button" id="clr">Clear ticks</button><a href="./">← Back to the game</a></div>
${out.join('\n')}
<section><h2>📝 Notes</h2><textarea id="notes" placeholder="Anything to fix before it goes on the Study Hub…"></textarea><small>Saved in this browser as you type.</small></section>
<p class="lead">Built from the game’s table and law lists by tools/make-vet.js.</p></main>
<script>const K='itsdrdan-gaspinball-vet';let s={};try{s=JSON.parse(localStorage.getItem(K)||'{}')}catch(e){}
const bx=[...document.querySelectorAll('input[data-k]')],sv=()=>{try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}},up=()=>{bx.forEach(b=>b.closest('li').classList.toggle('done',b.checked));document.getElementById('cnt').textContent=bx.filter(b=>b.checked).length+' of '+bx.length+' checked'};
bx.forEach(b=>{b.checked=!!s[b.dataset.k];b.onchange=()=>{s[b.dataset.k]=b.checked;sv();up()}});
const nt=document.getElementById('notes');nt.value=s.notes||'';nt.oninput=()=>{s.notes=nt.value;sv()};
document.getElementById('clr').onclick=()=>{const keep=s.notes;s={};if(keep)s.notes=keep;sv();bx.forEach(b=>b.checked=false);up()};up();</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'..','vet.html'),html);console.log('wrote vet.html',n,'items');
