/* Lorehaven Ethics — static learning engine */
(function game(){
"use strict";
const activities=window.LORE_ACTIVITIES, routes=window.LORE_MAP;
const textbook=window.LORE_DATA||[];
const D=[...textbook.filter(topic=>topic.g===0),...window.LORE_PRE_REPORT,...textbook.filter(topic=>topic.g!==0)];
const $=s=>document.querySelector(s), V=$("#view");
const base={xp:0,seen:{},correct:{},wrong:{},drafts:{},activities:{},stars:{},earned:{},last:D[0]?.id,light:false,optional:false,lang:"both",font:"large",exam:null,visited:false,review:null,comparison:{}};
let S=window.LoreSave.load(base);
const requestedView=new URLSearchParams(location.search).get("view");
const shareEdition=document.body.dataset.edition==="share";
let displayView=shareEdition?"minimal":(["minimal","forest"].includes(requestedView)?requestedView
  : S.displayView||"minimal");
const showsSources=()=>displayView==="forest";
const simpleWording=()=>shareEdition||(S.simpleWording??(displayView==="minimal"));
const copy=(simple,full)=>simpleWording()?simple:full;
let mode="home",group=D.find(x=>x.id===S.last)?.g??0,trailIndex=-1,lesson=S.last,query="",duel=null,match=null,practice=null;
const save=()=>{ $("#storage").hidden=window.LoreSave.write(S); };
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const get=id=>D.find(x=>x.id===Number(id));
const pool=()=>D.filter(x=>S.optional||!x.optional);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const weak=()=>pool().filter(x=>(S.wrong[x.id]||0)>(S.correct[x.id]||0)||S.stars[x.id]===1);
const award=(key,n)=>{if(!S.earned[key]){S.earned[key]=true;S.xp+=n;save()}};
const correct=x=>{S.correct[x.id]=(S.correct[x.id]||0)+1;award("recall-"+x.id,5);save()};
const wrong=x=>{S.wrong[x.id]=(S.wrong[x.id]||0)+1;save()};
const pct=(n,d)=>d?Math.round(100*n/d):0;
const meter=(p,label="Study progress")=>`<div class="meter" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p}"><span style="width:${p}%"></span></div>`;
const btn=(label,action,extra="",cls="")=>`<button type="button" class="${cls}" data-act="${action}" ${extra}>${label}</button>`;
const source=x=>showsSources()?`<div class="source">Source: ${esc(x.ref)} · Original study paraphrase; scenario and questions are practice examples.</div>`:"";
const card=(label,title,body)=>`<section class="card">${label?`<div class="eyebrow">${label}</div>`:""}<h2>${title}</h2>${body}</section>`;
const titles=["Ethics Basics & Pre-report","Natural Law & Moral Foundations","Utilitarianism and Kantian Ethics","Morality, Power and Existentialism","Environmental Ethics","Feminist and Queer Ethics"];
const header=()=>{const p=pool(),done=p.filter(x=>S.seen[x.id]).length,level=Math.floor(S.xp/50)+1;
const minimal=displayView==="minimal";
$("#reviewer-brand").innerHTML=minimal?"Ethics Study Guide":"Lorehaven<br> Academy";
document.title=minimal?"Ethics Study Guide":"Lorehaven Academy · Ethics Reviewer";
$("#level").textContent=copy("Study progress","Lv. "+level+" Scholar");$("#practice-nav-label").textContent=copy("Practice","Challenge");$("#journey-title").textContent=copy("Topics","Learning Journey");document.body.dataset.wording=simpleWording()?"simple":"forest";$("#xp").textContent=S.xp+" XP · "+(50-S.xp%50)+" to next level";$("#xpbar").innerHTML=meter((S.xp%50)*2,"XP toward next level");$("#progress").textContent=moduleDoneCount()+" / "+moduleCount()+" lessons completed";$("#progressbar").innerHTML=meter(pct(moduleDoneCount(),moduleCount()),"Lessons completed");$("#weakcount").textContent=weak().length+" topics to revisit";document.body.classList.toggle("light",S.light);document.body.dataset.font=S.font||"large";document.body.dataset.view=displayView;
$("#journey").innerHTML=titles.map((title,i)=>{const a=p.filter(x=>x.g===i),n=a.filter(x=>S.seen[x.id]).length;return '<button type="button" data-act="journey" data-g="'+i+'"><span class="journey-dot '+(n===a.length?"complete":n?"started":"")+'"></span><span><b>'+title+'</b><small>'+n+' / '+a.length+' studied</small></span></button>'}).join("");
document.querySelectorAll("[data-mode]").forEach(b=>{const active=b.dataset.mode===mode||(b.dataset.mode==="chapters"&&["lesson","quick","sources","review","comparison"].includes(mode))||(b.dataset.mode==="challenge"&&["duel","match","practice","exam"].includes(mode));b.classList.toggle("active",active);b.setAttribute("aria-current",active?"page":"false")})};
function go(m) {
  mode=m==="sources"&&!showsSources()?"chapters":m;
  render();
  V.focus({preventScroll:true});
  if(m==="home") window.scrollTo({top:0,behavior:"instant"});
  else V.scrollIntoView({block:"start",behavior:"instant"});
}
function openLesson(id){const x=get(id);if(!x||(!S.optional&&x.optional))return;lesson=x.id;group=x.g;trailIndex=routes[group].indexOf(trailFor(x));S.last=lesson;S.visited=true;save();go("lesson");if(trailLessons(trailFor(x))[0].id!==id)document.getElementById("concept-"+id)?.scrollIntoView({block:"start",behavior:"instant"});}
function home(){
const x=(pool().find(t=>t.id===S.last)||pool()[0]),a=trailLessons(trailFor(x)),n=a.filter(y=>S.seen[y.id]).length;
V.innerHTML='<section class="home-paper"><h1>'+ (displayView==="minimal"?"Ethics Study Guide":copy("Ethics Reviewer","Welcome, Scholar!"))+'</h1><div class="divider">✦</div><p class="sub">'+copy("Pick up where you left off.","Continue your Ethics journey.")+'</p><div class="main-actions"><button type="button" data-act="nav" data-to="chapters"><span class="art art-book" aria-hidden="true"></span><strong>Study Map</strong><small>'+copy("Pick a lesson.","Pick a theory and follow its trail.")+'</small></button><button type="button" data-act="nav" data-to="challenge" class="challenge"><span class="art art-swords" aria-hidden="true"></span><strong>'+copy("Practice","Challenge")+'</strong><small>'+copy("Take a quiz or a mock exam.","Test your understanding through quests.")+'</small></button></div><div class="home-review">'+reviewButton()+ '</div><div class="continue-title"><h2>Continue Learning</h2>'+btn("Study Map →","nav",'data-to="chapters"')+'</div><div class="continue-card"><span class="art art-temple" aria-hidden="true"></span><div class="continue-info"><div class="small muted">'+lessonLabel(x)+" · "+titles[x.g]+'</div><h3>'+esc(trailFor(x).name)+'</h3>'+meter(pct(n,a.length))+'<small class="muted">Lesson progress · '+pct(n,a.length)+'%</small></div>'+btn("▶","open",'data-id="'+x.id+'" aria-label="Continue learning"')+'</div></section>';
}
function challenge(){
  V.innerHTML=card("",copy("Practice","Challenge"),"<p>Choose a practice activity.</p>")+`<div class="grid game-pair">
    <section class="card"><span class="art art-book" aria-hidden="true"></span>
      <h3>${copy("Matching Practice","Memory Quest")}</h3><p>Match concepts with their definitions.</p>
      ${btn(copy("Start matching","Play memory quest →"),"nav",'data-to="match"',"primary")}
    </section>
    <section class="card"><span class="art art-swords" aria-hidden="true"></span>
      <h3>${copy("Quiz","Boss Battle")}</h3><p>Choose the concept that fits each explanation.</p>
      ${btn(copy("Open quiz","Challenge the guardian →"),"nav",'data-to="duel"',"primary")}
    </section>
    </div><section class="card exam-link"><h3>Written exam practice</h3><p>Practice written answers or take a mock exam.</p>
    <div class="row">${btn("Practice writing","nav",'data-to="practice"')}${btn("Mock exam","nav",'data-to="exam"')}</div></section>`;
}
function progressView(){
  const p=pool(),w=weak(),studied=p.filter(x=>S.seen[x.id]).length;
  const total=`${moduleDoneCount()} of ${moduleCount()} lessons completed · ${studied} of ${p.length} concepts studied`+(simpleWording()?"":` · ${S.xp} XP`);
  V.innerHTML=card(copy("","Scholar profile"),"Your progress",`<p>${total}</p>${meter(pct(studied,p.length))}
    <h3>Topics to revisit</h3>${w.length?w.map(x=>`<p>${esc(x.t)} ${btn("Review","open",`data-id="${x.id}"`)}</p>`).join(""):"<p>No difficult topics marked yet.</p>"}
    ${btn("Review difficult topics","weak")}`);
}
const sectionIcons=[0,1,5,8,12,16];
const reviewStops=["Revisit · 2 min","Try a case · 5 min","Recall · 3 min"];
const trailFor=topic=>routes[topic.g].find(route=>route.ids.includes(topic.id));
const trailLessons=route=>route.ids.map(get).filter(topic=>S.optional||!topic.optional);
const sectionsInOrder=routes.map(region=>region.flatMap(route=>route.ids.map(get)));
const coreOrder=sectionsInOrder.flat().filter(topic=>!topic.optional);
const supplementOrder=sectionsInOrder.flat().filter(topic=>topic.optional);
const numberLabel=index=>String(index+1).padStart(2,"0");
const moduleOrder=routes.flat();
const moduleNumber=route=>numberLabel(moduleOrder.indexOf(route));
const lessonLabel=topic=>"Lesson "+moduleNumber(trailFor(topic));
const lessonRange=topics=>lessonLabel(topics[0])+(trailFor(topics[0])===trailFor(topics.at(-1))?"":"–"+moduleNumber(trailFor(topics.at(-1))));
const availableModules=()=>moduleOrder.filter(route=>trailLessons(route).length);
const adjacentLessons=topic=>{
  const path=availableModules(),index=path.indexOf(trailFor(topic));
  return {previous:index>0?trailLessons(path[index-1])[0]:null,next:path[index+1]?trailLessons(path[index+1])[0]:null};
};
const moduleCount=()=>availableModules().length;
const moduleDone=route=>trailLessons(route).every(topic=>S.seen[topic.id]);
const moduleDoneCount=()=>availableModules().filter(moduleDone).length;
const studyIcon=index=>index>=25
  ? `<span class="study-icon art art-${index===25?"book":"guardian"}" aria-hidden="true"></span>`
  : `<span class="study-icon" aria-hidden="true" style="--sx:${index%5*25}%;--sy:${Math.floor(index/5)*25}%"></span>`;
const reviewButton=()=>btn(S.review && S.review.phase<3?"Continue 10-minute review":"Review for 10 min","reviewStart","","primary");
const visited=()=>S.visited||Boolean(S.seen[S.last])||S.last!==D[0].id;

function chapters(){
 const last=pool().find(t=>t.id===S.last)||D[0];
 V.innerHTML=`<section class="card map-page consolidated-map">
 <div class="row space map-heading"><h1>Study</h1>${reviewButton()}</div>
 <p class="map-intro">17 complete lessons in six chapters. Choose a chapter, then a lesson. All related concepts are together.</p>
 <div class="row map-tools">${btn(visited()?"Continue learning":"Start learning","open",'data-id="'+(visited()?last.id:coreOrder[0].id)+'"',"primary")}${btn("Find a concept","nav",'data-to="quick"')}${showsSources()?btn("Coverage & sources","nav",'data-to="sources"'):""}</div>
 <nav class="chapter-tabs" aria-label="Choose chapter">${titles.map((title,i)=>btn('<small>Chapter '+(i+1)+'</small><strong>'+esc(title)+'</strong>',"group",'data-g="'+i+'" aria-pressed="'+(i===group)+'" aria-controls="chapter-content"',i===group?"active":"")).join("")}</nav>
 <section id="chapter-content" class="module-chapter"><h2 id="chapter-title" tabindex="-1"><span class="eyebrow">Chapter ${group+1} of 6</span>${esc(titles[group])}</h2><div class="module-list">${routes[group].map(route=>{const topics=trailLessons(route),next=topics.find(t=>!S.seen[t.id])||topics[0],done=topics.filter(t=>S.seen[t.id]).length;return btn(studyIcon(route.icon)+`<span class="module-card-text"><small>LESSON ${moduleNumber(route)} · ${done===topics.length?"Completed":done+"/"+topics.length+" sections studied"}</small><strong>${esc(route.name)}</strong><span>${esc(route.intro)}</span></span><span class="module-arrow" aria-hidden="true">→</span>`,"open",'data-id="'+next.id+'"',"module-card");}).join("")}</div></section>
 <div class="row space">${group>0?btn("← Previous chapter","group",'data-g="'+(group-1)+'"'):"<span></span>"}${group<5?btn("Next chapter →","group",'data-g="'+(group+1)+'"',"primary"):""}</div>
 ${group===2?btn("Compare utilitarianism and Kant →","nav",'data-to="comparison"'):""}
 </section>`;
}
function selectRegion(index){
 if(!Number.isInteger(index)||!routes[index])return;
 group=index;trailIndex=-1;
 if(mode!=="chapters")go("chapters");else{chapters();$("#chapter-title")?.focus({preventScroll:true});}
}
function startReview() {
  if(!S.review||S.review.phase===3){
    const firstVisit=!visited()&&!Object.keys(S.correct).length&&!Object.keys(S.wrong).length;
    const topic=weak()[0]||(firstVisit?get(201):get(S.last))||get(201);
    const example=(activities[topic.id]?topic:null)
      ||trailLessons(trailFor(topic)).find(item=>activities[item.id])
      ||pool().find(item=>item.g===topic.g&&activities[item.id]);
    S.review={topic:topic.id,example:example?.id??topic.id,phase:0,answer:null};
    save();
  }
  go("review");
}

function review() {
  const session=S.review;
  const topic=get(session.topic);
  const example=get(session.example);
  const check=checkFor(topic);
  const phase=session.phase;
  const panels=[
    `<h2>Revisit the idea</h2><p>${esc(S.lang==="taglish"?topic.l:topic.guide.explain)}</p>
       <div class="remember-box"><p>${esc(topic.guide.hook)}</p></div>`,
    `<h2>Try a case</h2>${example!==topic?`<p>Related lesson · ${esc(example.t)}</p>`:""}
      ${activities[example.id]?'<div id="review-activity" class="lesson-activity"></div>':`<p>${esc(example.e)}</p>`}`,
    `<h2>Recall the idea</h2>${recallBody(check,topic.id,"reviewRecall")}`,
    `<h2>Review complete</h2><p>${session.answer===check.answer?"You got the recall check.":"Revisit the reason in the full lesson, then try a different example."}</p>
      ${btn("Open full lesson","open",`data-id="${topic.id}"`,"primary")}`
  ];
  V.innerHTML=`<section class="card lesson-page">
    <div class="row space">${btn("← Study Map","nav",'data-to="chapters"')}${studyIcon(trailFor(topic).icon)}</div>
    <h1 class="lesson-title">10-minute review</h1><p>${esc(topic.t)}</p>
    <ol class="review-stops">${reviewStops.map((label,index)=>`<li ${phase===index?'aria-current="step"':""}>${label}</li>`).join("")}</ol>
    <div class="lesson-reading">${panels[phase]}</div>
    <div class="row space lesson-footer">
      ${phase>0&&phase<3?btn("← Back","reviewStep",'data-d="-1"'):""}
      ${phase===3?reviewButton():btn(phase===2?"Finish review":"Next stop →","reviewStep",`data-d="1" ${phase===2&&session.answer===null?"disabled":""}`,"primary")}
    </div>
  </section>`;
  if(phase===1&&activities[example.id]) mountActivity("#review-activity",example);
  if(phase===2) showRecall(check,session.answer,"reviewRecall");
}

const bridgeCheck=()=>{
  const [prompt,options,feedback]=window.LORE_COMPARISON.check;
  return {prompt,options,feedback,answer:0};
};

function comparison() {
  V.innerHTML=`<section class="card lesson-page">
    ${btn("← Study Map","nav",'data-to="chapters"')}
    <h1 class="lesson-title">Compare utilitarianism and Kant</h1>
    <div class="lesson-reading">
      <h2>One case, two ways to reason</h2>
      <div id="bridge-activity" class="lesson-activity"></div>
      <h2>Change one detail</h2>
      ${recallBody(bridgeCheck(),0,"bridgeRecall")}
    </div>
  </section>`;
  window.LoreActivities.mount($("#bridge-activity"),window.LORE_COMPARISON,S.comparison.lens,value=>{
    S.comparison.lens=value;save();
  });
  showRecall(bridgeCheck(),S.comparison.answer,"bridgeRecall");
}

function mountActivity(selector,topic) {
  window.LoreActivities.mount($(selector),activities[topic.id],S.activities[topic.id],value=>{
    S.activities[topic.id]=value;save();
  });
}

function checkFor(topic) {
  const custom = activities[topic.id]?.check;
  if (custom) {
    const [prompt, options, feedback, answer = 0] = custom;
    return {prompt,options,feedback,answer,key:"check-"+topic.id};
  }
  const guide = topic.guide;
  return {
    prompt:guide.q, options:[guide.a,guide.b], answer:0, key:"choice-"+topic.id, legacy:true,
    feedback:[guide.explain, "Consider this reason as you revisit your choice. "+guide.explain]
  };
}

function checkedAnswer(check) {
  const saved = S.drafts[check.key];
  return check.legacy ? ["a","b"].indexOf(saved) : saved;
}

function recallBody(check,seed,action="recall") {
  const order=check.options.map((_,i)=>i);
  if(seed%2===0) order.reverse();
  return `<p>${esc(check.prompt)}</p>
    <div class="lesson-choices" role="group" aria-label="Comprehension check">
      ${order.map(i=>btn(esc(check.options[i]),action,`data-choice="${i}" aria-pressed="false"`)).join("")}
    </div>
    <div class="recall-feedback" id="recall-feedback" role="status"></div>`;
}

function showRecall(check,chosen=checkedAnswer(check),action="recall") {
  V.querySelectorAll(`[data-act="${action}"]`).forEach(button => {
    const option = Number(button.dataset.choice);
    const selected = option === chosen;
    button.setAttribute("aria-pressed", String(selected));
    button.classList.toggle("good", selected && option === check.answer);
    button.classList.toggle("bad", selected && option !== check.answer);
  });
  const output = $("#recall-feedback");
  output.innerHTML = check.feedback[chosen] ? `<strong>${chosen === check.answer ? "Correct" : "Take another look"}</strong><p>${esc(check.feedback[chosen])}</p>` : "";
}

function teachingPortraits(id){
 const people=window.LORE_VISUAL?.portraits[id]||[];
 if(!people.length)return "";
 return '<section class="thinker-intro" aria-label="Meet the thinkers"><h2>Meet '+(people.length===1?"the thinker":"the thinkers")+'</h2><div class="thinker-grid '+(people.length===1?"single":"")+'">'+people.map(p=>{
 const file=encodeURIComponent(p.file),src="https://upload.wikimedia.org/wikipedia/commons/"+p.hash[0]+"/"+p.hash+"/"+file,credit="https://commons.wikimedia.org/wiki/File:"+file;
 return '<figure class="thinker-card"><div class="thinker-image"><img src="'+esc(src)+'" alt="Historical portrait of '+esc(p.name)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span class="portrait-fallback" aria-hidden="true">'+esc(p.name.split(" ").map(n=>n[0]).slice(0,3).join(""))+'</span></div><figcaption><strong>'+esc(p.name)+'</strong><span class="thinker-years">'+esc(p.years)+'</span><p>'+esc(p.caption)+'</p><a class="portrait-credit" href="'+esc(credit)+'" target="_blank" rel="noopener noreferrer">Portrait · Wikimedia Commons · public domain</a></figcaption></figure>';
 }).join("")+'</div></section>';
}
function teachingVisual(v){
 if(!v)return "";
 return '<figure class="teaching-visual" aria-label="'+esc(v.title)+'"><figcaption><span class="eyebrow">VISUAL GUIDE</span><h3>'+esc(v.title)+'</h3><p class="visual-instruction">Open each step or comparison to see what it means.</p></figcaption><div class="visual-nodes '+esc(v.kind)+'">'+v.items.map((item,i)=>'<details class="visual-node"><summary><span class="visual-index" aria-hidden="true">'+String(i+1).padStart(2,"0")+'</span><span><strong>'+esc(item[0])+'</strong><span class="visual-label">'+esc(item[1])+'</span></span></summary><p>'+esc(item[2])+'</p></details>').join("")+'</div><p class="visual-caption"><strong>Takeaway:</strong> '+esc(v.caption)+'</p></figure>';
}
function visualImages(){
 V.querySelectorAll(".thinker-image img").forEach(img=>{
 const fail=()=>{img.hidden=true;img.parentElement.classList.add("unavailable")};
 img.addEventListener("error",fail,{once:true});if(img.complete&&!img.naturalWidth)fail();
 });
}

/* Present reasoning in small, complete units instead of repeated walls of prose. */
function readablePoints(note){
 const s=String(note).trim();
 const pieces=s.split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ])/u);
 return pieces.length>1?pieces:[s];
}
function teachingSteps(t){
 const points=window.LORE_TEACHING?.[t.id]||[t.guide.explain,t.d,t.guide.hook];
 return '<div class="tutor-explanation"><p class="tutor-lead">'+esc(points[0])+'</p><div class="tutor-steps"><div><span class="tutor-label">HOW IT WORKS</span><p>'+esc(points[1])+'</p></div><div><span class="tutor-label">WHAT TO NOTICE</span><p>'+esc(points[2])+'</p></div></div></div>';
}
function deepNotes(t){
 if(!t.reading?.length)return "";
 return '<section class="reading-depth"><h3>Go deeper</h3><div class="depth-groups">'+t.reading.map((note,i)=>'<div class="depth-group"><span class="depth-marker" aria-hidden="true">'+(i+1)+'</span><ul>'+readablePoints(note).map(p=>'<li>'+esc(p)+'</li>').join("")+'</ul></div>').join("")+'</div></section>';
}
function academicRecap(t){
 return '<details class="academic-recap"><summary>Formal definition &amp; academic wording</summary><div class="academic-content"><p class="formal-definition">'+esc(t.d)+'</p><p>'+esc(t.guide.explain)+'</p><p class="key-terms">'+t.k.map(k=>'<span>'+esc(k)+'</span>').join(" ")+'</p></div></details>';
}
function synthesisReading(route){
 return '<details class="synthesis-reading"><summary>How these ideas connect · full explanation</summary><div>'+route.synthesis.paragraphs.map(p=>'<ul class="synthesis-points">'+readablePoints(p).map(s=>'<li>'+esc(s)+'</li>').join("")+'</ul>').join("")+'</div></details>';
}

function lessonView(){
  const active=get(lesson)||pool()[0],route=trailFor(active),topics=trailLessons(route),{previous,next}=adjacentLessons(active);
  V.innerHTML=`<section class="card lesson-page module-page">
    <div class="row space lesson-meta"><span class="eyebrow">Chapter ${active.g+1} · Lesson ${moduleNumber(route)} of ${moduleCount()}</span>${btn("← All lessons","nav",'data-to="chapters"')}</div>
    <h1 class="lesson-title">${esc(route.name)}</h1><p class="module-intro">${esc(route.intro)}</p>${teachingPortraits(route.ids[0])}
    <nav id="module-outline" class="module-outline" aria-label="In this lesson"><strong>In this lesson</strong><ol>${topics.map(t=>`<li>${btn(esc(t.t),"moduleJump",`data-id="${t.id}"`)}${S.seen[t.id]?' <span class="section-done">✓</span>':""}</li>`).join("")}</ol></nav>
    <div class="lesson-reading module-reading tutor-reading"><section class="module-overview">${teachingVisual(window.LORE_VISUAL?.moduleVisuals[route.ids[0]])}${synthesisReading(route)}</section>${topics.map((t,i)=>{
      const g=t.guide,activity=activities[t.id],check=checkFor(t);
      return `<section class="module-section lesson-section" id="concept-${t.id}">
        <span class="eyebrow">Section ${i+1} of ${topics.length}${t.optional?" · Supplementary":""}</span><h2 tabindex="-1">${esc(t.t)}</h2>
        ${teachingSteps(t)}
        ${teachingVisual(window.LORE_VISUAL?.sectionVisuals[t.id])}
        ${activity?`<div id="activity-${t.id}" class="lesson-activity"></div>`:`<div class="scenario-box compact-example"><strong>Picture this</strong><p>${esc(t.e)}</p></div>`}
        ${S.lang!=="english"?`<div class="plain-language tutor-taglish"><strong>Sa madaling salita</strong><p lang="fil">${esc(t.l)}</p></div>`:""}
        ${deepNotes(t)}
        ${academicRecap(t)}
        <div class="remember-box compact-takeaway"><strong>Remember</strong><p>${esc(g.hook)}</p></div>
        <details class="concept-check"><summary>Try a quick understanding check</summary><div id="check-${t.id}">${moduleRecallBody(check,t.id)}</div></details>
        <details class="lesson-writing"><summary>Written practice and model answer</summary>${written(t,"lesson-"+t.id)}</details>
        ${showsSources()?`<details class="lesson-source"><summary>Reading source</summary>${source(t)}</details>`:""}
        <div class="row space">${btn(S.seen[t.id]?"Studied ✓":"Mark section studied","sectionDone",`data-id="${t.id}" ${S.seen[t.id]?"disabled":""}`)}${btn("↑ Lesson contents","moduleOutline")}</div>
      </section>`;
    }).join("")}
    <section class="module-end"><h2>Apply the whole lesson</h2><p class="written-prompt">${esc(route.synthesis.question)}</p><label for="module-answer">Your explanation</label><textarea id="module-answer" data-draft="module-${route.ids[0]}" placeholder="Explain the concepts, apply them to the case and justify your conclusion.">${esc(S.drafts["module-"+route.ids[0]]||"")}</textarea><details class="lesson-writing"><summary>Compare with a worked answer</summary><div class="answer"><p>${esc(route.synthesis.model)}</p></div></details><p class="small muted">Mark the lesson complete after studying its sections. You can revisit them anytime.</p><div class="row space">${previous?btn("← Previous lesson","open",`data-id="${previous.id}"`):""}${btn(moduleDone(route)?(next?"Next lesson →":"Return to study"):(next?"Complete lesson & continue →":"Complete lesson"),"moduleFinish",`data-id="${active.id}"`,"primary")}${!moduleDone(route)&&next?btn("Next without marking complete","open",`data-id="${next.id}"`):""}</div></section>
    </div></section>`;
  visualImages();for(const t of topics){if(activities[t.id])mountActivity("#activity-"+t.id,t);showModuleRecall(t);}
}
function moduleRecallBody(check,id){
 const order=check.options.map((_,i)=>i);if(id%2===0)order.reverse();
 return `<p>${esc(check.prompt)}</p><div class="lesson-choices" role="group" aria-label="Comprehension check">${order.map(i=>btn(esc(check.options[i]),"moduleRecall",`data-id="${id}" data-choice="${i}" aria-pressed="false"`)).join("")}</div><div class="recall-feedback" role="status"></div>`;
}
function showModuleRecall(topic){
 const root=$("#check-"+topic.id),check=checkFor(topic),chosen=checkedAnswer(check);
 root.querySelectorAll("button").forEach(b=>{const n=Number(b.dataset.choice),selected=n===chosen;b.setAttribute("aria-pressed",String(selected));b.classList.toggle("good",selected&&n===check.answer);b.classList.toggle("bad",selected&&n!==check.answer);});
 root.querySelector(".recall-feedback").innerHTML=check.feedback[chosen]?`<strong>${chosen===check.answer?"Correct":"Take another look"}</strong><p>${esc(check.feedback[chosen])}</p>`:"";
}
function written(x,key){return `<h3>Practice question</h3><p class="written-prompt">${esc(x.q)}</p><label for="draft-${esc(key)}">Your English response</label><textarea id="draft-${esc(key)}" data-draft="${key}" placeholder="Try 2–4 sentences. Start with your answer, then explain why.">${esc(S.drafts[key]||"")}</textarea><details><summary>Hint · build your argument</summary><p>Start with the meaning of ${esc(x.t)}. Explain why the principle matters, then connect it to the specific question.</p><p>Recall: ${esc(x.k.join(", "))}</p></details><details><summary>Compare with a model answer</summary><div class="answer"><p>${esc(x.a)}</p></div><p class="small muted">This is one way to build a defensible response.</p>${rubric(key)}<div class="row">${btn("Needs practice","rate",`data-id="${x.id}" data-rating="1"`)}${btn("Confident","rate",`data-id="${x.id}" data-rating="2"`,"good")}</div><p class="small" id="rated-${x.id}">${S.stars[x.id]===2?"Marked confident.":S.stars[x.id]===1?"Added to review queue.":""}</p></details>`}
function rubric(key){return `<div class="checklist" aria-label="Self-assessment rubric">${["I accurately defined the relevant principle.","I explained how the reasoning supports my conclusion.","I applied the theory to the actual question.","I gave a justified conclusion and noted a limitation where relevant."].map((t,i)=>`<label><input type="checkbox" data-rubric="${key}-${i}" ${S.drafts["rubric-"+key+"-"+i]?"checked":""}><span>${t}</span></label>`).join("")}</div>`}
function quick(){V.innerHTML=card("Field guide","Quick review",`<label for="quicksearch">Search all available lessons</label><input type="search" id="quicksearch" class="search" placeholder="Find a concept..." value="${esc(query)}"><div id="quicklist">${quickList()}</div>`)}
function quickList(){let q=query.trim().toLowerCase();return [...coreOrder,...(S.optional?supplementOrder:[])].filter(x=>!q||[x.t,x.d,showsSources()?x.ref:"",lessonLabel(x)].join(" ").toLowerCase().includes(q)).map(x=>`<details><summary>${esc(x.t)} <span class="small muted">· ${lessonLabel(x)}</span></summary><p>${esc(x.d)}</p><p>${esc(x.l)}</p>${showsSources()?`<p class="small muted">${esc(x.ref)}</p>`:""}${btn("Full lesson","open",`data-id="${x.id}"`)}</details>`).join("")||"<p>No results.</p>"}
function gamePool(g){return g==="weak"?(weak().length?weak():pool()):g==="all"?pool():pool().filter(x=>x.g===Number(g))}
function selectGroup(){return `<label for="gameGroup">Choose topic area</label><select id="gameGroup"><option value="all">All study topics</option><option value="weak">Weak topics</option>${titles.map((title,i)=>`<option value="${i}">${title}</option>`).join("")}</select>`}
const chosen=()=>$("#gameGroup")?.value||"all";
function startDuel(g){const a=shuffle(gamePool(g));duel={a:a.slice(0,Math.min(8,a.length)),i:0,hits:0,pick:null,opts:null};duelQuestion();render()}
function duelQuestion(){if(!duel||duel.i>=duel.a.length)return;const x=duel.a[duel.i],same=pool().filter(y=>y.id!==x.id&&y.g===x.g),rest=pool().filter(y=>y.id!==x.id&&y.g!==x.g);duel.opts=shuffle([x,...shuffle(same).concat(shuffle(rest)).slice(0,3)]);duel.pick=null}
function duelView() {
  if(!duel){
    V.innerHTML=card(copy("","Minigame · active recall"),copy("Quiz","Boss Battle"),`
      <p>${copy("Choose the concept that fits each explanation. See feedback after each answer.","Identify the concept that fits each explanation. Every correct answer reduces the guardian's shield.")}</p>
      ${selectGroup()}<div style="margin-top:14px">${btn(copy("Start quiz","Challenge guardian"),"duelStart","","primary")}</div>`);
    return;
  }
  if(duel.i>=duel.a.length){
    V.innerHTML=card(copy("","Battle complete"),copy("Quiz results",duel.hits===duel.a.length?"Guardian defeated!":"Training complete"),`
      <p class="stat">${duel.hits} / ${duel.a.length} correct</p><p>Missed topics are saved for another review session.</p>
      <div class="row">${btn(copy("Try another quiz","Rematch"),"duelReset","","primary")}${btn("Review missed topics","weak")}</div>`);
    return;
  }
  const topic=duel.a[duel.i],picked=duel.pick!==null;
  const score=simpleWording()?`<p class="small">${duel.hits} correct so far</p>`:`
    <div class="arena"><div class="stat">GUARDIAN SHIELD</div><span class="art art-guardian" role="img" aria-label="Pixel guardian"></span>
    ${meter(pct(duel.a.length-duel.hits,duel.a.length),"Guardian shield")}<p class="small">${duel.hits} successful strikes</p></div>`;
  V.innerHTML=card(copy("",`Boss Battle · Round ${duel.i+1}/${duel.a.length}`),copy(`Question ${duel.i+1} of ${duel.a.length}`,"Guardian of Knowledge"),`
    ${score}<p>Which concept best fits this explanation?</p><div class="callout">${esc(topic.d)}</div>
    <div class="opts">${duel.opts.map(option=>btn(esc(option.t),"duelPick",`data-id="${option.id}" ${picked?"disabled":""}`,
      picked?(option.id===topic.id?"good":option.id===duel.pick?"bad":""):"")).join("")}</div>
    ${picked?`<div class="answer" role="status"><b>${duel.pick===topic.id?copy("Correct.","Correct — shield weakened!"):"The answer is "+esc(topic.t)+"."}</b>
      <p>${esc(topic.l)}</p>${source(topic)}</div>${btn(duel.i===duel.a.length-1?"See results":copy("Next question","Next round →"),"duelNext","","primary")}`:""}`);
}
function startMatch(g){const a=shuffle(gamePool(g)).slice(0,Math.min(4,gamePool(g).length));match={a,left:shuffle(a),right:shuffle(a),sel:null,done:[],tries:0,msg:"Choose a concept, then its definition."};render()}
function matchView(){if(!match){V.innerHTML=card(copy("","Minigame · association"),copy("Matching Practice","Memory Quest"),`<p>Match four concepts with their definitions.</p>${selectGroup()}<div style="margin-top:14px">${btn("Start matching","matchStart","","primary")}</div>`);return}const done=match.done.length===match.a.length;const tile=(x,right)=>`<button type="button" data-act="${right?"matchRight":"matchLeft"}" data-id="${x.id}" ${match.done.includes(x.id)?"disabled":""} class="${match.done.includes(x.id)?"matched":!right&&match.sel===x.id?"selected":""}">${esc(right?x.d:x.t)}</button>`;
V.innerHTML=card(copy("","Memory Quest"),done?copy("All pairs matched","All scrolls restored!"):copy("Match the concepts","Restore the scattered scrolls"),`<div class="row space"><span class="stat">${match.done.length}/${match.a.length} pairs</span><span class="small muted">${match.tries} attempts</span></div><p role="status">${esc(simpleWording()&&match.msg==="Matched! Scroll restored."?"Match found.":match.msg)}</p><div class="match"><div><b>Concepts</b>${match.left.map(x=>`<div style="margin:8px 0">${tile(x,false)}</div>`).join("")}</div><div><b>Meanings</b>${match.right.map(x=>`<div style="margin:8px 0">${tile(x,true)}</div>`).join("")}</div></div><div style="margin-top:14px">${btn(done?"Play another round":"Restart / change topic area","matchReset","","primary")}</div>`)}
function practiceView(){if(!practice){V.innerHTML=card("Writing workshop","Constructive practice",`<p>Practice an English answer. Use hints, compare to the model, and check your own reasoning. No automatic essay grades.</p>${selectGroup()}<div style="margin-top:14px">${btn("Begin writing","practiceStart","","primary")}</div>`);return}const x=practice.a[practice.i];V.innerHTML=card("Writing workshop · "+(practice.i+1)+"/"+practice.a.length,esc(x.t),`${written(x,"practice-"+x.id)}${source(x)}<div class="row space" style="margin-top:15px">${btn("Previous","practiceMove",'data-d="-1" '+(practice.i===0?"disabled":""))}${btn(practice.i===practice.a.length-1?"Finish session":"Next question →","practiceMove",'data-d="1"',"primary")}${btn("Change topic area","practiceReset")}</div>`)}
function examView(){const ex=S.exam;if(!ex){V.innerHTML=card(copy("","Final trial"),"Mock Exam",`<p>Practice six original constructed-response questions, including one from the pre-report reading. Answers stay hidden until submission. This is not an official exam format or grade.</p>${btn(copy("Start exam","Begin final trial"),"examStart","","primary")}`);return}if(!ex.done){const x=get(ex.ids[ex.at]);V.innerHTML=card(copy("Question ","Final trial · ")+(ex.at+1)+"/"+ex.ids.length,"Constructed response",`<p>${esc(x.q)}</p><label for="examDraft">Your response</label><textarea id="examDraft" data-exam="${x.id}">${esc(ex.answers[x.id]||"")}</textarea><p class="small muted">Your draft is saved on this device.</p><div class="row">${btn("Previous","examMove",'data-d="-1" '+(ex.at===0?"disabled":""))}${btn("Next","examMove",'data-d="1" '+(ex.at===ex.ids.length-1?"disabled":""))}${btn(copy("Submit answers","Submit trial"),"examSubmit","","primary")}</div>`);return}
V.innerHTML=card(copy("","Final trial · reflection"),"Review your answers",`<p>Compare each response to the model and self-assess. A blank response is not counted as mastered.</p>${ex.ids.map(id=>{const x=get(id);return `<details><summary>${esc(x.t)}</summary><p><b>${esc(x.q)}</b></p><div class="answer"><b>Your answer</b><p>${esc(ex.answers[id]||"Not answered").replace(/\n/g,"<br>")}</p></div><div class="answer"><b>Model answer</b><p>${esc(x.a)}</p></div>${rubric("exam-"+id)}<div class="row">${btn("Needs practice","rate",`data-id="${id}" data-rating="1"`)}${btn("Confident","rate",`data-id="${id}" data-rating="2"`,"good")}</div>${source(x)}</details>`}).join("")}${btn(copy("New exam","New trial"),"examReset","","primary")}`)
}
function settings(){V.innerHTML=card("Options","Settings & save data",`${shareEdition?"":`<label for="displayView">Layout</label><select id="displayView">
  <option value="forest" ${displayView==="forest"?"selected":""}>Forest</option>
  <option value="minimal" ${displayView==="minimal"?"selected":""}>Minimal</option></select>`}
  ${shareEdition?"":`<div class="checklist"><label><input id="simpleWording" type="checkbox" ${simpleWording()?"checked":""}><span>Use plain reviewer labels</span></label></div>`}
  <label for="font">Reading text size</label><select id="font"><option value="large" ${S.font==="large"?"selected":""}>Large (recommended)</option><option value="xl" ${S.font==="xl"?"selected":""}>Extra large</option><option value="normal" ${S.font==="normal"?"selected":""}>Normal</option></select><label for="lang">Lesson explanation language</label><select id="lang"><option value="both" ${S.lang==="both"?"selected":""}>English + Taglish</option><option value="english" ${S.lang==="english"?"selected":""}>English</option><option value="taglish" ${S.lang==="taglish"?"selected":""}>Taglish</option></select><div class="checklist"><label><input id="optional" type="checkbox" ${S.optional?"checked":""}><span>Show supplementary lessons.</span></label></div><p>${copy("Your progress is saved in this browser.","Progress is stored locally in this browser. No account or server. Existing v1 study progress is not migrated into the new curriculum.")}</p><div class="row">${btn("Toggle light / dark","theme")}${btn("Reset all v2 progress","reset","","bad")}</div>`)}
function sources() {
  V.innerHTML=card("Study Map","Coverage & sources",`
    <h3>Reporting readings</h3>
    <ul>
      <li>Mel Thompson, <em>Ethical Theory</em>, chapters 7–12.</li>
      <li>James and Stuart Rachels, <em>The Elements of Moral Philosophy</em>, chapter 7.</li>
      <li>Joseph R. Des Jardins, <em>Environmental Ethics</em>, chapters 1–2 and chapter 4 as the selected Part II reading. Chapters 3, 5, and 6 are supplementary.</li>
      <li>Wei-Ta Fang et al., <em>The Living Environmental Education</em>, section 6.1. <a href="https://doi.org/10.1007/978-981-19-4234-1_6">Read the chapter and license</a>.</li>
      <li>Hilde Lindemann, <em>An Invitation to Feminist Ethics</em>, chapters 1–6.</li>
      <li>Theodore W. Jennings Jr., <em>An Ethic of Queer Sex: Principles and Improvisations</em>, Part One §§1–2 and the concluding excursus.</li>
    </ul>
    <p>Each lesson cites the pages or sections behind its study explanations. Activities and exam prompts are original practice examples.</p>
    ${btn("← Study Map","nav",'data-to="chapters"')}
  `);
}
function render(){document.body.dataset.screen=mode;header();({home,challenge,progress:progressView,chapters,review,comparison,lesson:lessonView,quick,duel:duelView,match:matchView,practice:practiceView,exam:examView,settings,sources}[mode]||home)()}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;if(b.dataset.mode){query="";go(b.dataset.mode);return}const a=b.dataset.act,id=Number(b.dataset.id),d=Number(b.dataset.d),rate=Number(b.dataset.rating);
switch(a){
case "nav":query="";go(b.dataset.to);break;
case "open":openLesson(id);break;
case "group":
case "journey":selectRegion(Number(b.dataset.g));break;

case "reviewStart":startReview();break;
case "reviewStep":S.review.phase+=d;save();go("review");break;
case "reviewRecall": {
  const topic=get(S.review.topic),check=checkFor(topic),choice=Number(b.dataset.choice);
  if(S.review.answer===null){if(choice===check.answer)correct(topic);else wrong(topic)}
  S.review.answer=choice;
  save();showRecall(check,choice,"reviewRecall");header();
  V.querySelector('[data-act="reviewStep"][data-d="1"]').disabled=false;
  break;
}
case "bridgeRecall":
  S.comparison.answer=Number(b.dataset.choice);
  save();showRecall(bridgeCheck(),S.comparison.answer,"bridgeRecall");
  break;
case "moduleOutline": {$("#module-outline")?.scrollIntoView({block:"start",behavior:"instant"});$("#module-outline")?.querySelector("button")?.focus({preventScroll:true});break;}
case "moduleFinish": {const t=get(id);if(!t)break;const route=trailFor(t),{next}=adjacentLessons(t);for(const part of trailLessons(route)){if(!S.seen[part.id]){S.seen[part.id]=true;award("lesson-"+part.id,10);}}save();if(next)openLesson(next.id);else go("chapters");break;}
case "moduleJump": {
  const section=document.getElementById("concept-"+id);if(!section)break;
  lesson=id;S.last=id;save();section.querySelector("h2").focus({preventScroll:true});section.scrollIntoView({block:"start",behavior:"instant"});break;
}
case "moduleRecall": {
 const t=get(id),check=checkFor(t),choice=Number(b.dataset.choice);if(choice===checkedAnswer(check))break;
 S.drafts[check.key]=check.legacy?["a","b"][choice]:choice;
 if(choice===check.answer)correct(t);else wrong(t);save();showModuleRecall(t);header();break;
}
case "sectionDone": {
 S.seen[id]=true;award("lesson-"+id,10);S.last=id;lesson=id;save();header();b.textContent="Studied ✓";b.disabled=true;
 const item=V.querySelector('[data-act="moduleJump"][data-id="'+id+'"]');if(item&&!item.parentElement.querySelector(".section-done"))item.insertAdjacentHTML("afterend",' <span class="section-done">✓</span>');
 break;
}
case "recall": {
  const topic = get(lesson);
  const check = checkFor(topic);
  const choice = Number(b.dataset.choice);
  if (choice === checkedAnswer(check)) break;
  S.drafts[check.key] = check.legacy ? ["a","b"][choice] : choice;
  if (choice === check.answer) correct(topic);
  else wrong(topic);
  showRecall(check);
  header();
  break;
}
case "finish": {
  const topic=get(id),{next}=adjacentLessons(topic);
  S.seen[id]=true;award("lesson-"+id,10);save();
  if(next)openLesson(next.id);
  else go("chapters");
  break;
}
case "weak":practice={a:shuffle(weak().length?weak():pool()),i:0};go("practice");break;
case "rate":S.stars[id]=rate;if(rate===2)award("writing-"+id,5);save();header();b.parentElement.querySelectorAll("button").forEach(k=>k.classList.toggle("selected",k===b));if($("#rated-"+id))$("#rated-"+id).textContent=rate===2?"Marked confident.":"Added to review queue.";break;
case "duelStart":startDuel(chosen());break;
case "duelPick":if(duel.pick===null){duel.pick=id;const x=duel.a[duel.i];if(id===x.id){duel.hits++;correct(x)}else wrong(x);render()}break;
case "duelNext":duel.i++;duelQuestion();render();break;
case "duelReset":duel=null;render();break;
case "matchStart":startMatch(chosen());break;
case "matchLeft":match.sel=id;match.msg="Choose the matching meaning.";render();break;
case "matchRight":if(match.sel===null){match.msg="Choose a concept first.";render();break}match.tries++;if(match.sel===id){match.done.push(id);match.msg="Matched! Scroll restored.";correct(get(id));match.sel=null}else{wrong(get(match.sel));match.msg="Not a match. Try another meaning."}render();break;
case "matchReset":match=null;render();break;
case "practiceStart":practice={a:shuffle(gamePool(chosen())),i:0};render();break;
case "practiceMove":if(practice.i+d>=practice.a.length){practice=null}else practice.i=Math.max(0,practice.i+d);render();break;
case "practiceReset":practice=null;render();break;
case "examStart":S.exam={ids:[shuffle(window.LORE_PRE_REPORT)[0].id,...[1,2,3,4,5].map(g=>shuffle(pool().filter(x=>x.g===g&&!x.optional))[0].id)],at:0,answers:{},done:false};save();render();break;
case "examMove":S.exam.at=Math.min(S.exam.ids.length-1,Math.max(0,S.exam.at+d));save();render();break;
case "examSubmit":if(confirm(copy("Submit your answers and show the samples?","Submit the trial and reveal model answers?"))){S.exam.done=true;save();render()}break;
case "examReset":if(confirm("Replace the current exam?")){S.exam=null;save();render()}break;
case "theme":S.light=!S.light;save();header();break;
case "reset":if(confirm("Clear all Lorehaven Ethics v2 progress and drafts on this device?")){S={...JSON.parse(JSON.stringify(base)),displayView,simpleWording:S.simpleWording};duel=match=practice=null;group=0;trailIndex=-1;save();go("home")}break;
}
});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="quicksearch"){query=t.value;$("#quicklist").innerHTML=quickList()}if(t.dataset.draft){S.drafts[t.dataset.draft]=t.value;save()}if(t.dataset.exam&&S.exam){S.exam.answers[t.dataset.exam]=t.value;save()}});
function changeDisplayView(value) {
  displayView=value;
  S.displayView=value;
  if(location.protocol==="https:"||location.protocol==="http:"){
    const url=new URL(location.href);
    url.searchParams.set("view",value);
    history.replaceState(history.state,"",url);
  }
  save();
  header();
}
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.rubric){S.drafts["rubric-"+t.dataset.rubric]=t.checked;save()}if(t.id==="displayView"){changeDisplayView(t.value);settings();$("#displayView").focus()}if(t.id==="simpleWording"){S.simpleWording=t.checked;save();header();settings();$("#simpleWording").focus()}if(t.id==="font"){S.font=t.value;save();header()}if(t.id==="lang"){S.lang=t.value;save()}if(t.id==="optional"){S.optional=t.checked;duel=match=practice=null;if(!S.optional&&get(S.last)?.optional)S.last=pool()[0].id;if(!S.optional&&(get(S.review?.topic)?.optional||get(S.review?.example)?.optional))S.review=null;save();header()}});
if(!D.length){V.textContent="Lesson data could not load. Reload the page.";return}render();
})();
