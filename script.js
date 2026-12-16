// Communications Analytics Dashboard
// Demo figures are illustrative. Replace them with verified park data.

const sample = {
  platforms: [
    {name:"Instagram",reach:8500,likes:980,comments:240,shares:310},
    {name:"Facebook",reach:6200,likes:720,comments:190,shares:260},
    {name:"YouTube",reach:5100,likes:560,comments:145,shares:180},
    {name:"Website",reach:3600,likes:210,comments:55,shares:90},
    {name:"Other",reach:2000,likes:190,comments:60,shares:100}
  ],
  monthly: [
    {month:"Jul",reach:2800},{month:"Aug",reach:3400},{month:"Sep",reach:3900},
    {month:"Oct",reach:4200},{month:"Nov",reach:5100},{month:"Dec",reach:6000}
  ],
  campaigns: [
    {name:"Wildlife Awareness",channel:"Instagram",date:"2026-07-10",reach:4200,engagement:620},
    {name:"Conservation Week",channel:"Facebook",date:"2026-08-14",reach:3800,engagement:540},
    {name:"Visitor Guidelines",channel:"Website",date:"2026-09-05",reach:2100,engagement:180},
    {name:"Animal Care Stories",channel:"YouTube",date:"2026-09-22",reach:5100,engagement:730},
    {name:"Plastic-Free Park",channel:"Instagram",date:"2026-10-12",reach:4600,engagement:690},
    {name:"School Outreach",channel:"Facebook",date:"2026-11-02",reach:3000,engagement:410},
    {name:"Nature Education",channel:"YouTube",date:"2026-11-19",reach:2600,engagement:390}
  ],
  feedback: [
    {date:"2026-12-02",topic:"Information boards",sentiment:"Positive",comment:"Information boards were useful and easy to understand."},
    {date:"2026-12-03",topic:"Announcements",sentiment:"Neutral",comment:"More details about visitor activities would be helpful."},
    {date:"2026-12-04",topic:"Social media updates",sentiment:"Positive",comment:"Online updates helped us plan the visit."},
    {date:"2026-12-05",topic:"Signage",sentiment:"Negative",comment:"Some directions could be clearer."},
    {date:"2026-12-06",topic:"Staff communication",sentiment:"Positive",comment:"Staff were helpful when we asked questions."}
  ],
  topics:[{name:"Information and signage",value:34},{name:"Staff communication",value:27},{name:"Online updates",value:22},{name:"Announcements",value:17}]
};
let data = structuredClone(sample);
let charts = {};
const $ = id => document.getElementById(id);
const fmt = n => Number(n||0).toLocaleString("en-IN");
const sum = (arr,key) => arr.reduce((a,x)=>a+Number(x[key]||0),0);
const engagement = p => Number(p.likes||0)+Number(p.comments||0)+Number(p.shares||0);
const palette = ["#3478ee","#8065d8","#20ad83","#f0a34b","#8aa0b9"];

function showToast(message){
  const t=$("toast"); t.textContent=message; t.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>t.classList.remove("show"),2800);
}
function chart(id,type,labels,datasets,extra={}){
  if(charts[id]) charts[id].destroy();
  const ctx=$(id); if(!ctx)return;
  charts[id]=new Chart(ctx,{type,data:{labels,datasets},options:{
    responsive:true,maintainAspectRatio:false,
    plugins:{legend:{display:extra.legend||false,position:"bottom",labels:{usePointStyle:true,boxWidth:7,padding:16,font:{family:"Inter",size:10}}}},
    scales:type==="doughnut"?{}:{x:{grid:{display:false},ticks:{color:"#8a98aa",font:{size:10}}},y:{beginAtZero:true,grid:{color:"#eef2f7"},ticks:{color:"#8a98aa",font:{size:10}}}},
    ...extra.options
  }});
}
function render(){
  const totalReach=sum(data.platforms,"reach"), totalEng=data.platforms.reduce((a,p)=>a+engagement(p),0);
  const totalFeedback=data.feedback.length;
  $("totalReach").textContent=fmt(totalReach); $("totalEngagement").textContent=fmt(totalEng);
  $("campaignCount").textContent=fmt(data.campaigns.length); $("feedbackCount").textContent=fmt(totalFeedback);
  $("socialReach").textContent=fmt(totalReach); $("socialEngagement").textContent=fmt(totalEng);
  $("engagementRate").textContent=totalReach?((totalEng/totalReach)*100).toFixed(1)+"%":"0%";
  $("campaignTotal").textContent=fmt(data.campaigns.length);
  $("campaignReach").textContent=fmt(sum(data.campaigns,"reach"));
  $("campaignAvg").textContent=fmt(data.campaigns.length?Math.round(sum(data.campaigns,"engagement")/data.campaigns.length):0);
  $("feedbackTotal").textContent=fmt(totalFeedback);
  const pos=data.feedback.filter(f=>f.sentiment.toLowerCase()==="positive").length;
  const neg=data.feedback.filter(f=>f.sentiment.toLowerCase()==="negative").length;
  $("positiveFeedback").textContent=totalFeedback?Math.round(pos/totalFeedback*100)+"%":"0%";
  $("attentionFeedback").textContent=totalFeedback?Math.round(neg/totalFeedback*100)+"%":"0%";

  chart("reachChart","line",data.monthly.map(x=>x.month),[{label:"Reach",data:data.monthly.map(x=>x.reach),borderColor:"#3478ee",backgroundColor:"rgba(52,120,238,.12)",fill:true,tension:.35,pointRadius:3}]);
  chart("platformChart","doughnut",data.platforms.map(p=>p.name),[{data:data.platforms.map(p=>p.reach),backgroundColor:palette,borderWidth:0,hoverOffset:5}],{legend:false,options:{cutout:"68%"}});
  $("platformLegend").innerHTML=data.platforms.map((p,i)=>`<div class="legend-item"><i class="legend-dot" style="background:${palette[i%palette.length]}"></i>${escapeHTML(p.name)} <b>${fmt(p.reach)}</b></div>`).join("");
  chart("engagementChart","bar",data.platforms.map(p=>p.name),[{label:"Engagement",data:data.platforms.map(engagement),backgroundColor:"#7b9ff2",borderRadius:5}]);
  const sentiment=["Positive","Neutral","Negative"], colors=["#20ad83","#f0a34b","#e56d68"];
  $("sentimentBars").innerHTML=sentiment.map((s,i)=>{let n=data.feedback.filter(f=>f.sentiment.toLowerCase()===s.toLowerCase()).length;let pct=totalFeedback?Math.round(n/totalFeedback*100):0;return `<div class="sentiment-row"><div class="sentiment-head"><span>${s}</span><span>${pct}%</span></div><div class="bar-bg"><div class="bar-fill" style="width:${pct}%;background:${colors[i]}"></div></div></div>`}).join("");
  chart("channelChart","bar",data.platforms.map(p=>p.name),[
    {label:"Reach",data:data.platforms.map(p=>p.reach),backgroundColor:"#3478ee",borderRadius:4},
    {label:"Engagement",data:data.platforms.map(engagement),backgroundColor:"#91b5fb",borderRadius:4}
  ],{legend:true});
  $("platformTable").innerHTML=data.platforms.map(p=>`<tr><td><b>${escapeHTML(p.name)}</b></td><td>${fmt(p.reach)}</td><td>${fmt(p.likes)}</td><td>${fmt(p.comments)}</td><td>${fmt(p.shares)}</td><td>${fmt(engagement(p))}</td></tr>`).join("");
  chart("campaignChart","bar",data.campaigns.map(c=>c.name),[{label:"Reach",data:data.campaigns.map(c=>c.reach),backgroundColor:"#4b8df8",borderRadius:5}],{options:{indexAxis:"y",scales:{x:{beginAtZero:true,grid:{color:"#eef2f7"}},y:{grid:{display:false}}}}});
  $("campaignTable").innerHTML=data.campaigns.map(c=>`<tr><td><b>${escapeHTML(c.name)}</b></td><td><span class="platform-pill">${escapeHTML(c.channel)}</span></td><td>${escapeHTML(c.date)}</td><td>${fmt(c.reach)}</td><td>${fmt(c.engagement)}</td></tr>`).join("");
  chart("feedbackChart","doughnut",sentiment,[{data:sentiment.map(s=>data.feedback.filter(f=>f.sentiment.toLowerCase()===s.toLowerCase()).length),backgroundColor:colors,borderWidth:0}],{legend:true,options:{cutout:"65%"}});
  $("topicList").innerHTML=data.topics.map(t=>`<div><div class="topic-head"><b>${escapeHTML(t.name)}</b><span>${t.value}%</span></div><div class="bar-bg"><div class="bar-fill" style="width:${t.value}%;background:#4b8df8"></div></div></div>`).join("");
  $("feedbackTable").innerHTML=data.feedback.map(f=>`<tr><td>${escapeHTML(f.date)}</td><td>${escapeHTML(f.topic)}</td><td><span class="sentiment-pill ${f.sentiment.toLowerCase()}">${escapeHTML(f.sentiment)}</span></td><td>${escapeHTML(f.comment)}</td></tr>`).join("");
  $("reportSummary").innerHTML=[["Total reach",fmt(totalReach)],["Engagement",fmt(totalEng)],["Campaigns",fmt(data.campaigns.length)],["Feedback responses",fmt(totalFeedback)]].map(x=>`<div class="report-stat"><span>${x[0]}</span><strong>${x[1]}</strong></div>`).join("");
}
function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function switchSection(name){
  document.querySelectorAll(".page-section").forEach(s=>s.classList.toggle("active",s.id===name));
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.section===name));
  $("crumb").textContent=({overview:"Overview",social:"Social Media",campaigns:"Campaigns",feedback:"Visitor Feedback",reports:"Reports"})[name];
  $("sidebar").classList.remove("open");
}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>switchSection(b.dataset.section)));
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("dismissNotice").addEventListener("click",()=>document.querySelector(".notice").remove());
$("uploadTop").addEventListener("click",()=>$("csvInput").click());
$("csvInput").addEventListener("change",async e=>{
  const file=e.target.files[0]; if(!file)return;
  try{const text=await file.text();const rows=parseCSV(text);loadCSV(rows);showToast("CSV data loaded successfully.");}
  catch(err){showToast("Could not read CSV: "+err.message);}
  e.target.value="";
});
function parseCSV(text){
  const lines=text.replace(/^\uFEFF/,"").trim().split(/\r?\n/); if(lines.length<2)throw Error("The file has no data rows.");
  const parseLine=line=>{let out=[],v="",q=false;for(let i=0;i<line.length;i++){let c=line[i];if(c==='"'&&line[i+1]==='"'&&q){v+='"';i++;}else if(c==='"')q=!q;else if(c===","&&!q){out.push(v.trim());v="";}else v+=c;}out.push(v.trim());return out;};
  const headers=parseLine(lines[0]).map(h=>h.toLowerCase().replace(/[^a-z0-9]/g,""));
  return lines.slice(1).filter(x=>x.trim()).map(line=>{const vals=parseLine(line),o={};headers.forEach((h,i)=>o[h]=vals[i]??"");return o;});
}
function num(row,keys){for(const k of keys){const v=Number(String(row[k]??"").replace(/,/g,""));if(Number.isFinite(v)&&row[k]!=="")return v;}return 0;}
function loadCSV(rows){
  // Accepted columns for platform file: platform, reach, likes, comments, shares.
  const platformRows=rows.filter(r=>r.platform);
  if(!platformRows.length)throw Error("Add a platform column. See sample-data.csv.");
  const grouped={};
  platformRows.forEach(r=>{const name=r.platform||"Other";if(!grouped[name])grouped[name]={name,reach:0,likes:0,comments:0,shares:0};grouped[name].reach+=num(r,["reach"]);grouped[name].likes+=num(r,["likes"]);grouped[name].comments+=num(r,["comments"]);grouped[name].shares+=num(r,["shares"]);});
  data.platforms=Object.values(grouped);
  const campaignRows=rows.filter(r=>r.campaign||r.campaignname);
  if(campaignRows.length)data.campaigns=campaignRows.map(r=>({name:r.campaign||r.campaignname,channel:r.channel||r.platform||"Other",date:r.date||"",reach:num(r,["reach"]),engagement:num(r,["engagement"])}));
  const feedbackRows=rows.filter(r=>r.sentiment||r.feedback);
  if(feedbackRows.length)data.feedback=feedbackRows.map(r=>({date:r.date||"",topic:r.topic||"General",sentiment:normalSentiment(r.sentiment),comment:r.feedback||r.comment||""}));
  data.monthly=[{month:"Uploaded",reach:sum(data.platforms,"reach")}];
  render();
}
function normalSentiment(s){s=String(s||"Neutral").toLowerCase();return s.startsWith("pos")?"Positive":s.startsWith("neg")?"Negative":"Neutral";}
function downloadCSV(filename,rows){
  if(!rows.length){showToast("No records available to export.");return;}
  const keys=Object.keys(rows[0]);const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
  const csv=[keys.map(quote).join(","),...rows.map(r=>keys.map(k=>quote(r[k])).join(","))].join("\n");
  const a=document.createElement("a"),url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
}
$("exportBtn").addEventListener("click",()=>downloadCSV("communications-platform-data.csv",data.platforms));
$("socialExport").addEventListener("click",()=>downloadCSV("social-media-summary.csv",data.platforms.map(p=>({...p,engagement:engagement(p)}))));
$("campaignExport").addEventListener("click",()=>downloadCSV("campaign-performance.csv",data.campaigns));
$("feedbackExport").addEventListener("click",()=>downloadCSV("visitor-feedback.csv",data.feedback));
$("printReport").addEventListener("click",()=>window.print());
$("periodFilter").addEventListener("change",()=>showToast("Date filter is a prototype control. Use date columns in your source data for a date-specific report."));
render();
