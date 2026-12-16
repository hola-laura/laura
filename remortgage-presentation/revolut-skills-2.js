const slides=[
 {
  "title": "From a recommendation to a mortgage, inside Monzo",
  "tags": [],
  "notes": "Hi, I'm Laura. Thanks for having me.\nI know you've seen my portfolio and the case study, so I won't tell the whole story again. Today I'll go deep on one project: remortgaging at Monzo, in 2025 and 2026. I was the only product designer on the squad.\nThe task: we were sending lots of people to a mortgage broker, but few of them went ahead with a new mortgage. My job was to help people get from a recommendation to a mortgage, without leaving Monzo.\nI'll show you two decisions in depth: the progress tracker, and the recommendation. With the versions that didn't work, the trade-offs with engineering, and what happens when things go wrong.\nThen where I pushed against the usual banking pattern, the results, and what I'd do differently.\nPlease stop me at any point. I have the Figma files open, so we can go into any screen.",
  "ask": []
 },
 {
  "title": "The context, and the chart that changed the question",
  "tags": [],
  "notes": "Quick context. Monzo customers can see their mortgage in the app. To earn revenue from it, we helped them remortgage through a broker. First Better, and then Habito, which Monzo bought.\nIn 2025, our hypothesis was reach: we weren't growing because we couldn't reach enough people. So I designed tools like mortgage rates for everyone, and by early 2026 total referrals were about 75 percent above plan. That was a team outcome.\nAnd then this chart. It's early 2026, and it only shows the Habito funnel, against its own targets. Each bar is the percentage of that stage's target.\nReferrals were at 153 percent. Reaching a recommendation was at 72. And accepted recommendations were at only 44 percent.\nOverall, only 7 percent of referrals made it to an accepted recommendation. And that's when people should be most motivated.\nThis is where the data changed my mind. I had been working on how we send more people. The question became: why don't people with a recommendation go ahead?\nThe tracker started a bit earlier, as part of bringing Habito in. The recommendation comes straight from this question.",
  "ask": []
 },
 {
  "title": "We shipped the simplest tracker first",
  "tags": [],
  "notes": "The first decision: the progress tracker. It launched with the Habito onboarding, for both partners. I want to show you how it evolved, because the trade-offs say more than the final screen.\nAfter the onboarding, customers filled in the fact-find on the broker's site. Only then did the tracker appear in Monzo.\nThe first iteration was, to me, the ideal one. Everything in one place: your steps, your deals and your mortgage expert. You only saw the steps ahead of you, and 'Show all' opened the ones you'd finished.\nBut it depended on data we couldn't get. When we sat down with engineering, not every step the broker gave us could be tracked on our side.\nSo with what I learned from engineering, I made a second proposal. I took out the deals and the chat, and led with the name of the step and an illustration, so you always knew where you were. But that meant a new screen for every state, and a much longer build.\nSo we shipped the third one: the broker's own steps, with one highlight card at the top. Its title and illustration change with each step, and a button takes you back to the broker at the step you're on. We could launch it on time, and we saved the ideal version for later.\nOne more limit: we couldn't name the lender. We could show that a lender had approved your mortgage, but not say 'Barclays'.\nCustomers told us it was useful, but we didn't see a measurable change in how many people reached or accepted a recommendation. Looking back, I can see why.\nIt depended on data from outside Monzo. At launch, statuses reached Monzo two days late, for both Better and Habito. With Habito, after a couple of months, the tracker matched their statuses.\nIt didn't say who had to act next: you, the broker or the lender.\nIt ended in a handoff to Habito, just when people needed to carry on.\nIt didn't help when something went wrong, like a missing document.\nAnd it was hard to find: it only showed up after the fact-find.\nThis is a decision I'd make again: ship small. It showed us early how hard the data part was, and it shaped the next tracker.",
  "ask": []
 },
 {
  "title": "The tracker shows who has to act next",
  "tags": [],
  "notes": "This is the new tracker. It fixes what the first one got wrong: it tells you who has to act next.\nA remortgage has around ten stages, and the next step can be yours, the mortgage expert's or the lender's. To design it I worked with Habito, to understand the steps they track and make them clear for our customers.\nAnd then our engineers worked with Habito's engineers to build the bridges between the two systems.\nI designed one card that changes during the journey. It's orange when it's your turn, and green when someone else is working on it.\nIn one of our crits, a designer from the pensions team said they were exploring a progress tracker too. I worked with them to shape a shared pattern that could work for both products.\nWe also redesigned how people get to the tracker. Before, you went to Homeownership in Monzo, and from there to the tracker. Now, if you're remortgaging, the tracker is your first entry point, because that's your main focus. And from there you can still go back to your Homeownership dashboard.\nWe also added the bell. Every time you move to a new step, you get a notification, so you always know which step you're in. And if you don't want them, you can turn them off by tapping the bell.\nAnd this is also where the chat with your mortgage expert lives. The earlier tracker went live with the Habito onboarding. I designed this version before I left, and customers have had it since November 2026.\nPeople I worked with tell me the early signals are very positive, but it's too soon to have results.\nLet me show you the detail behind that one card.",
  "ask": []
 },
 {
  "title": "One card, every stage of a remortgage",
  "tags": [],
  "notes": "This is from my Figma file for the tracker. I mapped every stage Habito tracks, and for each one I decided who has to act.\nOrange means it's your turn. Tell us about you. Review your recommendation. Your mortgage expert needs a couple of things. There is always one button, and only one.\nGreen means someone else is working on it. We say who, and how long it usually takes. And we say 'you're all set for now', so you know you can close the app.\nThe structure never changes: the status, the progress, one title, one action, your mortgage expert, and your chosen deal once you have one.\nThat was a deliberate trade-off with engineering. My second proposal for the first tracker needed a new screen for every state. Here, one component covers the whole journey, so the team builds one card and changes what's inside it.\nIt's also what made it reusable for the pensions team.\nTwo details I care about. Once the application is with the lender, we can finally name it: 'Barclays is reviewing your application'. In the first tracker we couldn't.\nAnd 'See timeline' opens the full list of steps, for people who want the whole picture. Most people only want to know one thing: do I need to do something?\nTO FILL: one craft detail you want to point at here, in your words (for example the spacing inside the card, or how the title wraps).",
  "ask": []
 },
 {
  "title": "When something goes wrong",
  "tags": [],
  "notes": "The first tracker taught me that a progress line isn't enough when something goes wrong. So I mapped the unhappy paths too.\nI split them in two groups: the ones you can recover from, and the ones you can't.\nOn the left, one you can recover from. Your document was rejected. We say what happened in plain words, and the next action is right there: chat with your mortgage expert, or upload it again. A deal that expired, or an ID check that failed, work the same way.\nIn the middle, one you can't recover from in the same way: the lender declined your application. The design job here is different. We say it clearly, we don't blame you, and we send you to a person, because your mortgage expert may be able to recommend a new mortgage.\nOn the right, the hardest one: when Habito can't offer you the service anymore. That screen is still work in progress in my file. The copy wasn't written when I left. I'm showing it so you can see where the work was.\nThen the reminders. If you start and nothing happens for a day, we remind you. If you start the form and don't finish, we wait three days. If your recommendation is waiting and you haven't reviewed it, three days too.\nAnd one rule I like: if a message and a recommendation arrive at the same time, we only send the recommendation. One notification, the important one.\nI designed all of this before I left. The new tracker has been live since November 2026.\nTO FILL: confirm which of these states and reminders the team built, and say it here.",
  "ask": []
 },
 {
  "title": "Recommendations in the app, built in steps",
  "tags": [],
  "notes": "The second decision: the recommendation. This one comes straight from that chart.\nIt was a project of its own, built in parallel, with new APIs and new connections with Habito.\nFrom research, the question people asked themselves was: do I trust this recommendation enough to go ahead? I turned it into six needs. Understand it. Feel it's for them. See alternatives. See the trade-offs. See the real cost. And know what to do next.\nFirst, in May 2026, we launched a push from Monzo when the recommendation was ready, because the only reminder was an email from Habito. Then, in June, the first view-only version, and engineering set its scope. Monzo could show the data Habito already sent us. The advice, and accepting it, stayed with Habito.\nHabito recommends one deal, which makes sense, because that's their advice. But people wanted to understand the alternatives, so we showed the other deals as secondary options. It was a step forward, but we still didn't reach our goal: from about 400 to 1,000 accepted recommendations a month.\nI scored that screen against the six needs. People could see the deal, but they couldn't really decide. It felt generic, because the mortgage expert and their reasons were in Habito, not in Monzo.\nIn parallel, I explored the full version. In the summer, a low-fidelity version with the total cost first, and staying with your lender against switching, in pounds. Then a hub with tools, which went to a design crit in September. We even tried the mortgage expert's reasons as a voice note, and parked it as too complex.\nHere, the data changed my mind. The total cost is the real cost of the deal, but in testing that big number scared people away. Monzo had seen the same in 2019, in a remortgage test with the broker Mojo. So the monthly payment went back on top.\nAnd Habito wasn't comfortable showing several deals with the same weight. After some conversations we agreed: one recommendation on top, with all its numbers and a note from the mortgage expert explaining why. The alternatives sit one step away, in 'Deals we ruled out'.\nIt also took time because of tech constraints, giving Habito time to improve how they explained the recommendation, and agreeing with Compliance what had to be on screen.",
  "ask": []
 },
 {
  "title": "The recommendation, inside Monzo",
  "tags": [],
  "notes": "So this is the new recommendation. I'll tap through it.\nFirst, you see the recommended deal and what you'd pay each month. 'Why this is your best deal' gives you the mortgage expert's reasons.\n'How this deal was calculated' shows the real cost over the whole deal, so you see more than the monthly payment. And one step away, you can see the deals we ruled out.\nBefore you commit you can see every detail, and you can accept, reject, or chat with your mortgage expert, which opens Habito's chat. And the last screen tells you what happens next.\nI designed this before I left, and the team built it after. It's been live since November 2026, and this is the experience we were working towards.\nIt's too early for results. The data will show if more people accept. To know if they understood it, I'd ask people to explain in their own words why that deal was chosen, and what it means for them.\nIf you want to see an unhappy path here, I can tap Reject: it asks what you'd change, so the mortgage expert can come back with something better.",
  "ask": []
 },
 {
  "title": "Where I pushed against the usual pattern",
  "tags": [],
  "notes": "Across the project, the same thing kept coming up. In banking, the default is to show more: more lenders, more deals, more steps. A lot of my work was taking things away, without losing what people need to trust a decision about their home.\nThree examples.\nThe onboarding. We used to lead with 'compare remortgage deals from over 100 lenders'. People thought we were a comparison site, so when a broker asked about their finances, it felt like a trick. I redesigned the first screen to lead with the help of a mortgage expert. It went live in May 2026, and Ops told us they were getting fewer questions about comparing deals.\nThe recommendation. The usual pattern is a table of deals, or the total cost up front. We put one deal on top with the monthly payment, the expert's reasons next to it, and the rest one step away.\nThe tracker. The usual pattern is a timeline of every step. I designed one card that tells you if it's your turn, with one action. The full timeline is still there, behind 'See timeline', for people who want it.\nAnd one I said no to: a Monzo notification that opens Habito's website. People expect a Monzo notification to open Monzo. Landing on another company's site feels broken, and it can feel unsafe.\nTO FILL: if you have one more example of challenging a usual pattern, add it here in your words.",
  "ask": []
 },
 {
  "title": "What if designers could check their screens against the rules before Compliance?",
  "tags": [],
  "notes": "One more thing, because it went beyond my team.\nOne of the slowest parts of the project was approval. Every screen about rates, deals or recommendations went back and forth with Compliance, many times.\nSo I built a checker myself, with Cursor, from the documents that set out the rules. You paste your copy or add your Figma screens. It marks the lines that could break a rule, and suggests a fix. If something required is missing, like the APRC, it flags it. It doesn't approve anything: Compliance still does.\nLoans, Overdrafts and Wealth asked to use it too. I ran a lunch and learn, and set up a Slack channel for feedback. What's running on the right is a copy I rebuilt for this case study, with no Monzo data in it.\nTwo more things went beyond my product. The new tracker and the new recommendation brought new components into Monzo's design system. And I worked with a designer from the pensions team on a shared tracker pattern for both products.",
  "ask": []
 },
 {
  "title": "The results I can stand behind",
  "tags": [],
  "notes": "So, how did I know it was working? These are the numbers I can stand behind, and what each one measures.\nThe deal-end question in onboarding was mine, in 2024. The share of people who told us when their deal ends went from 38 to 88 percent. Later, a header for people who skipped it took us to 91.\nReach was a team outcome, from my hypotheses and designs. By early 2026, referrals were about 75 percent above plan. But only 7 percent of referrals made it to an accepted recommendation. That's why I moved the team's work to the recommendation.\nAfter the push, accepted recommendations went up in our early read, but I don't have the exact uplift. The form in Monzo had an encouraging early read, with a small sample. The new tracker has been live since November 2026, and people I worked with tell me the early signals are very positive.\nAnd what we didn't reach. The £990,000 revenue goal for 2025: by October we were at about £916,000. And the goal of 1,000 accepted recommendations a month.\nHow I'd keep learning: one metric for each launch. Accepted recommendations, for the new recommendation. If they don't move, the next step is trust: stronger reasons from the mortgage expert. People coming back to the tracker: if they don't, a notification at every step. And for the chat in the app, how many people ask in the wrong place: above 2 percent, we investigate.",
  "ask": []
 },
 {
  "title": "Where would you like to go deeper?",
  "tags": [],
  "notes": "To close, what I'd do differently.\nI'd bring people back sooner, with a notification at every step. Until the journey was inside Monzo, people had no reason to come back.\nI'd map every question of the form in a spreadsheet before the API was built. We took too long to decide what to do with it.\nAnd I'd ask about the technical limits before proposing the first tracker. My first version couldn't be built, and it cost us a week or two.\nWhat I take with me: look past the first number. Referrals beat the plan, and the real problem was after the recommendation.\nI'm happy to open any Figma file and go deeper into any part of it.",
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
