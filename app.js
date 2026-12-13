const STORAGE_KEY="demo-recovery-workflow-v1";
const statusLabels={new:"New recovery",outreach:"Outreach sent",awaiting:"Awaiting response",interested:"High intent",followup:"Follow-up",recovered:"Recovered",unqualified:"Unqualified"};
const triggerLabels={cancelled:"Demo cancelled",no_show:"No-show",rep_cancelled:"Rep cancelled",prospect_cancelled:"Prospect cancelled"};
const $=id=>document.getElementById(id);
const sampleLeads=[
{id:"sample-1",name:"Jordan Lee",company:"Northstar Labs",email:"jordan@northstar.example",trigger:"no_show",source:"Demo form",owner:"Maya Cohen",status:"interested",nextAction:"Call to confirm a new time",notes:"Replied positively to the recovery email.",createdAt:new Date().toISOString()},
{id:"sample-2",name:"Sam Rivera",company:"Fieldnote",email:"sam@fieldnote.example",trigger:"prospect_cancelled",source:"Trial signup",owner:"Unassigned",status:"awaiting",nextAction:"Wait for reply; follow up per cadence",notes:"Prospect cancelled due to scheduling conflict.",createdAt:new Date().toISOString()},
{id:"sample-3",name:"Taylor Kim",company:"Brightpath",email:"taylor@brightpath.example",trigger:"rep_cancelled",source:"Facebook / NFC",owner:"Noah Levi",status:"recovered",nextAction:"Attend rescheduled demo",notes:"Replacement demo booked.",createdAt:new Date().toISOString()}];
let leads=loadLeads();
function loadLeads(){try{const saved=localStorage.getItem(STORAGE_KEY);return saved?JSON.parse(saved):sampleLeads}catch{return sampleLeads}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(leads));render()}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
const open=leads.filter(l=>!["recovered","unqualified"].includes(l.status)).length,recovered=leads.filter(l=>l.status==="recovered").length;
$("metricOpen").textContent=open;$("metricIntent").textContent=leads.filter(l=>l.status==="interested").length;$("metricRecovered").textContent=recovered;$("metricRate").textContent=(leads.length?Math.round(recovered/leads.length*100):0)+"%";
const q=$("searchInput").value.toLowerCase(),s=$("statusFilter").value,t=$("sourceFilter").value;
const rows=leads.filter(l=>(s==="all"||l.status===s)&&(t==="all"||l.trigger===t)&&[l.name,l.company,l.email,l.owner].join(" ").toLowerCase().includes(q));
$("leadCount").textContent=rows.length+" lead"+(rows.length===1?"":"s");
$("leadRows").innerHTML=rows.map(l=>`<tr><td><div class="lead-name">${esc(l.name)}</div><div class="lead-company">${esc(l.company||l.email||"No company")}</div></td><td><span class="trigger-tag">${triggerLabels[l.trigger]||"Other"}</span></td><td><span class="status-tag status-${l.status}">${statusLabels[l.status]}</span></td><td class="owner">${esc(l.owner||"Unassigned")}</td><td class="next-action">${esc(l.nextAction||"No action set")}</td><td><button class="row-action" data-open="${esc(l.id)}">View →</button></td></tr>`).join("");
$("emptyState").hidden=rows.length!==0;
}
function openForm(lead){
$("leadForm").reset();$("leadId").value=lead?.id||"";$("dialogTitle").textContent=lead?"Edit lead":"Add a lead";
for(const k of ["name","company","email","trigger","source","owner","nextAction","notes"])$(k).value=lead?.[k]||({owner:"Unassigned",nextAction:"Send recovery email"}[k]||"");
$("leadDialog").showModal();
}
function openDetail(id){
const l=leads.find(x=>x.id===id);if(!l)return;
$("detailContent").innerHTML=`<button class="icon-button detail-close" id="detailClose" aria-label="Close">×</button><p class="eyebrow">LEAD RECOVERY RECORD</p><h2>${esc(l.name)}</h2><p class="detail-meta">${esc(l.company||"No company")} · ${esc(l.email||"No email")}</p><div class="detail-section"><h3>Trigger & source</h3><p>${triggerLabels[l.trigger]} · ${esc(l.source)}</p></div><div class="detail-section"><h3>Current status</h3><p>${statusLabels[l.status]}</p></div><div class="detail-section"><h3>Owner & next action</h3><p>${esc(l.owner||"Unassigned")} · ${esc(l.nextAction||"No action set")}</p></div><div class="detail-section"><h3>Notes</h3><p>${esc(l.notes||"No notes yet.")}</p></div><div class="detail-actions"><select id="detailStatus" aria-label="Change lead status">${Object.entries(statusLabels).map(([v,t])=>`<option value="${v}" ${l.status===v?"selected":""}>${t}</option>`).join("")}</select><button class="button button-primary" id="saveStatus">Update status</button><button class="button button-quiet" id="editLead">Edit details</button></div>`;
$("detailDialog").showModal();$("detailClose").onclick=()=>$("detailDialog").close();
$("saveStatus").onclick=()=>{l.status=$("detailStatus").value;if(l.status==="recovered")l.nextAction="Attend rescheduled demo";if(l.status==="unqualified")l.nextAction="Closed — record reason";save();$("detailDialog").close()};
$("editLead").onclick=()=>{$("detailDialog").close();openForm(l)};
}
$("addLeadBtn").onclick=()=>openForm();
$("closeDialog").onclick=$("cancelDialog").onclick=()=>$("leadDialog").close();
$("leadForm").onsubmit=e=>{
e.preventDefault();const id=$("leadId").value,old=leads.find(l=>l.id===id);
const record={id:id||(crypto.randomUUID?.()||String(Date.now())),name:$("name").value.trim(),company:$("company").value.trim(),email:$("email").value.trim(),trigger:$("trigger").value,source:$("source").value,owner:$("owner").value.trim()||"Unassigned",nextAction:$("nextAction").value.trim(),notes:$("notes").value.trim(),status:old?.status||"new",createdAt:old?.createdAt||new Date().toISOString()};
if(!record.name)return;if(id)leads=leads.map(l=>l.id===id?record:l);else leads.unshift(record);save();$("leadDialog").close();
};
$("leadRows").onclick=e=>{const b=e.target.closest("[data-open]");if(b)openDetail(b.dataset.open)};
$("searchInput").oninput=render;$("statusFilter").onchange=render;$("sourceFilter").onchange=render;
$("exportBtn").onclick=()=>{const cols=["name","company","email","trigger","source","status","owner","nextAction","notes","createdAt"];const csv=[cols.join(","),...leads.map(l=>cols.map(k=>'"'+String(l[k]??"").replace(/"/g,'""')+'"').join(","))].join("\n");const url=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="demo-recovery-leads.csv";a.click();URL.revokeObjectURL(url)};
render();
