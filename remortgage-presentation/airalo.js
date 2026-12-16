const slides=[
 {
  "title": "Remortgaging and first-time buyers at Monzo, 2025–26",
  "notes": "Hello, I'm Laura. Thanks for having me.\nYou asked for two projects, taken from early conception to a launched product. I've picked my two most recent ones, both from Monzo, where I was a Senior Product Designer.\nThe first is remortgaging. It covers 2025 and 2026, and it takes about 20 minutes.\nThe second is first-time buyers, from 2026. It's shorter, about 10 minutes.\nYou've seen Flex in my portfolio, and I'm happy to go into it in the questions. I chose these two because they're my most recent work, and they show how I make decisions today.\nRemortgaging didn't hit its revenue target, and I chose it on purpose. You asked for what didn't work. This is where I had to find out why the numbers weren't moving, and change what the team worked on.\nOn both projects I was the only product designer on the squad. The team was one PM, an engineering manager, six engineers, a data scientist and a user researcher, and we worked with Ops, Compliance and a mortgage broker called Habito.\nLet's start.",
  "ask": []
 },
 {
  "title": "Monzo customers loved seeing their mortgage in the app, but it didn't earn revenue directly",
  "notes": "When I joined the team, Homeownership did one thing. You could connect your mortgage, from almost any UK lender, and see it in the Monzo app: your balance, how much of your home you own, what happens if you overpay, and how a new rate would change your monthly payment.\nAbout 250,000 customers had connected their mortgage, and they loved it. But it didn't earn revenue directly.\nSo in summer 2024 we launched remortgaging with a mortgage broker, Better.co.uk. The broker finds the deal and does the paperwork, and when the mortgage completes, Monzo gets a share.\nI designed that first journey. It was a click-out: people finished on Better's website.\nIt proved there was a business. But we were a long way from our targets, and we had less control once customers left Monzo.",
  "ask": []
 },
 {
  "title": "Customers asked us for four things",
  "notes": "Early in 2025, our growth was slowing. We were launching lots of experiments, but they weren't moving the numbers enough.\nSo we paused engineering on Homeownership for two months. Most of our engineers helped other teams, and we used that time to listen.\nWe interviewed two groups: people who had applied with us, and people who had started and given up. Our researcher led the interviews, and I was in them.\nCustomers asked us for four things.\nFirst: keep more of the journey in Monzo. They expected to get their new deal inside Monzo, not on another website.\nSecond: use what you already know about me, and ask me for less.\nThird: let me choose how and when to get advice. With Better, everything started with a phone call. Some people liked that, because it made them feel safer. Others wanted chat or email, or to see a deal first.\nAnd fourth: show me up-to-date progress. Our tracker could lag behind the broker's, so people didn't always know what was happening.",
  "ask": []
 },
 {
  "title": "The whole remortgage, without leaving Monzo",
  "notes": "I turned all of that into a design vision: the whole remortgage, inside Monzo.\nThe application comes into the app, with what we already know filled in.\nYou choose how to start: talk to a mortgage expert first, or see recommendations first.\nYour recommendation arrives with a note from your mortgage expert. You follow your progress in the app. And you upload your documents from your phone.\nWe presented it to leadership in May 2025, after about two months of work.\nA vision is a direction for the team. We weren't promising to build everything. But it made one thing clear: to give customers this experience, we needed to own much more of the journey than a referral partner allowed.\nThen I ran a session with the team to turn it into a plan: now, next and later.\nNot everything in it was built. Document upload, for example, never was.",
  "ask": []
 },
 {
  "title": "Reach people before they're ready to remortgage",
  "notes": "We couldn't build the vision overnight, and we still had revenue targets. So we worked on two tracks: reach more people now, and move the journey into Monzo, step by step.\nOur hypothesis for reach was simple: we weren't growing because we couldn't reach enough people. More than two million customers had a mortgage they hadn't connected.\nI always thought that asking people to connect first was a barrier. So I designed a way in without connecting: indicative rates for everyone.\nWe filled in the filters with averages for their area, so they saw rates for a home like theirs without typing anything.\nFrom there they could connect, and we could ask for their deal end, to reach them at the right moment.\nI also designed alerts for when rates change, estimated deals for connected customers, and entry points across the app.\nThe hypotheses and the design of these experiments were mine. The team built them, and our data scientist told us what was working and what wasn't.\nBy early 2026, referrals across all our partners were around 7,500 a month, against a target of 4,300. That's about 75 percent above plan. These are team outcomes, not the effect of one design.\nBut keep this in mind for later: a referral isn't a mortgage yet. We only got paid when the mortgage completed.",
  "ask": [
   [
    "Which experiment worked best?",
    "Rate alerts. In our May 2025 review they were linked to about 44 percent of recent referrals. That was an internal, approximate read, not proof that the alerts caused all of them."
   ]
  ]
 },
 {
  "title": "I designed the onboarding to Habito",
  "notes": "That was the first track, reach. Now the second: moving the journey into Monzo.\nAt the end of 2025, Monzo agreed to buy Habito, another mortgage broker. From December we sent customers to both partners, Better and Habito. In October 2026 we stopped sending them to Better.\nWe didn't have time to redesign and test a whole onboarding. So I took the one we had with Better and adapted it to Habito, with what we'd learned.\nLearning one: people thought we were a comparison site. We led with 'compare deals from over 100 lenders', so when a broker asked about their finances, it felt like a trick.\nSo I redesigned the first screen to lead with the mortgage expert: 'Find a mortgage with free expert help'. It went live in May 2026, and Ops told us they got fewer questions about comparing deals.\nLearning two: people didn't want to leave Monzo. We couldn't avoid it yet, because you needed a Habito account. So I proposed framing the account as a benefit: check your progress in the app or on Habito's website, wherever suits you.\nOne trade-off stayed. Habito needed to know up front if you were applying with someone else. I wanted that question later, in the form. It stayed in the onboarding for now.",
  "ask": []
 },
 {
  "title": "No design files at Habito, so I became the customer",
  "notes": "There was one more problem. Habito had no design team, and I had no design files and no test journey.\nSo I applied for a mortgage through Habito myself, as a real customer, and mapped the whole journey: every screen, email and document, in one Figma page.\nThat map helped us design the onboarding, the tracker and everything after it. It showed what we had to plan for, like the documents that go with each recommendation. And it showed gaps, like recommendation notes that didn't say much.\nIt also gave the whole team one picture of the experience.",
  "ask": []
 },
 {
  "title": "We shipped the simplest tracker first",
  "notes": "With the onboarding to Habito, we launched a new progress tracker. It was the fourth thing customers had asked for. I want to show you how it evolved, because my first idea didn't work.\nThe first version was the ideal one for me: your steps, your deals and your mortgage expert, all in one place. But when I sat down with engineering, it depended on data we couldn't get yet.\nThe second version kept only the steps, with the name of the step as the title. But that meant a new screen for every state, and a much longer build.\nSo we shipped the third one: the broker's own steps, with one card at the top that changes with each step. We could launch it on time.\nCustomers told us it was useful, but we didn't see a measurable change in how many people reached or accepted a recommendation.\nLooking back, I can see why. It depended on data from outside Monzo, and at launch the statuses arrived two days late. It didn't say who had to act next. And it ended in a link out to the broker.\nWhat I'd do differently: ask about the technical limits before proposing the first version. It cost us a week or two.\nBut I'd ship small again. It showed us early how hard the data part was, and it shaped the tracker you'll see in a few minutes.",
  "ask": []
 },
 {
  "title": "Referrals beat the plan, the later stages didn’t",
  "notes": "In early 2026, this is where we were. The chart shows the Habito funnel against its own targets. Each bar is the percentage of that stage's target, not a conversion rate.\nReferrals to Habito were at 153 percent of target.\nReaching a recommendation was at 72 percent.\nAnd accepted recommendations were at only 44 percent.\nThat's when people should be most motivated: they'd filled in the whole form and talked to a mortgage expert.\nA completed mortgage came months after the referral, so we chose accepted recommendations as an earlier signal.\nSo the question changed. It wasn't 'how do we send more people?' anymore. It was 'why don't people with a recommendation go ahead?'\nWith our PM, I co-led a workshop on that drop-off. I turned it into a map of possible causes: relevance, leaving Monzo, timing, slow follow-up and a long form.\nFor each cause I asked one question: can Monzo fix this, or is it up to Habito? What I'll show you next comes from there.",
  "ask": []
 },
 {
  "title": "A push when the recommendation is ready",
  "notes": "The easiest gap to fix was the follow-up. When the recommendation was ready, the only reminder was an email from Habito. Monzo didn't send anything.\nSo I designed a Monzo notification for when the recommendation is ready, and a reminder on day three.\nOutside the app, it couldn't mention a rate or a lender. That was the trade-off to stay compliant.\nThen, where should the push take you? I designed two options.\nOption A was a new screen that set expectations: your recommendation is ready, Habito is regulated, and it's free.\nOption B took you to the progress tracker, and from there to Habito.\nMy recommendation was B, and the team agreed. People found it hard to come back to the tracker, and this gave them a reason to. And it was a screen we already had, so we could test fast.\nIt launched in May 2026.\nAccepted recommendations went up in our early read, but I don't have the exact uplift. So I'd treat it as a positive early signal, not proof that the push alone caused it.",
  "ask": []
 },
 {
  "title": "Recommendations in the app, built in steps",
  "notes": "The recommendation in the app was a project of its own, and we built it in steps.\nCustomers were asking themselves one question: do I trust this recommendation enough to go ahead? From research, I turned that into six things people need. Understand it. Feel it's for them. See alternatives. See the trade-offs. See the real cost. And know what to do next.\nThe first release, in June 2026, was view-only. Monzo showed the data Habito already sent us, and accepting stayed with Habito.\nIt was a step forward, but we were still far from our goal: from about 400 to 1,000 accepted recommendations a month.\nIn parallel I explored the full version, and two things I tried didn't work.\nOne: leading with the total cost. It's the real cost of the deal, but in testing that big number scared people away. So the monthly payment went back on top.\nTwo: the mortgage expert's reasons as a voice note. It was too complex, so we parked it.\nAnd there was a disagreement. Research said people wanted to see alternatives. Habito recommends one deal, and they weren't comfortable showing several with the same weight. They'd analysed hundreds of deals for you, and the others weren't equal.\nAfter some conversations we agreed. One main recommendation on top, with a note from the mortgage expert explaining why they chose it. And I proposed a screen called 'Deals we ruled out', where customers can see the alternatives.\nWhat people want from alternatives is to see that the mortgage expert has done the research. That screen gives them that.",
  "ask": []
 },
 {
  "title": "The recommendation, inside Monzo",
  "notes": "So this is the new recommendation. I'll tap through it.\nFirst, you see the recommended deal and what you'd pay each month.\n'Why this is your best deal' gives you the mortgage expert's reasons.\n'How this deal was calculated' shows the real cost over the whole deal. And one step away, you can see the deals we ruled out.\nThen you can accept, reject, or chat with your mortgage expert.\nI designed this before I left, and the team built it after. It's been live since November 2026.\nIt's too early for results. The data will show if more people accept. To know if they understood it, I'd ask people to explain in their own words why that deal was chosen.",
  "ask": []
 },
 {
  "title": "Move the application into Monzo, pre-filled",
  "notes": "In parallel, we moved the application form into Monzo. It was the most fragmented part of the journey: it lived on the broker's website, with up to around 200 questions. With Better, almost half of the people we sent never finished it.\nThere are two decisions I care about. Pre-fill, so you confirm what Monzo already knows. And saving your progress, because nobody has all their mortgage details ready in one go.\nWe couldn't do either in the first version. It went live at the end of September 2026 as a 50/50 test: half of our customers got the form in Monzo, and the other half kept the journey on Habito's website.\nWe kept it simple on purpose. If we changed where the form lived, its structure and its content all at once, we wouldn't know what made the difference.\nThe early read was encouraging, but the sample was small.\nSaving your progress I designed, and the team added it after I left, with a reminder if you stop.\nThe next version, on the right, shows what we've already answered for you, and breaks the form into sections. It still needs testing. In an earlier test, a 'make sure you're ready' screen led to fewer completed forms, so we can't assume that more information up front helps.\nWhat I'd do differently: we took too long to decide what to do with the form. I could have mapped every question in a spreadsheet before the API was built.",
  "ask": []
 },
 {
  "title": "The tracker shows who has to act next",
  "notes": "This is the new progress tracker. It fixes what the first one got wrong.\nA remortgage has around ten stages, and the next step can be yours, the mortgage expert's or the lender's. I worked with Habito to understand the steps they track, and to make them clear for our customers.\nIt's one card that changes during the journey. It's orange when it's your turn, and green when someone else is working on it.\nIf you're remortgaging, the tracker is now your first entry point in Homeownership. And every time you move to a new step, you get a notification.\nIn one of our crits, a designer from the pensions team said they were exploring a tracker too. So we shaped a shared pattern that works for both products.\nI designed this version before I left, and customers have had it since November 2026. It's too soon to have results.",
  "ask": []
 },
 {
  "title": "The chat with your mortgage expert: a first step in the app",
  "notes": "The vision said people should choose how they talk to a mortgage expert. In reality, Habito's mortgage experts worked by chat, in a separate tool, outside Monzo.\nThe full design, on the right, is the chat inside Monzo's own chat. But that meant waiting about nine months.\nThe faster option was to bring Intercom, the chat tool Habito used, into our app as a window.\nSo, as a step in between, I designed Habito's chat inside the app. You can see it on the left. It isn't perfect, but nobody leaves Monzo for a website chat. The team launched it in November 2026, after I left.\nA second chat inside Monzo is risky. People could ask their mortgage expert how to block their card. So I also designed guardrails, and we proposed limits to monitor before launch.\nThe full chat was paused. In autumn 2026, first-time buyers became the team's first goal. That was a business decision, and it's my second project.",
  "ask": []
 },
 {
  "title": "What changed, and what’s still to do",
  "notes": "So, what came out of remortgaging, and what was mine.\nI led all the design. And three things beyond the screens came from me.\nThe deal-end question in onboarding, back in 2024: the share of people giving us their deal end went from 38 to 88 percent.\nReach, where the hypotheses and the experiments were mine. Referrals ended about 75 percent above target, as a team.\nAnd when we didn't hit our goals, I moved the team's work to the recommendation.\nWhat we didn't reach: the revenue goal, and the goal for accepted recommendations.\nOn the right is where each of the four asks stands today. Some of it is live. Some of it I designed, and the team is still taking it forward.\nSo for the newest pieces I can tell you what I'd measure, but not the result.\nThat's remortgaging. Now the second project.",
  "ask": [
   [
    "How did you lead, as the only designer?",
    "Through the work and through people. I ran the workshop that turned the vision into a plan, took my work to design crits, and ran a lunch and learn on the Compliance checker. And I mentored two people from Operations at Monzo, who are now part of the Product Design team."
   ]
  ]
 },
 {
  "title": "Project 2: first-time buyers",
  "notes": "The second project is first-time buyers.\nIt's the same team and the same product area, but a different problem. In remortgaging we were improving a journey for people who already had a mortgage. Here we were opening a new market, with a limit on how many people we could help.\nI was the only designer. I did the vision, the entry points and their sizing.\nI'll tell you the status up front. The first release is live in the app. I designed it at Monzo, and the team launched it in November 2026, after I left. So I don't have results.\nWhat I can show you is how we decided what to launch, what I explored, and what we left out.",
  "ask": []
 },
 {
  "title": "The vision: from saving to owning, in Monzo",
  "notes": "The team always wanted to cover the whole mortgage journey: looking for a home, your first mortgage, remortgaging, and moving home. So while I worked on the more tactical remortgaging work, I explored this vision in parallel.\nIt isn't about selling a mortgage. It's about staying with people for the whole life of their home.\nYou see what you can afford, and keep everything in one buyer profile.\nYou talk to your adviser in a chat.\nWhen you buy, every step is tracked, from the conveyancing to the survey.\nAnd when you get the keys, your home story starts, until it's time to remortgage.\nIt's a direction, not a plan. The first release covers one step of it: finding the right mortgage.",
  "ask": []
 },
 {
  "title": "First-time buyers became the priority",
  "notes": "In autumn 2026, first-time buyers became the team's first goal. Remortgaging wasn't hitting its goals, many Monzo customers are working towards buying their first home, and the business needed to show that buying Habito had been a good decision.\nThe research said the problem is bigger than a mortgage. In a 2024 survey, only 38 percent of people knew what to expect from the process. And in interviews, seven of eight people had talked to a broker before making an offer. So trust starts early.\nWe had a hard limit. The mortgage experts could take about 200 first-time buyers a month from Monzo. And a purchase takes months, so we couldn't wait for completed mortgages to learn.\nSo our hypothesis was: if we open the mortgage journey we'd already built to first-time buyers, we learn who comes in and how ready they are, before investing in a bigger proposition.\nWe designed for learning, not for volume.\nThat left one design question: how do we make it easy to find, without sending people who aren't ready to a mortgage expert?\nOn the right is the app today.",
  "ask": [
   [
    "Why not wait until people have an offer accepted?",
    "In a reference cohort from October 2025, people with an accepted offer went on to apply about 29 percent of the time, and people with no property yet about 9 percent. But the people without an accepted offer were more than half of those asking for advice, and the research showed that trust in a broker starts before the offer."
   ],
   [
    "Why reuse the remortgage journey?",
    "To learn sooner with less to build. The tracker and the form already worked for a purchase, so the new design work went into how people find it and what we ask them first."
   ]
  ]
 },
 {
  "title": "Four ways to open it. We chose readiness",
  "notes": "We had three things pulling in different directions. The business needed demand. Customers needed useful help, wherever they were. And operations needed us to protect the mortgage experts' time.\nWe explored four ways to open it.\nSend everyone to the form. It's the fastest to launch, but it's effort for people who aren't ready, and more work for the experts.\nBlock people who aren't ready. It protects the experts' time, but we lose future customers.\nBuild a full first-time buyer product. It's the strongest proposition, but a big investment before we'd learned anything.\nOr a journey based on readiness: the right help at each stage, with more routing to design.\nWe chose readiness. Everyone can come in, and the first question is where you are in your home-buying journey.\nIf you're saving for a property, we tell you it's a little early to talk to a mortgage expert, and to come back when you're ready.\nIf you're looking, have found a property or have an offer accepted, you go ahead. You don't need an offer, because trust starts early.\nI also designed a screen for people who aren't ready, with tools to get ready, like Credit Tracker and Savings. That one isn't live.",
  "ask": []
 },
 {
  "title": "Entry points, in steps",
  "notes": "The journey itself reuses what you've just seen: the tracker, and the form in sections. So the new design work went into how people find it.\nI sized each entry point myself before choosing. I connected Cursor, an AI coding tool, to our data repository and pulled the numbers. Then our data scientist checked my queries.\nMortgage and house searches were about 2,000 a week. Few people, but if you search for a first home, you want it.\nAbout 500,000 people a week open Do more. And the Grow tab has two to three million a week.\nThe first release is quiet: Search, Do more, and a card on the home screen that the team can switch on and off by volume. No pushes.\nThe mortgage experts couldn't help millions of customers at once, so we agreed to open it in phases. The louder entry points, like the Grow tab, come once the mortgage experts can keep up.\nOne idea I designed, and we postponed: Pots. About 52,000 customers had a savings Pot for a house with more than £5,000 in it, and about 460 of them buy a first home each month. They've already told us their goal.\nBut the entry point only works if you open the Pot, and the people who do that often are very engaged with Monzo. We wanted to learn from every type of customer first, so the general entry points went first.\nThere are no results yet. The first thing I'd look at is the mix of readiness, before volume. If most people are just starting, the next step is helping them get ready. If most are ready, we open the louder entry points.\nAnd next I'd test the value proposition. I designed six versions, and they haven't been tested yet.",
  "ask": [
   [
    "Why postpone Pots if the numbers were good?",
    "About 52,000 customers had a house savings Pot with more than £5,000, and about 460 of them buy a first home each month. They've already told us their goal. But the entry point only works if people open the Pot, and the people who do that often are very engaged with Monzo. We wanted the first release to teach us about every type of customer, so the general doors came first."
   ]
  ]
 },
 {
  "title": "What I learned",
  "notes": "Looking back at both projects, I take four things with me.\nOne: look past the first number. Referrals beat the plan, but people dropped after the recommendation. So we moved our work there.\nTwo: say what it is. People thought we were a comparison site. Leading with the mortgage expert changed what they expected.\nThree: know the goal, and ship in steps. We didn't reach the whole vision, but each release got us closer. And first-time buyers launched on top of what we'd already built.\nFour: work with what your partner has. Habito had no design team and no design files. So I applied for a mortgage through them myself, as a real customer, and mapped the whole journey.\nAnd one thing I'd do differently: bring people back sooner, with a notification at every step. Until the journey was inside Monzo, they had no reason to come back.",
  "ask": []
 },
 {
  "title": "What I’d bring to Airalo",
  "notes": "And why I think this is relevant for Airalo.\nFrom what I understand, Airalo's experience depends on partners whose systems you don't own, in many countries. That's the kind of problem I've been working on.\nSo, three things I'd bring.\nOne: I find where a journey breaks, with data and by going through it myself, even when part of it sits with a partner.\nTwo: I set a direction with the team, and break it into steps we can ship and measure.\nAnd three: I make sure people always know who acts next, and what happens then. That mattered in a mortgage, and I'd expect it to matter for someone setting up an eSIM before a trip.",
  "ask": []
 },
 {
  "title": "Thank you. Where would you like to go deeper?",
  "notes": "And those are the two projects. Thank you.\nI'm happy to go deeper into any part of them. Or into Flex, if you'd like to see something different.",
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
const notesDialog=document.getElementById("notes-sheet");
const notesHeading=document.getElementById("notes-heading");
const notesContent=document.getElementById("notes-content");
const sheetCount=document.getElementById("sheet-count");
const prevButtons=[document.getElementById("previous-slide"),document.getElementById("previous-bottom"),document.getElementById("notes-prev")];
const nextButtons=[document.getElementById("next-slide"),document.getElementById("next-bottom"),document.getElementById("notes-next")];
const pad=n=>String(n+1).padStart(2,"0");
const total=String(slides.length).padStart(2,"0");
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
      el.textContent=pre+Math.round(base*e).toLocaleString('en-GB')+(big?suf:suf);if(p<1)requestAnimationFrame(step)}
    requestAnimationFrame(step);
  });
}
function render(){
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
  captionNumber.textContent=pad(current);
  captionTitle.textContent=slide.title;
  progress.style.width=(Math.min(1,(current+1)/mainCount)*100)+"%";
  progressBar.setAttribute("aria-valuenow",String(current+1));
  notesHeading.textContent="Slide "+(current+1)+" · "+slide.title;
  notesContent.textContent="";
  const say=document.createElement("ul");say.className="notes-say";String(slide.notes).split("\n").forEach(t=>{if(!t.trim())return;const li=document.createElement("li");li.textContent=t;say.append(li)});notesContent.append(say);
  if(slide.ask&&slide.ask.length){
    const box=document.createElement("div");box.className="notes-ask";
    const hd=document.createElement("h3");hd.textContent="If they ask";box.append(hd);
    slide.ask.forEach(([q,a])=>{const dt=document.createElement("p");dt.className="q";dt.textContent=q;const dd=document.createElement("p");dd.className="ans";dd.textContent=a;box.append(dt,dd)});
    notesContent.append(box);
  }
  notesContent.scrollTop=0;
  sheetCount.textContent=label(current);
  prevButtons.forEach(b=>b.disabled=current===0);
  nextButtons.forEach(b=>b.disabled=current===slides.length-1);
  history.replaceState(null,"","#"+(current+1));
}
function go(step){const next=Math.max(0,Math.min(slides.length-1,current+step));if(next!==current){current=next;render()}}
prevButtons.forEach(b=>b.addEventListener("click",()=>go(-1)));
nextButtons.forEach(b=>b.addEventListener("click",()=>go(1)));
function openNotes(){if(!notesDialog.open)notesDialog.showModal()}
document.getElementById("open-notes").addEventListener("click",openNotes);
document.getElementById("open-notes-bottom").addEventListener("click",openNotes);
document.getElementById("close-notes").addEventListener("click",()=>notesDialog.close());
notesDialog.addEventListener("click",event=>{if(event.target===notesDialog)notesDialog.close()});
document.addEventListener("keydown",event=>{
 if(event.target.closest("input,textarea,select,[contenteditable='true']"))return;
 if(event.key==="ArrowLeft"){event.preventDefault();go(-1)}
 if(event.key==="ArrowRight"||event.key===" "){event.preventDefault();go(1)}
});
addEventListener('message',e=>{const k=e.data&&e.data.deckKey;if(k==='ArrowLeft')go(-1);else if(k==='ArrowRight')go(1)});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(!a)return;e.preventDefault();const n=parseInt(a.dataset.go);if(n>=1&&n<=slides.length){current=n-1;render()}});
document.querySelectorAll('dialog.fb-pop').forEach(d=>{document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.fb-close'))d.close()});['touchstart','touchend'].forEach(t=>d.addEventListener(t,e=>e.stopPropagation(),{passive:true}))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-pop]');if(!b)return;const d=document.getElementById(b.dataset.pop);if(d&&!d.open)d.showModal()});
document.addEventListener('keydown',e=>{if(document.querySelector('dialog.fb-pop[open]')&&e.key!=='Escape')e.stopImmediatePropagation()},true);
let sx=null;figure.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
figure.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)go(dx<0?1:-1);sx=null});
const h=parseInt(location.hash.slice(1));if(h>=1&&h<=slides.length)current=h-1;
render();
