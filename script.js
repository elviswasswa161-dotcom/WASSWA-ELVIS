
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const menu=$(".menu"),links=$(".links"); if(menu)menu.onclick=()=>links.classList.toggle("open");
$$(".links a").forEach(a=>a.onclick=()=>links?.classList.remove("open"));
const year=$("#year"); if(year)year.textContent=new Date().getFullYear();

function toast(msg){let t=$("#toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t)}t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3000)}

$$(".counter").forEach(el=>{let target=+el.dataset.target||0,n=0;let run=()=>{n=Math.min(target,n+Math.max(1,Math.ceil(target/35)));el.textContent=n+"+";if(n<target)requestAnimationFrame(run)};run()});

const resources=[
{t:"ICT Fundamentals Learner Notes",type:"book",i:"📘",f:"resources/ICT_Fundamentals_Notes.pdf",d:"Computer systems, hardware, software, files, internet and practical ICT foundations."},
{t:"Computer Studies Past Paper 2025",type:"past-paper",i:"📝",f:"resources/Computer_Studies_Past_Paper_2025.pdf",d:"Practice questions for application, explanation and structured problem solving."},
{t:"ICT Skills Test 01",type:"test",i:"✅",f:"resources/ICT_Skills_Test_01.pdf",d:"A short competence-focused practice test for foundational ICT skills."},
{t:"Digital Literacy & Online Safety",type:"book",i:"🔐",f:"resources/Digital_Literacy_Notes.pdf",d:"Digital citizenship, privacy, passwords, phishing and responsible online behaviour."},
{t:"Web Design Past Paper 2024",type:"past-paper",i:"🌐",f:"resources/Web_Design_Past_Paper_2024.pdf",d:"HTML, CSS, forms, responsive design and basic JavaScript practice."},
{t:"Programming Fundamentals Test 01",type:"test",i:"💻",f:"resources/Programming_Test_01.pdf",d:"Variables, decisions, loops, functions and problem-solving tasks."}
];
const rg=$("#resourceGrid");
function render(){if(!rg)return;let q=($("#search")?.value||"").toLowerCase(),typ=$(".filter.active")?.dataset.type||"all";let arr=resources.filter(r=>(typ==="all"||r.type===typ)&&(r.t+r.d).toLowerCase().includes(q));rg.innerHTML=arr.map(r=>`<article class="resource"><div class="cover">${r.i}</div><div class="resource-body"><span class="tag">${r.type.replace("-"," ")}</span><h3>${r.t}</h3><p>${r.d}</p><div class="resource-actions"><button class="btn primary preview" data-f="${r.f}" data-t="${r.t}">Preview</button><a class="btn outline" href="${r.f}" download>Download</a></div></div></article>`).join("");$("#empty")&&($("#empty").style.display=arr.length?"none":"block");$$(".preview").forEach(b=>b.onclick=()=>preview(b.dataset.f,b.dataset.t))}
$$(".filter").forEach(b=>b.onclick=()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");render()});$("#search")?.addEventListener("input",render);render();
function preview(f,t){$("#modalTitle").textContent=t;$("#frame").src=f;$("#modal").classList.add("show")}$("#close")?.addEventListener("click",()=>{$("#modal").classList.remove("show");$("#frame").src=""});

const contact=$("#contactForm");contact?.addEventListener("submit",async e=>{e.preventDefault();let box=$("#notice"),btn=$("#submitButton");box.style.display="block";box.style.background="#eef6ff";box.style.color="#0b3d91";box.textContent="Sending your enquiry...";if(btn){btn.disabled=true;btn.textContent="⏳ Sending..."}try{const res=await fetch(contact.action||"contact.php",{method:"POST",body:new FormData(contact),headers:{"Accept":"application/json"}});const data=await res.json();if(data.success){box.style.background="#eafff4";box.style.color="#087a5a";box.textContent="✅ Your message has been sent successfully to ICT ROOM. Thank you for contacting us!";contact.reset()}else{box.style.background="#fff1f2";box.style.color="#b42318";box.textContent="❌ "+(data.message||"Unable to send your message.")} }catch(err){box.style.background="#fff1f2";box.style.color="#b42318";box.textContent="❌ The server could not be reached. Please email elviswasswa161@gmail.com directly."}finally{if(btn){btn.disabled=false;btn.textContent="📨 Send Enquiry"}}});

const rubric=$("#rubric");
function buildRubric(){if(!rubric)return;let rows=["Relevance of ICT tool","Accuracy of description","Application in scenario","Problem-solving / decision-making","Communication and recommendation"];rubric.innerHTML=rows.map((r,i)=>`<div class="rubric-row"><span>${r}</span><select class="scoreSel"><option value="1">1 — Emerging</option><option value="2">2 — Developing</option><option value="3">3 — Competent</option><option value="4">4 — Highly competent</option></select></div>`).join("")}
buildRubric();
$("#calcScore")?.addEventListener("click",()=>{let total=[...$$(".scoreSel")].reduce((s,x)=>s+ +x.value,0),max=$$(".scoreSel").length*4;$("#scoreOut").textContent=`Competence score: ${total}/${max} (${Math.round(total/max*100)}%). Use the evidence and learner response to provide feedback and a next step.`;$("#scoreOut").style.display="block"});
$("#assessmentForm")?.addEventListener("submit",e=>{e.preventDefault();toast("Assessment planning note prepared. Review the rubric and learner evidence before final judgement.");});

$("#newsSearch")?.addEventListener("input",e=>{$$(".news-card").forEach(c=>c.style.display=c.textContent.toLowerCase().includes(e.target.value.toLowerCase())?"":"none")});
