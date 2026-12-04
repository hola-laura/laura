const slides=[
 {
  "title": "Three decisions, in depth",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "The context, and the chart that changed the question",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "We shipped the simplest tracker first",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "The tracker shows who has to act next",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "One card, every stage of a remortgage",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "When something goes wrong",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "Recommendations in the app, built in steps",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "The recommendation, inside Monzo",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "Move the application into Monzo, pre-filled",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "A long form has more ways to go wrong",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "What went into Monzo’s design system",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "Four ways to open it. We chose readiness",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "Entry points, in steps",
  "tags": [],
  "notes": "",
  "ask": []
 },
 {
  "title": "Where would you like to go deeper?",
  "tags": [],
  "notes": "",
  "ask": []
 }
];
let current=0;
const sections=[...document.querySelectorAll('.slide')];
const canvas=document.querySelector('.canvas');
const figure=document.querySelector('.slide-figure');
const count=document.getElementById("slide-count");
const bottomCount=document.getElementById("bottom-count");
const captionNumber=document.getElementById("caption-number");
const captionTitle=document.getElementById("slide-title");
const progress=document.getElementById("progress-fill");
const progressBar=document.querySelector(".progress-track");
const notesHeading=document.getElementById("notes-heading");
const notesContent=document.getElementById("notes-content");
const panelCount=document.getElementById("np-count");
const toc=document.getElementById("toc");
const tocList=document.getElementById("toc-list");
const prevButtons=[document.getElementById("previous-slide"),document.getElementById("notes-prev")];
const nextButtons=[document.getElementById("next-slide"),document.getElementById("notes-next")];
const pad=n=>String(n+1).padStart(2,"0");
const mainCount=slides.filter(s=>!s.appx).length;
const label=i=>i<mainCount?pad(i)+" / "+String(mainCount).padStart(2,"0"):"Appendix "+(i-mainCount+1)+" / "+(slides.length-mainCount);
function fit(){canvas.style.transform="scale("+(figure.clientWidth/1600)+")"}
new ResizeObserver(fit).observe(figure);fit();
function countUp(root){
  root.querySelectorAll('.count').forEach(el=>{
    const to=+el.dataset.to,pre=el.dataset.prefix||"",suf=el.dataset.suffix||"";
    const big=to>=1000,base=big?to/1000:to,t0=performance.now(),dur=1400;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function step(t){const p=reduce?1:Math.min(1,(t-t0-500)/dur);const e=p<0?0:1-Math.pow(1-p,3);
      el.textContent=pre+Math.round(base*e).toLocaleString('en-GB')+suf;if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  });
}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
slides.forEach((s,i)=>{
  if(i===mainCount){tocList.append(el("li","toc-sep","Appendix"))}
  const li=el("li");const b=el("button");b.type="button";b.dataset.i=i;
  b.append(el("span","toc-n",i<mainCount?pad(i):"A"+(i-mainCount+1)),el("span","toc-t",s.title));
  li.append(b);tocList.append(li);
});
function render(scroll){
  sections.forEach((s,i)=>{
    if(i===current){s.classList.remove('active');void s.offsetWidth;s.classList.add('active');s.setAttribute('aria-hidden','false')}
    else{s.classList.remove('active');s.setAttribute('aria-hidden','true')}
  });
  sections.forEach((s,i)=>s.querySelectorAll('iframe[data-src]').forEach(f=>{
    if(i===current){if(f.getAttribute('src')!==f.dataset.src)f.setAttribute('src',f.dataset.src)}
    else if(f.hasAttribute('src'))f.removeAttribute('src')}));
  countUp(sections[current]);
  const slide=slides[current];
  count.textContent=label(current);
  bottomCount.textContent=label(current);
  panelCount.textContent=label(current);
  captionNumber.textContent=current<mainCount?pad(current):"A"+(current-mainCount+1);
  captionTitle.textContent=slide.title;
  progress.style.width=(Math.min(1,(current+1)/mainCount)*100)+"%";
  progressBar.setAttribute("aria-valuenow",String(current+1));
  notesHeading.textContent=slide.title;
  notesContent.textContent="";
  if(slide.tags&&slide.tags.length){const tg=el("dl","np-tags");slide.tags.forEach(([k,v])=>{const row=el("div",k==="Status"?"is-status":null);row.append(el("dt",null,k),el("dd",null,v));tg.append(row)});notesContent.append(tg)}
  let list=null;
  String(slide.notes).split("\n").forEach(t=>{t=t.trim();if(!t)return;
    if(t.startsWith("- ")){if(!list){list=el("ul","np-list");notesContent.append(list)}list.append(el("li",null,t.slice(2)));return}
    list=null;
    if(t.startsWith("## "))notesContent.append(el("h3","np-h",t.slice(3)));else notesContent.append(el("p",t.startsWith("TO FILL")?"np-p np-todo":"np-p",t))});
  if(slide.ask&&slide.ask.length){
    const box=el("div","np-ask");box.append(el("h3",null,"You might ask"));
    slide.ask.forEach(([q,a])=>{box.append(el("p","q",q),el("p","ans",a))});
    notesContent.append(box);
  }
  tocList.querySelectorAll("button").forEach(b=>b.classList.toggle("on",+b.dataset.i===current));
  prevButtons.forEach(b=>b.disabled=current===0);
  nextButtons.forEach(b=>b.disabled=current===slides.length-1);
  history.replaceState(null,"","#"+(current+1));
  if(scroll)window.scrollTo({top:0,behavior:"auto"});
}
function go(step){const next=Math.max(0,Math.min(slides.length-1,current+step));if(next!==current){current=next;render(true)}}
prevButtons.forEach(b=>b.addEventListener("click",()=>go(-1)));
nextButtons.forEach(b=>b.addEventListener("click",()=>go(1)));
document.getElementById("open-toc").addEventListener("click",()=>{if(!toc.open)toc.showModal();const on=tocList.querySelector("button.on");if(on)on.scrollIntoView({block:"center"})});
document.getElementById("close-toc").addEventListener("click",()=>toc.close());
toc.addEventListener("click",e=>{if(e.target===toc){toc.close();return}const b=e.target.closest("button[data-i]");if(b){current=+b.dataset.i;toc.close();render(true)}});
const wideBtn=document.getElementById("toggle-wide"),wideLabel=document.getElementById("toggle-wide-label");
wideBtn.addEventListener("click",()=>{const on=document.body.classList.toggle("wide");wideBtn.setAttribute("aria-pressed",String(on));wideLabel.textContent=on?"Notes beside":"Larger slide";fit()});
document.addEventListener("keydown",event=>{
 if(event.target.closest("input,textarea,select,[contenteditable='true']"))return;
 if(toc.open)return;
 if(event.key==="ArrowLeft"){event.preventDefault();go(-1)}
 if(event.key==="ArrowRight"){event.preventDefault();go(1)}
});
addEventListener('message',e=>{const k=e.data&&e.data.deckKey;if(k==='ArrowLeft')go(-1);else if(k==='ArrowRight')go(1)});
document.querySelectorAll('dialog.fb-pop').forEach(d=>{document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.fb-close'))d.close()});['touchstart','touchend'].forEach(t=>d.addEventListener(t,e=>e.stopPropagation(),{passive:true}))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-pop]');if(!b)return;const d=document.getElementById(b.dataset.pop);if(d&&!d.open)d.showModal()});
document.addEventListener('keydown',e=>{if(document.querySelector('dialog.fb-pop[open]')&&e.key!=='Escape')e.stopImmediatePropagation()},true);
let sx=null;figure.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
figure.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(dx<0?1:-1);sx=null});
const h=parseInt(location.hash.slice(1));if(h>=1&&h<=slides.length)current=h-1;
render(false);
