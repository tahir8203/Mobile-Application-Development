/* Printable lecture handout: handout.html?l=N renders every slide of lecture N as a document.
   Animations are shown in their final (fully revealed) state; presenter notes are left out.
   tools/build-pdfs.js prints this page to pdf/MAD-Lecture-NN.pdf with headless Edge/Chrome. */
(function(){
'use strict';
const P=window.MADPresent;const root=document.getElementById('handout');
if(!P){root.textContent='The slide engine did not load.';return}
const {md,esc,codeBlock,mountViz,loadDeck,compose,explainNode}=P;
const pad=n=>String(n).padStart(2,'0');
const n=Math.min(16,Math.max(1,parseInt(new URLSearchParams(location.search).get('l'),10)||1));
const BLOOM=[['head','🧠','Head','Cognitive · know & understand'],['heart','❤️','Heart','Affective · value & care'],['hand','🛠️','Hand','Psychomotor · build & do']];
const RUN={kotlin:'Try it in Kotlin Playground (play.kotlinlang.org) or a Kotlin file in Android Studio.',android:'Run it in Android Studio on an emulator or a phone.',sql:'Try it in Android Studio → App Inspection → Database Inspector, or any SQLite tool.',php:'Run it with XAMPP: save it in htdocs and open http://localhost/… in a browser.'};
const h=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const code=(c,lang,file)=>{const b=codeBlock(c,lang,file);b.querySelectorAll('button').forEach(x=>x.remove());return b};
const xpl=(src,label)=>{const d=h('div','ho-xpl','<p class="ho-ans-label">'+(label||'📖 Explanation')+'</p>');const x=explainNode(src);x.querySelectorAll('.pz-code button').forEach(b=>b.remove());d.appendChild(x);return d};
const list=(a,cls)=>'<ul class="'+(cls||'ho-list')+'">'+a.map(x=>'<li>'+md(x)+'</li>').join('')+'</ul>';

function viz(host,o){
 const ctl=mountViz(host,o);if(!ctl)return;
 try{ctl.pause();ctl.go(ctl.w.n()-1)}catch(e){}
 ctl.box.querySelectorAll('.vz-bar,button,select,input,textarea').forEach(x=>{if(x.closest('.vz-bar')||x.matches('.vz-bar'))x.remove()});
 const bar=ctl.box.querySelector('.vz-bar');if(bar)bar.remove();
 const cap=ctl.box.querySelector('.vz-cap');if(cap&&(o.type==='cards'||!cap.textContent.trim()))cap.remove();
}

/* phone demo: final frame + every step caption as a numbered list */
function demo(card,o){const v=h('div','ho-viz ho-phone');card.appendChild(v);viz(v,o);const cap=v.querySelector('.vz-cap');if(cap)cap.remove();
 card.appendChild(h('div','ho-lines','<p class="ho-ans-label">📱 On the phone, step by step</p><ol>'+(o.steps||[]).map(x=>'<li>'+md(x.cap||'')+'</li>').join('')+'</ol>'))}
function slide(s,i,num,answers){
 const k=s.kind||'concept';const card=h('section','ho-slide ho-k-'+k);
 const kick=t=>'<p class="ho-kick">'+esc(t)+' · Slide '+num+'</p>';
 if(k==='title'||k==='objectives')return null;
 if(k==='bloom'){card.innerHTML=kick('Learning outcomes')+'<h2>'+md(s.title)+'</h2><div class="pz-bloom">'+BLOOM.map(([b,ic,t,sub])=>'<section class="bl-'+b+'"><h3><span aria-hidden="true">'+ic+'</span> '+t+'<small>'+sub+'</small></h3><ul>'+(s.bloom[b]||[]).map(x=>'<li>'+md(x)+'</li>').join('')+'</ul></section>').join('')+'</div>';return card}
 if(k==='update'){card.innerHTML=kick('In 2026')+'<h2>'+md(s.title)+'</h2>'+list(s.points);return card}
 if(k==='summary'){card.innerHTML=kick('Summary')+'<h2>'+md(s.title)+'</h2>'+list(s.points||[]);return card}
 if(k==='quiz'){const q=answers.length+1;answers.push([q,num,s]);
  card.innerHTML=kick(s.tag||'Quick check')+'<h2>Q'+q+'. '+md(s.q)+'</h2><ol class="ho-opts">'+s.o.map((o,j)=>'<li><b>'+'ABCD'[j]+'</b> '+md(o)+'</li>').join('')+'</ol><p class="ho-muted">Answer key at the end of this handout.</p>';return card}
 if(k==='task'){card.innerHTML=kick(s.tag||'Practical task')+'<h2>'+md(s.title)+'</h2>'+(s.text?'<p>'+md(s.text)+'</p>':'')+'<ol class="ho-steps">'+(s.steps||[]).map(x=>'<li>'+md(x)+'</li>').join('')+'</ol>'+(s.deliver?'<div class="ho-take"><b>Submit:</b> '+md(s.deliver)+'</div>':'');return card}
 if(k==='try'){card.innerHTML=kick('Try it yourself')+'<h2>'+md(s.title)+'</h2>'+(s.text?'<p>'+md(s.text)+'</p>':'');
  (s.items||[]).forEach((it,j)=>{const d=h('div','ho-try','<h3>'+(j+1)+'. '+md(it.title)+'</h3><p>'+md(it.task)+'</p>'+(it.hint?'<p class="ho-muted"><b>Hint:</b> '+md(it.hint)+'</p>':'')+'<p class="ho-ans-label">Answer</p>');d.appendChild(code(it.answer,it.lang||'kotlin','Try'+(j+1)+'.kt'));if(it.output)d.appendChild(h('div','pz-out',esc(it.output)));card.appendChild(d)});return card}
 if(k==='compare'||k==='mistake'){card.innerHTML=kick(s.tag||(k==='mistake'?'Common mistake':'Old vs modern'))+'<h2>'+md(s.title)+'</h2>'+(s.text?'<p>'+md(s.text)+'</p>':'');
  const g=h('div','ho-compare');[s.left,s.right].forEach((side,j)=>{const cls=k==='mistake'?(j?'good':'bad'):(side.era==='Modern'||j===1&&!side.era?'modern':'legacy');const d=h('div',null,'<span class="pz-tag '+cls+'">'+esc(side.label||(k==='mistake'?(j?'✓ Correct':'✗ Wrong'):(j?'Modern':'Legacy')))+'</span>');d.appendChild(code(side.code,side.lang||s.lang,side.file));if(side.note)d.appendChild(h('p',null,md(side.note)));g.appendChild(d)});
  card.appendChild(g);if(s.demo)demo(card,s.demo);if(s.takeaway)card.appendChild(h('div','ho-take',md(s.takeaway)));return card}
 // concept & code
 card.innerHTML=kick(s.tag||(k==='code'?'Code example':'Concept'))+'<h2>'+md(s.title)+'</h2>'+(s.text?'<p>'+md(s.text)+'</p>':'')+(s.points?'<ol class="ho-steps">'+s.points.map(x=>'<li>'+md(x)+'</li>').join('')+'</ol>':'')+(s.analogy?'<div class="ho-analogy"><b>Real life:</b> '+md(s.analogy)+'</div>':'');
 if(s.code){card.appendChild(code(s.code,s.lang,s.file));if(s.output){card.appendChild(h('p','ho-ans-label','Output'));card.appendChild(h('div','pz-out',esc(s.output)))}
  if(s.lines&&s.lines.length)card.appendChild(h('div','ho-lines','<p class="ho-ans-label">Line by line</p><ul>'+s.lines.map(l=>'<li><b>Line '+esc(String(l[0]))+'</b> '+md(String(l[1]||''))+'</li>').join('')+'</ul>'));
  if(s.change)card.appendChild(h('p',null,'<b>Change it:</b> '+md(s.change)));
  const run=s.run||(s.lang==='xml'||/android|Activity|setContent|R\.id/.test(s.code)?'android':s.lang==='sql'?'sql':s.lang==='php'?'php':(!s.lang||s.lang==='kotlin')?'kotlin':'');
  if(RUN[run])card.appendChild(h('p','ho-muted',RUN[run]))}
 if(s.demo)demo(card,s.demo);
 if(s.viz){if(s.viz.type==='phone')demo(card,s.viz);else{const v=h('div','ho-viz');card.appendChild(v);viz(v,s.viz)}}
 if(s.takeaway)card.appendChild(h('div','ho-take',md(s.takeaway)));
 return card;
}

loadDeck(n).then(d=>{
 const slides=compose(n,d);const L=(window.MAD_PORTAL&&MAD_PORTAL.lectures||[])[n-1]||{};
 document.title='Lecture '+pad(n)+' · '+P.plain(d.title)+' · Mobile Application Development';
 root.innerHTML='';
 const cover=h('header','ho-cover','<p class="ho-course">Mobile Application Development · Kotlin + XML</p><p class="ho-num">Lecture '+pad(n)+'</p><h1>'+md(d.title)+'</h1>'+(d.subtitle?'<p class="ho-sub">'+md(d.subtitle)+'</p>':'')+'<p class="ho-by">Instructor: Muhammad Tahir Mehmood · '+slides.length+' slides · handout</p><p class="ho-note">Animations are printed in their final step. Open the interactive version to play them: mobile-application-development-five.vercel.app/#lecture-'+n+'</p>');
 root.appendChild(cover);
 const obj=h('section','ho-slide ho-objectives','<p class="ho-kick">Objectives</p><h2>By the end of this lecture you can…</h2>'+list(d.objectives||[]));root.appendChild(obj);
 const answers=[];slides.forEach((s,i)=>{const c=slide(s,i,i+1,answers);if(c){if(s.explain&&s.kind!=='quiz')c.appendChild(xpl(s.explain));root.appendChild(c)}});
 if(answers.length){const a=h('section','ho-slide ho-answers','<p class="ho-kick">Answer key</p><h2>Quick-check answers</h2><ol>'+answers.map(([q,num,s])=>'<li value="'+q+'"><b>'+'ABCD'[s.a]+'</b> — '+md(s.o[s.a])+(s.e?'<br><span class="ho-muted">'+md(s.e)+'</span>':'')+'</li>').join('')+'</ol>');answers.forEach(([q,num,s])=>{if(s.explain)a.appendChild(xpl(s.explain,'📖 Q'+q+' explained'))});root.appendChild(a)}
 const terms=Object.keys(d.terms||{}).sort((a,b)=>a.localeCompare(b,'en',{sensitivity:'base'}));
 if(terms.length){root.appendChild(h('section','ho-slide ho-glossary','<p class="ho-kick">Glossary</p><h2>Key terms ('+terms.length+')</h2><dl>'+terms.map(t=>'<dt>'+esc(t)+'</dt><dd>'+md(d.terms[t])+'</dd>').join('')+'</dl>'))}
 root.appendChild(h('footer','ho-foot','Mobile Application Development · Lecture '+pad(n)+' · Interactive version: mobile-application-development-five.vercel.app/#lecture-'+n));
 // tooltips become plain dotted words in print
 root.querySelectorAll('[data-tip],[tabindex]').forEach(x=>{if(!x.closest('pre'))x.removeAttribute('tabindex')});
 setTimeout(()=>{document.body.dataset.ready='1'},1500);
}).catch(e=>{root.textContent=e.message});
})();
