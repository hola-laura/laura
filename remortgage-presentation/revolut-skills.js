const slides=[
 {
  "title": "Three decisions, in depth",
  "tags": [],
  "notes": "Hi, I'm Laura. Thanks for having me.\nI understand you've read the case study I sent, so I won't tell the whole story again.\nI'll give you one minute of context, and then I'll go deep on three decisions from remortgaging at Monzo: the progress tracker, the recommendation, and the application form.\nI picked them because each one has a messy middle: versions that didn't work, trade-offs with engineering, and a moment where data changed my mind.\nAt the end, a few minutes on first-time buyers, which is the last thing I designed at Monzo.\nPlease stop me at any point. I have the Figma files open, so we can go into any screen.",
  "ask": []
 },
 {
  "title": "The context, and the chart that changed the question",
  "tags": [],
  "notes": "Quick context. Monzo customers can see their mortgage in the app. To earn revenue from it, we helped them remortgage through a broker. First Better, and then Habito, which Monzo bought.\nI was the only product designer on the squad, with a PM, an engineering manager, six engineers and a data scientist.\nIn 2025, our hypothesis was reach: we weren't growing because we couldn't reach enough people. So I designed tools like mortgage rates for everyone, and by early 2026 total referrals were about 75 percent above plan. That was a team outcome.\nAnd then this chart. It's early 2026, and it only shows the Habito funnel, against its own targets. Each bar is the percentage of that stage's target.\nReferrals were at 153 percent. Reaching a recommendation was at 72. And accepted recommendations were at only 44 percent.\nOverall, only 7 percent of referrals made it to an accepted recommendation. And that's when people should be most motivated.\nThis is the moment the data changed my mind. I had been working on how we send more people. The question became: why don't people with a recommendation go ahead?\nTwo of the three decisions I'll show you come from that question. The first one, the tracker, starts a bit earlier.",
  "ask": []
 },
 {
  "title": "We shipped the simplest tracker first",
  "tags": [],
  "notes": "The first decision: the progress tracker. We redesigned it for the Better and Habito journeys, and launched it at the same time as the Habito onboarding. I want to show you how the design evolved, because the trade-offs tell you more than the final screen.\nThis is how it worked: after the onboarding, customers went straight to the broker's site and filled in the fact-find there. Only once that fact-find was done did we show this tracker in Monzo.\nThe first iteration was, to me, the ideal one at that point. Everything in one place: your steps, the deals you got, and your expert. It answered what customers had asked us for, 'show me my progress', best, and you didn't have to leave the screen to know where you were.\nIn this version, you only saw the steps ahead of you. To see the ones you'd already finished, you tapped 'Show all'.\nBut it didn't work for us, because at that point it depended on data we couldn't get. When we sat down with engineering, not every step the broker gave us could be tracked on our side, and there were bits of data we just couldn't get yet.\nSo with what I learned from engineering, I made a second proposal. We already knew we couldn't show the recommendations or the chat in the app yet, so I took them out and kept only the steps. I proposed leading with the name of the step in the title, with an illustration to go with it, so you always knew where you were. But from an engineering point of view, that meant a new screen for every state, and it would have made the build much longer.\nSo we shipped the third one: the broker's own steps, with one highlight card at the top. The highlight card was much easier to build, and we could make its title and illustration change with each step. It also had a button to take you back to the broker you were working with, at the step you were on. We chose this version because we could launch it on time, and we saved the ideal version for later.\nOne more limit: in this first version, we couldn't say 'Barclays approved your mortgage'. We only knew that a lender had approved it, so we could show the step, but not name the lender.\nWe heard from customers that it was useful, but we didn't see a measurable change in how many people reached or accepted a recommendation. Looking back, I can see why.\nFirst, it depended on data from outside Monzo. If Habito or the lender didn't send us reliable updates, the tracker could go out of date and lose people's trust.\nSecond, it didn't say who had to act next: you, the broker or the lender. 'The lender approved your mortgage' tells you what happened, but you don't know if you need to do something or just wait.\nThird, it ended in a handoff. 'Go to Habito' took people out of Monzo just when they needed to carry on with the broker.\nAnd it didn't help when something went wrong. If a document was missing, or the lender asked for something new, a progress line wasn't enough. People needed to understand the problem and how to fix it.\nIt was also hard to find. It only showed up in Monzo after people had filled in the fact-find on the broker's site. By then they were used to going there, and they had no clear reason to come back to Monzo to check.\nOn its own, a tracker mostly reduces the stress of waiting. But it was a point in favour of our vision, and it shaped the next tracker.\nOn the tech side, it was a very hard project. Our engineers had to build a lot of bridges and APIs so the tracker was accurate. At launch, statuses reached Monzo two days late, for both Better and Habito, and we had a few complaints about that. We never fixed it with Better. With Habito, we kept working on the connection, and after a couple of months the tracker in Monzo matched their statuses.\nThis is a decision I'd make again: ship small. It moved us closer to the vision, and it showed us early how hard the data part was.\nThe next slide is the tracker that came out of all this.",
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
  "notes": "The second decision: the recommendation. This is the one that comes from that chart. The recommendation in the app was a project of its own. It was built in parallel with everything else, and it needed new APIs and new connections with Habito.\nWe knew where we wanted to get. The question customers were asking themselves was: do I trust this recommendation enough to go ahead? From research, I turned that into six things people need. Understand it. Feel it's for them. See alternatives. See the trade-offs, like two years against five, or staying with your lender. See the real cost. And know what to do next.\nBefore this, in May 2026, we launched a push from Monzo when your recommendation was ready, because the only reminder was an email from Habito. The first view-only release came in June 2026, as a small part of the bigger Habito integration, and engineering set its scope. Monzo could show the data Habito already sent us: the lender, the monthly payment, the rate, the length and the fees. The advice, and accepting it, stayed with Habito.\nHabito recommends one deal, which makes sense, because that's their advice. But research showed that people wanted to understand the recommendation and the alternatives. So we explored how to show those options without making them look equally recommended, and showed the other deals as secondary options, under the main recommendation. It was a step forward, but we still didn't reach our goal: from about 400 to 1,000 accepted recommendations a month. So more visibility on its own wasn't enough. Customers needed more.\nI scored that screen against the six needs. People could see the deal, but they couldn't really decide. It felt generic, because the mortgage expert and their reasons were there in Habito, but you couldn't see them in Monzo. Habito wrote the advice. Our part was how it showed up in Monzo.\nIn parallel, I was exploring the full version. In the summer, a low-fidelity version showed the total cost first, and staying with your lender against switching, in pounds. Then a hub with tools, for example to stress-test the deal, which went to a design crit in September. We even tried the mortgage expert's reasons as a voice note, but it was too complex, so we parked it. In both, we were testing if different information changed people's decision.\nDuring October, we finalised the new recommendation. The total cost is the real cost of the deal, but in testing that big number scared people away. Monzo had seen the same in 2019, in a remortgage test with the broker Mojo. So the monthly payment went back on top.\nAnd Habito wasn't comfortable showing several deals with the same weight. They had analysed hundreds of deals for you, and the others weren't equal. So after some conversations we agreed: one main recommendation on top, with all its numbers and a note from the mortgage expert explaining why they chose it. Customers could still open 'Deals we ruled out' to see the alternatives.\nIt also took time for other reasons: tech constraints, giving Habito time to improve how they explained the recommendation, and agreeing with Compliance what had to be on screen and what could go in the documents we send by email. Let me show you the new recommendation.",
  "ask": []
 },
 {
  "title": "The recommendation, inside Monzo",
  "tags": [],
  "notes": "So this is the new recommendation. I'll tap through it.\nFirst, you see the recommended deal and what you'd pay each month. 'Why this is your best deal' gives you the mortgage expert's reasons.\n'How this deal was calculated' shows the real cost over the whole deal, so you see more than the monthly payment. And one step away, you can see the deals we ruled out.\nBefore you commit you can see every detail, and you can accept, reject, or chat with your mortgage expert, which opens Habito's chat. And the last screen tells you what happens next.\nI designed this before I left, and the team built it after. It's been live since November 2026, and this is the experience we were working towards.\nIt's too early for results. The data will show if more people accept. To know if they understood it, I'd ask people to explain in their own words why that deal was chosen, and what it means for them.\nIf you want to see an unhappy path here, I can tap Reject: it asks what you'd change, so the mortgage expert can come back with something better.",
  "ask": []
 },
 {
  "title": "Move the application into Monzo, pre-filled",
  "tags": [],
  "notes": "The third decision: the application form. In parallel with the recommendation, we moved the form into Monzo. It launched at the end of September 2026. It was the most fragmented part of the whole journey: it was on the broker's website, and it was long: up to around 200 questions, depending on someone's circumstances.\nWith Better, in 2025, almost half of the people we sent to them never finished the form.\nI designed the application inside Monzo, and there are two decisions I care about.\nThe first is pre-fill. You don't type everything, you just confirm what Monzo already knows about you. That's the answer to 'use what you already know about me'. On Habito's side, some answers have been pre-filled for everyone since May 2026. In our own form, the first version kept the form the same, and the next version shows what we already know.\nThe second is saving your progress, so you can come back later, because nobody has all their mortgage details ready in one go. We couldn't do that in the first version.\nHabito's own form could save a draft, because they owned the form and the backend. To do it in Monzo, we needed more pieces: a safe place to keep a half-finished application, a way to pick it up when you came back, and an agreed way for Monzo and Habito to share where you were. With sensitive financial data, the interface alone couldn't solve that. So I designed it, and the team added it after the first launch, after I'd left: now your progress is saved, and if you stop, Monzo reminds you to continue your application.\nAnd we measure it step by step, so the team can see exactly where people stop. On the right you can see two versions.\nThe first one is a simple form, and it went live at the end of September as a 50/50 test: half of our customers got the form in Monzo, and the other half kept the existing journey on Habito's website. We kept it simple on purpose. The first question was: if we move the same form into Monzo, does it keep working without hurting the funnel? And do more people finish it? If we changed where the form lived, its structure and its content all at once, we wouldn't know what made the difference.\nIt also let us check, with less risk, that the journey and the connection with Habito worked. This is personal financial information, so we wanted that to be solid before adding more.\nWe tested the in-app form against the existing Habito journey. The early read was encouraging, but the sample was small, so we needed more data before drawing a conclusion. It still gave us a reason to keep going.\nThe next version is designed, on the right. The idea is to go from 'fill in this form' to 'check what we already know, and finish the rest in parts'. It tells you what you'll need and how long it takes. It shows what we've already answered for you, so you type less. And it breaks the form into five sections that keep your progress, so a long task feels manageable.\nWe still need to test it. In an earlier test, a 'make sure you're ready' screen led to fewer completed fact-finds, so we can't assume more information up front helps. And if a pre-filled answer is wrong, people lose trust, so getting the data right matters.",
  "ask": []
 },
 {
  "title": "A long form has more ways to go wrong",
  "tags": [],
  "notes": "TO FILL: this slide is a placeholder. Replace each box with a real screen from your Figma, and then use the lines below.\nA long form has more ways to go wrong than any other part of the journey, so the states matter as much as the questions.\nValidation. TO FILL: what 'Check your answers' does, in one or two sentences.\nSaving. You can Save and Close at any point, and if you stop halfway, Monzo sends you a reminder to continue your application. I designed it, and the team added it after the first launch.\nPoor connection. TO FILL: what happens if an answer can't be saved. If you never designed it, say: 'We hadn't designed this yet. This is how I'd approach it.'\nAnd a wrong pre-filled answer. If we show you something we think we know and it's wrong, you stop trusting the rest. So every pre-filled answer has to be easy to check and easy to change.",
  "ask": []
 },
 {
  "title": "What went into Monzo’s design system",
  "tags": [],
  "notes": "TO FILL: this slide is a placeholder. Use real frames from the 'Task component' page of your tracker file.\nThe new tracker and the new recommendation both brought new components into Monzo's design system.\nAt Monzo that goes through the design system team's own process, so I had to show that the component worked beyond my product.\nTO FILL: what you proposed, what the design system team changed, and what the component is called now.\nThe pensions team was exploring a progress tracker too, so I worked with their designer on a shared pattern for both products.\nI also defined the interactions and the motion: how the card moves forward at each step, and how the sheets in the recommendation open and close, so you never lose your place. The animated illustrations were my idea, and our team's animator made them.",
  "ask": []
 },
 {
  "title": "Four ways to open it. We chose readiness",
  "tags": [],
  "notes": "Last, first-time buyers. In autumn 2026 it became the team's first goal, and I was the only designer on it.\nThe mortgage experts could take about 200 first-time buyers a month from Monzo, so the design question was: how do we make it easy to find, without sending people who aren't ready to a mortgage expert?\nSo we had three things pulling in different directions. The business needed demand. Customers needed useful help, wherever they were. And operations needed us to protect the mortgage experts' time.\nWe explored four ways to open it, which you can see here. Each one gave up speed, the experts' time or future customers. Readiness meant more routing to design, but the right help at each stage.\nWe chose readiness. Everyone can come in, and the first question is where you are in your home-buying journey. If you're saving for a property, we tell you it's a little early to talk to a mortgage expert, and to come back when you're ready. If you're looking, have found a property or have an offer accepted, you go ahead, even without an offer, because trust starts early.",
  "ask": []
 },
 {
  "title": "Entry points, in steps",
  "tags": [],
  "notes": "We reused the remortgage journey you've just seen: the tracker, and the form in sections that saves your progress. So the design work went into how people find it.\nI sized each door myself, with Cursor on our data, and our data scientist checked my queries.\nSo everyone without a house on file is eligible, but we control the exposure. First, Search and Do more, always on, and a card on the home screen: a growth component we can switch on and off based on volumes. The louder doors, like an always-on entry point in the Grow tab, come later, once we know the mortgage experts can keep up.\nPots were my favourite idea. We postponed them because Pots are mostly used by very engaged Monzo customers, and in a learning phase we didn't want to limit it to one segment. We wanted to learn from every type of customer first.\nThe first release is live today, launched in November after I left, so there are no results yet. The plan is to launch, measure, decide and iterate. The first thing I'd look at is the mix of readiness, before volume. If most people are just starting, the next bet is helping them get ready, not more doors. If most are ready, we open the louder doors. The goal the team reports is 421 finished fact-finds a month by March.",
  "ask": []
 },
 {
  "title": "Where would you like to go deeper?",
  "tags": [],
  "notes": "That's what I wanted to show you. Three decisions, and what I'd take from each.\nFrom the tracker: ship small, and ask about the technical limits before proposing the first version. My first proposal couldn't be built, and it cost us a week or two.\nFrom the recommendation: more information doesn't always help people decide. The total cost was the honest number, and it scared people away.\nFrom the form: change one thing at a time, so you know what made the difference.\nI'm happy to open any Figma file and go deeper into any part of it.",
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
