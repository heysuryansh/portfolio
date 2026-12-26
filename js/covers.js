/* Coded case covers. Each is HTML and CSS, not an image, so it stays sharp at any
   size and follows the light/dark theme. Each carries one looping moment that runs
   only while the cover is on screen, and not at all under reduced motion. */
(function(){
var $=function(r,s){return r.querySelector(s)},$$=function(r,s){return [].slice.call(r.querySelectorAll(s))};

/* ---------- small builders ---------- */
function row(id,t,loc,sev,sc,st,c,lit){
 var cls=sev==='High'?'':sev==='Medium'?' md':' lo';
 return '<tr'+(lit?' class="lit"':'')+'><td>'+id+'</td><td>'+t+'<em>'+loc+'</em></td>'
 +'<td><span class="sev'+cls+'" style="--c:'+sc+'"><i><b></b><b></b><b></b></i>'+sev+'</span></td>'
 +'<td><span class="pill" style="--c:'+c+'">'+st+'</span></td></tr>';}
function sc(k,t,s,on){return '<div class="scene'+(on?' on':'')+'"><span class="k">'+k+'</span>'
 +'<span class="th"></span><span class="t">'+t+'</span><span class="s">'+s+'</span></div>';}
function fr(lab,val,two){return '<div class="frow"><div class="flab">'+lab+'</div>'
 +'<div class="fld">'+val+'</div></div>';}
function drow(no,t,sub,bdg,live){return '<div class="drow hid"><span class="no">'+no+'</span>'
 +'<span class="tx">'+t+'<em>'+sub+'</em></span><span class="bdg'+(live?' live':'')+'">'+bdg+'</span></div>';}

var C={};

/* 01 */
C['coolcom']={a:'#1fcbf0',at:'#232323',tag:'Coolcom',meta:'Personal project / Brand kit / Design system',n:'01 / 10',
h:'From a speech bubble to a working button',
s:'<div class="cool"><svg class="cool-d" viewBox="0 0 480 240"><circle cx="12" cy="12" r="4.2"/><circle cx="36" cy="12" r="3.9"/><circle cx="60" cy="12" r="3.6"/><circle cx="84" cy="12" r="3.3"/><circle cx="108" cy="12" r="3.0"/><circle cx="132" cy="12" r="2.6"/><circle cx="156" cy="12" r="2.3"/><circle cx="180" cy="12" r="2.0"/><circle cx="204" cy="12" r="1.7"/><circle cx="228" cy="12" r="1.4"/><circle cx="252" cy="12" r="1.0"/><circle cx="276" cy="12" r="0.7"/><circle cx="12" cy="36" r="4.7"/><circle cx="36" cy="36" r="4.4"/><circle cx="60" cy="36" r="4.1"/><circle cx="84" cy="36" r="3.8"/><circle cx="108" cy="36" r="3.4"/><circle cx="132" cy="36" r="3.1"/><circle cx="156" cy="36" r="2.8"/><circle cx="180" cy="36" r="2.5"/><circle cx="204" cy="36" r="2.1"/><circle cx="228" cy="36" r="1.8"/><circle cx="252" cy="36" r="1.5"/><circle cx="276" cy="36" r="1.2"/><circle cx="300" cy="36" r="0.9"/><circle cx="12" cy="60" r="5.2"/><circle cx="36" cy="60" r="4.9"/><circle cx="60" cy="60" r="4.6"/><circle cx="84" cy="60" r="4.2"/><circle cx="108" cy="60" r="3.9"/><circle cx="132" cy="60" r="3.6"/><circle cx="156" cy="60" r="3.3"/><circle cx="180" cy="60" r="2.9"/><circle cx="204" cy="60" r="2.6"/><circle cx="228" cy="60" r="2.3"/><circle cx="252" cy="60" r="2.0"/><circle cx="276" cy="60" r="1.7"/><circle cx="300" cy="60" r="1.3"/><circle cx="324" cy="60" r="1.0"/><circle cx="12" cy="84" r="5.7"/><circle cx="36" cy="84" r="5.3"/><circle cx="60" cy="84" r="5.0"/><circle cx="84" cy="84" r="4.7"/><circle cx="108" cy="84" r="4.4"/><circle cx="132" cy="84" r="4.1"/><circle cx="156" cy="84" r="3.7"/><circle cx="180" cy="84" r="3.4"/><circle cx="204" cy="84" r="3.1"/><circle cx="228" cy="84" r="2.8"/><circle cx="252" cy="84" r="2.4"/><circle cx="276" cy="84" r="2.1"/><circle cx="300" cy="84" r="1.8"/><circle cx="324" cy="84" r="1.5"/><circle cx="348" cy="84" r="1.2"/><circle cx="372" cy="84" r="0.8"/><circle cx="12" cy="108" r="6.1"/><circle cx="36" cy="108" r="5.8"/><circle cx="60" cy="108" r="5.5"/><circle cx="84" cy="108" r="5.2"/><circle cx="108" cy="108" r="4.9"/><circle cx="132" cy="108" r="4.5"/><circle cx="156" cy="108" r="4.2"/><circle cx="180" cy="108" r="3.9"/><circle cx="204" cy="108" r="3.6"/><circle cx="228" cy="108" r="3.2"/><circle cx="252" cy="108" r="2.9"/><circle cx="276" cy="108" r="2.6"/><circle cx="300" cy="108" r="2.3"/><circle cx="324" cy="108" r="2.0"/><circle cx="348" cy="108" r="1.6"/><circle cx="372" cy="108" r="1.3"/><circle cx="396" cy="108" r="1.0"/><circle cx="12" cy="132" r="6.6"/><circle cx="36" cy="132" r="6.3"/><circle cx="60" cy="132" r="6.0"/><circle cx="84" cy="132" r="5.6"/><circle cx="108" cy="132" r="5.3"/><circle cx="132" cy="132" r="5.0"/><circle cx="156" cy="132" r="4.7"/><circle cx="180" cy="132" r="4.4"/><circle cx="204" cy="132" r="4.0"/><circle cx="228" cy="132" r="3.7"/><circle cx="252" cy="132" r="3.4"/><circle cx="276" cy="132" r="3.1"/><circle cx="300" cy="132" r="2.7"/><circle cx="324" cy="132" r="2.4"/><circle cx="348" cy="132" r="2.1"/><circle cx="372" cy="132" r="1.8"/><circle cx="396" cy="132" r="1.5"/><circle cx="420" cy="132" r="1.1"/><circle cx="444" cy="132" r="0.8"/><circle cx="12" cy="156" r="7.1"/><circle cx="36" cy="156" r="6.8"/><circle cx="60" cy="156" r="6.4"/><circle cx="84" cy="156" r="6.1"/><circle cx="108" cy="156" r="5.8"/><circle cx="132" cy="156" r="5.5"/><circle cx="156" cy="156" r="5.2"/><circle cx="180" cy="156" r="4.8"/><circle cx="204" cy="156" r="4.5"/><circle cx="228" cy="156" r="4.2"/><circle cx="252" cy="156" r="3.9"/><circle cx="276" cy="156" r="3.5"/><circle cx="300" cy="156" r="3.2"/><circle cx="324" cy="156" r="2.9"/><circle cx="348" cy="156" r="2.6"/><circle cx="372" cy="156" r="2.3"/><circle cx="396" cy="156" r="1.9"/><circle cx="420" cy="156" r="1.6"/><circle cx="444" cy="156" r="1.3"/><circle cx="468" cy="156" r="1.0"/><circle cx="12" cy="180" r="7.6"/><circle cx="36" cy="180" r="7.2"/><circle cx="60" cy="180" r="6.9"/><circle cx="84" cy="180" r="6.6"/><circle cx="108" cy="180" r="6.3"/><circle cx="132" cy="180" r="5.9"/><circle cx="156" cy="180" r="5.6"/><circle cx="180" cy="180" r="5.3"/><circle cx="204" cy="180" r="5.0"/><circle cx="228" cy="180" r="4.7"/><circle cx="252" cy="180" r="4.3"/><circle cx="276" cy="180" r="4.0"/><circle cx="300" cy="180" r="3.7"/><circle cx="324" cy="180" r="3.4"/><circle cx="348" cy="180" r="3.0"/><circle cx="372" cy="180" r="2.7"/><circle cx="396" cy="180" r="2.4"/><circle cx="420" cy="180" r="2.1"/><circle cx="444" cy="180" r="1.8"/><circle cx="468" cy="180" r="1.4"/><circle cx="12" cy="204" r="8.0"/><circle cx="36" cy="204" r="7.7"/><circle cx="60" cy="204" r="7.4"/><circle cx="84" cy="204" r="7.1"/><circle cx="108" cy="204" r="6.7"/><circle cx="132" cy="204" r="6.4"/><circle cx="156" cy="204" r="6.1"/><circle cx="180" cy="204" r="5.8"/><circle cx="204" cy="204" r="5.5"/><circle cx="228" cy="204" r="5.1"/><circle cx="252" cy="204" r="4.8"/><circle cx="276" cy="204" r="4.5"/><circle cx="300" cy="204" r="4.2"/><circle cx="324" cy="204" r="3.8"/><circle cx="348" cy="204" r="3.5"/><circle cx="372" cy="204" r="3.2"/><circle cx="396" cy="204" r="2.9"/><circle cx="420" cy="204" r="2.6"/><circle cx="444" cy="204" r="2.2"/><circle cx="468" cy="204" r="1.9"/><circle cx="12" cy="228" r="8.5"/><circle cx="36" cy="228" r="8.2"/><circle cx="60" cy="228" r="7.9"/><circle cx="84" cy="228" r="7.5"/><circle cx="108" cy="228" r="7.2"/><circle cx="132" cy="228" r="6.9"/><circle cx="156" cy="228" r="6.6"/><circle cx="180" cy="228" r="6.2"/><circle cx="204" cy="228" r="5.9"/><circle cx="228" cy="228" r="5.6"/><circle cx="252" cy="228" r="5.3"/><circle cx="276" cy="228" r="5.0"/><circle cx="300" cy="228" r="4.6"/><circle cx="324" cy="228" r="4.3"/><circle cx="348" cy="228" r="4.0"/><circle cx="372" cy="228" r="3.7"/><circle cx="396" cy="228" r="3.3"/><circle cx="420" cy="228" r="3.0"/><circle cx="444" cy="228" r="2.7"/><circle cx="468" cy="228" r="2.4"/></svg><svg class="cool-m" viewBox="6 6 97 117"><path d="M102.16 21.94A53.4 53.4 0 0 0 23.54 94.08Q16.4 108.6 6 121.9Q27.6 121.6 49.09 110.86A53.4 53.4 0 0 0 102.16 97.46L84.98 80.28A29.1 29.1 0 1 1 84.98 39.12Z"/></svg></div>',
steps:2,ms:1600,step:function(el,i){$(el,'.cvin').setAttribute('data-way',i)}};

/* 02 */
C['raven-ui']={a:'#522dd8',tag:'Raven Design System',meta:'Visual direction / React',n:'02 / 10',
h:'One visual language for four Raven products',
s:'<div class="field"></div><div class="app">'
+'<div class="side"><div class="brand"><span class="mk"></span><span><b>NMMS</b><em>Northfield &middot; Unit 2</em></span></div>'
+'<div class="search"><span>Search</span><kbd>&#8984;K</kbd></div>'
+'<div class="nav"><i class="on">Reports<u>48</u></i><i>Analysis</i><i>Actions<u>9</u></i><i>Settings</i></div>'
+'<div class="vh">Views</div><div class="nav">'
+'<i class="v"><s style="background:#b35300"></s>Awaiting my review</i>'
+'<i class="v"><s style="background:#cc2027"></s>High severity</i></div></div>'
+'<div class="body"><div class="crumb"><span>Unit 2 &rsaquo; <b>Reports</b></span>'
+'<span class="av"><span style="background:#522dd8">DK</span><span style="background:#01579b">MP</span><span style="background:#b35300">JS</span></span></div>'
+'<div class="inr"><div class="bh"><span><b>Reports</b><em>48 reports in the last 30 days</em></span>'
+'<span class="btnp">+ New Report</span></div>'
+'<div class="tabs"><span class="on">All<u>48</u></span><span>Pending<u>11</u></span><span>Investigating<u>12</u></span><span>Closed<u>29</u></span></div>'
+'<div class="filters"><span>Area: All</span><span>Severity</span><span>Last 30 days</span><span class="r">Sort: Updated</span></div>'
+'<table><tr><th style="width:17%">ID</th><th>Report</th><th style="width:23%">Severity</th><th style="width:27%">Status</th></tr>'
+row('NM-1042','Valve leak near Pump Bay 3','Utilities','Medium','#b35300','Pending review','#b35300',0)
+row('NM-1039','Unsecured ladder, Tank Farm','Storage','Medium','#b35300','In investigation','#01579b',1)
+row('NM-1031','Missing guard on conveyor C-2','Packing','High','#cc2027','Closed','#2e7d32',0)
+row('NM-1028','Spill in drum store, aisle 4','Chemicals','Low','#6b6b6b','Closed','#2e7d32',0)
+row('NM-1024','Hose left across walkway','Utilities','Low','#6b6b6b','Closed','#2e7d32',0)
+'</table></div></div></div>',
steps:3,ms:1600,step:function(el,i){
 var S=[['Pending review','#b35300'],['In investigation','#01579b'],['Closed','#2e7d32']];
 var p=$(el,'tr.lit .pill');if(!p)return;p.textContent=S[i][0];p.style.setProperty('--c',S[i][1]);}};

/* 03 */
C['near-miss-reporting']={a:'#4a148c',tag:'HSE reporting',meta:'Interaction design / Web and mobile',n:'03 / 10',
h:'A near miss, reported before it is forgotten',
s:'<div class="field"></div>'
+'<div class="pane" style="left:2.6cqw;top:2.2cqw;width:60%;height:200%">'
+'<div class="pt"><b>New report</b><span style="color:var(--mut)">NM-1046 &middot; Draft</span></div>'
+'<div class="pb">'+fr('Title','Valve leak near Pump Bay 3')
+'<div class="two">'+fr('Area','Utilities')+fr('Category','Leak or spill')+'</div>'
+fr('Date and time','14 Dec 2026, 07:40')
+'<div class="flab" style="margin-top:1cqw">People and impact</div>'
+'<div class="chips"><span class="cp on">No injury</span><span class="cp">First aid</span><span class="cp">Medical</span></div>'
+'<div class="acts"><span class="ab">Save draft</span><span class="ab pri">Submit report</span></div></div></div>'
+'<div class="phone lt" style="left:66%;top:1cqw;width:29%"><div class="scr" style="background:var(--surface,#fff)">'
+'<div class="notch"></div>'
+'<div class="bar" style="color:var(--ink,#222)"><span>07:40</span><span>&#9679;&#9679;&#9679;</span></div>'
+'<div class="chat" style="padding-top:4.8cqw">'
+'<div class="bub q">What did you notice?</div>'
+'<div class="bub a hid">Oil under the inlet valve at Pump Bay 3</div>'
+'<div class="bub q hid">Thanks, Asha. Was anyone close to it?</div>'
+'<div class="bub a hid">No, the area was clear</div>'
+'<div class="bub q hid">Here is your draft. Submit when it looks right.</div>'
+'</div><div class="home" style="background:var(--ink,#222);opacity:.45"></div></div></div>',
steps:6,ms:900,step:function(el,i){
 $$(el,'.bub').forEach(function(b,j){b.classList.toggle('hid',j>=i);});
 $$(el,'.fld').forEach(function(f,j){f.classList.toggle('lit',i>1&&j===Math.min(i-2,3));});}};

/* 04 */
C['raven-copilot']={a:'#74bcff',at:'#10222e',tag:'AI interface',meta:'Visual and interaction design / Web',n:'04 / 10',
h:'Answers you can trace back to the page',
s:'<div class="field"></div>'
+'<div class="pane" style="left:2.6cqw;top:2.2cqw;width:56%;height:200%"><div class="pb">'
+'<div class="fld" style="background:transparent">Which spares are at risk for the Unit 3 turnaround?</div>'
+'<div style="display:flex;gap:.7cqw;align-items:center;margin:1.2cqw 0 .2cqw;font-size:1.15cqw">'
+'<b style="font-weight:500">Raven Copilot</b><em style="font-style:normal;color:var(--mut);font-size:1cqw">Checked the worklist, 14 BOMs and stock</em></div>'
+'<div class="tiles" style="grid-template-columns:repeat(3,1fr)">'
+'<div class="tile"><b>12</b><span>Critical spares</span></div>'
+'<div class="tile"><b class="cpw">3</b><span>Below minimum</span></div>'
+'<div class="tile"><b>2</b><span>Long lead time</span></div></div>'
+'<div class="cptab"><div class="cprow hd"><span>Below minimum</span><span>Stock / min.</span><span>Lead time</span></div>'
+'<div class="cprow"><span>Mechanical seal, P-301A <span class="ref" data-r="0">1</span></span><span class="cpw">0 / 2</span><span>14 weeks</span></div>'
+'<div class="cprow"><span>Bearing kit, P-301A <span class="ref" data-r="1">2</span></span><span class="cpw">1 / 2</span><span>9 weeks</span></div>'
+'<div class="cprow"><span>Gasket set, FCV-3102 <span class="ref" data-r="2">3</span></span><span class="cpw">0 / 1</span><span>In stock nearby</span></div></div>'
+'<div class="src" style="margin-top:1cqw;background:var(--fld)"><span class="kd" style="background:#b35300">GAP</span><span>Seal has no material code<em>Listed in the vendor manual, missing from the BOM. Draft correction ready for SAP.</em></span></div>'
+'<div class="fld" style="margin-top:1cqw;color:var(--mut)">Ask a follow-up, or export to Excel</div>'
+'</div></div>'
+'<div class="pane" style="right:2.6cqw;top:2.2cqw;width:36%;height:200%">'
+'<div class="pt"><b>Sources</b><span style="color:var(--mut)">3 of 3 cited</span></div><div class="pb">'
+'<div class="src cpd" data-s="0"><span style="display:block;width:100%"><svg class="cppid" viewBox="0 0 200 92" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true"><rect x="14" y="14" width="26" height="54" rx="13"/><text x="27" y="82" class="t">V-301</text><path d="M40 54h34"/><circle cx="86" cy="54" r="12" class="hot"/><path d="M80 60l12-12M86 42v-8h14" class="hot"/><text x="86" y="82" class="t hot">P-301A</text><path d="M98 54h30"/><path d="M128 46l16 16M128 62l16-16M128 46v16M144 46v16"/><path d="M136 54V36"/><path d="M129 36h14a7 7 0 0 0-14 0z"/><text x="136" y="82" class="t">FCV-3102</text><path d="M144 54h42" /><path d="M180 50l6 4-6 4"/><path d="M27 14V6h150" stroke-dasharray="3 3"/></svg><span class="cpcap"><span class="kd">P&amp;ID</span>Cooling water, 3-104 &middot; rev 6</span></span></div>'
+'<div class="src" data-s="1"><span class="kd">PDF</span><span>Pump P-301A, vendor manual<em>Spare parts list &middot; page 18</em></span></div>'
+'<div class="src" data-s="2"><span class="kd" style="background:#01579b">SAP</span><span>Material master and stock<em>Extract &middot; 14 Dec 2026</em></span></div>'
+'</div></div>',
steps:3,ms:1700,step:function(el,i){
 $$(el,'.ref').forEach(function(r){r.classList.toggle('lit',+r.dataset.r===i);});
 $$(el,'.src[data-s]').forEach(function(s){s.classList.toggle('lit',+s.dataset.s===i);});}};

/* 05 */
C['studio']={a:'#fa5d29',at:'#2a1206',tag:'Studio',meta:'Working tool / Agentic video app / Desktop and phone',n:'05 / 10',
h:'A sentence in, a checked and finished video out',
s:'<div class="field"></div>'
+'<div class="plan"><div class="ph"><b>Plan</b><span>5 scenes &middot; 0:35 - 9:18</span></div>'
+sc('01','When did you last look up?','6.0 s',0)+sc('02','The evening never hurries','7.1 s',0)
+sc('03','The sky is moving','6.8 s',0)+sc('04','Look up','6.3 s',0)
+sc('05','Step outside tonight','8.6 s',1)
+'<div class="ask">Scene 5 holds one photo for 8.6 s. Add a second picture?</div></div>'
+'<div class="phone"><div class="scr"><div class="notch"></div>'
+'<div class="bar"><span>9:41</span><span>&#9679;&#9679;&#9679;</span></div>'
+'<div class="aur"><b>Step outside tonight</b><u>Look up</u></div><div class="home"></div></div></div>',
steps:5,ms:1200,step:function(el,i){
 var sl=$$(el,'.scene');sl.forEach(function(s,j){s.classList.toggle('on',j===i);});
 var t=$(el,'.aur b');if(t)t.textContent=sl[i].querySelector('.t').textContent;}};

/* 06 */
C['flexcloud']={a:'#cc2027',tag:'ValueLabs',meta:'Client work, InfoTrax / Developer portal / Visual design',n:'06 / 10',
h:'A door for the engineers who build on a shared engine',
s:'<div class="field"></div><div class="app">'
+'<div class="side"><div class="brand"><span class="mk"></span><span><b>FlexCloud</b><em>Developer portal</em></span></div>'
+'<div class="search"><span>Search docs</span><kbd>/</kbd></div>'
+'<div class="nav"><i>Getting started</i><i>Authentication</i><i class="on">Endpoints</i><i>Webhooks</i><i>SDKs</i></div>'
+'<div class="vh">Endpoints</div><div class="nav">'
+'<i class="v" data-e="0">Orders</i><i class="v" data-e="1">Commissions</i><i class="v" data-e="2">Distributors</i></div></div>'
+'<div class="body"><div class="crumb"><span>Endpoints &rsaquo; <b class="ep">Orders</b></span>'
+'<span style="color:var(--mut)">v3</span></div>'
+'<div class="inr"><div class="bh"><span><b class="ep">Orders</b><em>Read and create records for a distributor</em></span></div>'
+'<div style="display:flex;gap:.7cqw;align-items:center;margin:1.3cqw 0 .9cqw">'
+'<span class="mth">GET</span><span style="font-family:ui-monospace,Menlo,monospace;font-size:1.1cqw" class="path">/v3/orders</span></div>'
+'<div class="code"><s>curl</s> https://api.flexcloud.io<span class="path">/v3/orders</span> \\<br>'
+'&nbsp;&nbsp;-H <s>"Authorization: Bearer $TOKEN"</s> \\<br>'
+'&nbsp;&nbsp;-H <s>"X-Tenant: northfield"</s></div>'
+'<div style="margin-top:1cqw;font-size:1.1cqw;color:var(--mut)">Returns 200 with a paged list. Rate limit 600 per minute.</div>'
+'<div class="flab" style="margin-top:1.1cqw">Response</div>'
+'<div class="code">{<br>&nbsp;&nbsp;<s>"data"</s>: [ { <s>"id"</s>: "or_8812", <s>"total"</s>: 1840 } ],<br>&nbsp;&nbsp;<s>"next"</s>: "cur_91f2"<br>}</div>'
+'</div></div></div>',
steps:3,ms:1800,step:function(el,i){
 var N=['Orders','Commissions','Distributors'],P=['/v3/orders','/v3/commissions','/v3/distributors'];
 $$(el,'[data-e]').forEach(function(n,j){n.classList.toggle('on',j===i);});
 $$(el,'.ep').forEach(function(b){b.textContent=N[i];});
 $$(el,'.path').forEach(function(p){p.textContent=P[i];});}};

/* 07 */
C['design-inspire']={a:'#c9a646',at:'#2a2206',tag:'ValueLabs',meta:'Identity / Website / Online conference',n:'07 / 10',
h:'One look for a talk series, its website and conference',
s:'<div class="field"></div>'
+'<div class="cvartw"><div class="cvart" style="background-image:url('+(/\/work\//.test(location.pathname)?'../':'')+'media/design-inspire/cover-art.webp)"></div></div>'};

/* 08 */
C['valuater']={a:'#fa5d29',at:'#2a1206',tag:'Valuater',meta:'Personal project / Web app / Phone',n:'08 / 10',
h:'What is it worth? Scan it, see the evidence.',
s:'<div class="field"></div>'
+'<div class="phone" style="left:4%;top:1cqw;width:28%"><div class="scr">'
+'<div class="lens"></div><div class="coin"><s></s></div>'
+'<div class="ret wide"><s></s><s></s><s></s><s></s></div>'
+'<div class="notch"></div><div class="home"></div>'
+'<div class="shut"></div>'
+'<div class="hit hid"><b class="nm">One Rupee, 1947</b><span class="vl">AI estimate &middot; &#8377;2,400 to &#8377;3,100</span></div>'
+'</div></div>'
+'<div class="pane" style="right:2.6cqw;top:2.2cqw;width:62%;height:200%">'
+'<div class="pt"><b>Market evidence</b><span style="color:var(--mut)">Sources checked</span></div><div class="pb">'
+'<div class="drow"><span class="no">01</span><span class="tx">Trading cards<em>Live market prices, three card games</em></span><span class="bdg">Market</span></div>'
+'<div class="drow"><span class="no">02</span><span class="tx">Art<em>The artist&rsquo;s public record, as context</em></span><span class="bdg">Context</span></div>'
+'<div class="drow"><span class="no">03</span><span class="tx">Your price records<em>Imported CSV, shown first</em></span><span class="bdg">Yours</span></div>'
+'</div></div>',
steps:5,ms:900,step:function(el,i){
 var r=$(el,'.ret'),h=$(el,'.hit'),sh=$(el,'.shut');
 if(r)r.classList.toggle('wide',i===0);
 if(sh)sh.classList.toggle('flash',i===1);
 if(h)h.classList.toggle('hid',i<2);}};

/* 09 */
C['bhumicheck']={a:'#7AF1B7',at:'#1B0529',tag:'Bh\u016bmiCheck',meta:'Personal project / Web app / Open data',n:'09 / 10',
h:'Check a place before you decide',
s:'<div class="field"></div><div class="app" style="display:block">'
+'<div class="crumb"><span style="display:flex;align-items:center;gap:.8cqw"><img src="'+(/\/work\//.test(location.pathname)?'../':'')+'media/bhumicheck/logo.svg" alt="" style="display:block;flex:none;width:2.2cqw;height:2.2cqw;margin:0;position:static;transform:none"><b style="line-height:1">BH\u016aMICHECK</b><span style="color:var(--mut);font-size:1.05cqw;line-height:1">Check a place before you decide</span></span>'
+'<span lang="hi" style="font-size:1.1cqw">\u0939\u093f\u0928\u094d\u0926\u0940</span></div>'
+'<div class="inr" style="display:grid;grid-template-columns:38% 1fr;gap:1.2cqw">'
+'<div><div style="display:flex;gap:.6cqw"><div class="fld" style="flex:1">Indiranagar, Bengaluru</div>'
+'<span class="ab pri" style="display:grid;place-items:center">Search</span></div>'
+'<div class="map" style="height:22cqw;margin-top:.8cqw"><i></i></div></div>'
+'<div>'+drow('01','Risks to check','Low ground, dips, heavy rain','Warnings',0)
+drow('02','What&rsquo;s nearby','Hospitals, schools, banks, stations','Nearest first',0)
+drow('03','Air and weather','Moderately polluted','175',1)
+drow('04','RERA registration','Karnataka portal, what to check on it','0 of 5',0)
+drow('05','Price and full cost','Stamp duty, registration and tax','12 states',0)
+drow('06','Documents to collect','Papers to ask the seller for','0 of 19',0)
+'</div></div></div>',
steps:6,ms:700,step:function(el,i){
 $$(el,'.drow').forEach(function(d,j){d.classList.toggle('hid',j>i);});}};

/* 10 */
C['ess']={a:'#b35300',tag:'Employee suggestions',meta:'Workflow design / Web and mobile',n:'10 / 10',
h:'A worker\u2019s idea, followed all the way to a decision',
s:'<div class="field"></div><div class="app">'
+'<div class="side"><div class="brand"><span class="mk"></span><span><b>Suggestions</b><em>Northfield &middot; Plant</em></span></div>'
+'<div class="nav"><i class="on">Overview</i><i>My suggestions<u>4</u></i><i>Review queue<u>7</u></i><i>Closed</i></div>'
+'<div class="vh">Mine</div><div class="nav"><i class="v"><s style="background:#b35300"></s>In review</i>'
+'<i class="v"><s style="background:#2e7d32"></s>Approved</i></div></div>'
+'<div class="body"><div class="crumb"><span>Plant &rsaquo; <b>Overview</b></span>'
+'<span class="av"><span style="background:#b35300">AR</span><span style="background:#2e7d32">KV</span></span></div>'
+'<div class="inr"><div class="bh"><span><b>Overview</b><em>Ideas from the floor, last quarter</em></span></div>'
+'<div class="tiles"><div class="tile"><b>14</b><span>Submitted</span></div>'
+'<div class="tile"><b>23</b><span>In review</span></div><div class="tile"><b>11</b><span>Approved</span></div>'
+'<div class="tile"><b>6</b><span>Implemented</span></div><div class="tile"><b>74</b><span>Days saved</span></div></div>'
+'<div style="margin-top:1.2cqw"><div class="drow"><span class="no">01</span>'
+'<span class="tx">Move condensate line from Boiler 2 to the cooling tower<em>Asha Rao &middot; Utilities</em></span>'
+'<span class="pill stt" style="--c:#b35300">In review</span></div>'
+'<div class="drow"><span class="no">02</span><span class="tx">Second drain tap on the dryer stairs<em>K Verma &middot; Packing</em></span>'
+'<span class="pill" style="--c:#2e7d32">Approved</span></div>'
+'<div class="drow"><span class="no">03</span><span class="tx">Label the spare filter bins by line<em>S Nair &middot; Maintenance</em></span>'
+'<span class="pill" style="--c:#2e7d32">Approved</span></div>'
+'<div class="drow"><span class="no">04</span><span class="tx">Shift handover board near the weighbridge<em>P Das &middot; Logistics</em></span>'
+'<span class="pill" style="--c:#01579b">With engineering</span></div>'
+'<div class="drow"><span class="no">05</span><span class="tx">Move the eyewash station closer to the mixer<em>R Iyer &middot; Blending</em></span>'
+'<span class="pill" style="--c:#6b6b6b">Submitted</span></div></div>'
+'</div></div></div>',
steps:4,ms:1500,step:function(el,i){
 var S=[['Submitted','#6b6b6b'],['In review','#b35300'],['With engineering','#01579b'],['Approved','#2e7d32']];
 var p=$(el,'.stt');if(p){p.textContent=S[i][0];p.style.setProperty('--c',S[i][1]);}
 var t=$$(el,'.tile b');if(t[2])t[2].textContent=String(11+(i===3?1:0));}};

/* ---------- build and run ---------- */
/* Scroll drives every step. Nothing advances on a timer, because on
   claude.com the scroll position is the clock: the reader sets the pace. */
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var live=[];

/* every cover is laid out 1200 pixels wide, then the whole drawing is scaled to its place. Apps that force a
   minimum text size (Android) then have nothing to enlarge, so words stay inside their boxes. */
function fit(el){if(el.clientWidth)el.style.setProperty('--k',el.clientWidth/1200)}

function build(el){
  var key=el.getAttribute('data-cover'),d=C[key];if(!d)return;
  el.style.setProperty('--cva',d.a);
  if(d.at)el.style.setProperty('--cvat',d.at);
  el.innerHTML='<div class="cvz"><div class="cvin">'
   +'<div class="cvmeta"><span class="cvtag">'+d.tag+'</span>'+d.meta+'</div>'
   +'<h3>'+d.h+'</h3><div class="stage">'+d.s+'</div></div></div>';
  fit(el);if(window.ResizeObserver)new ResizeObserver(function(){fit(el)}).observe(el);
  el.setAttribute('role','img');
  el.setAttribute('aria-label',d.tag+'. '+d.h.replace(/[.?!]+$/,'')+'.');
  if(!d.step)return;
  if(RM){d.step(el,d.steps-1);return;}
  el.__d=d;el.__i=-1;
  el.__set=function(k){k=Math.max(0,Math.min(d.steps-1,k|0));
    if(k!==el.__i){el.__i=k;d.step(el,k);}};
  /* a cover marked data-driven is stepped by another script, such as the
     pinned sequence, so it stays out of the viewport-driven list */
  if(el.hasAttribute('data-driven')){d.step(el,0);el.__i=0;return;}
  live.push(el);
}

/* progress 0..1 as the cover crosses the viewport, quantised to a step */
function at(el){
  var r=el.getBoundingClientRect(),vh=innerHeight;
  if(r.bottom<0||r.top>vh)return -1;
  return Math.max(0,Math.min(.9999,(vh-r.top)/(vh+r.height)));
}
function frame(){
  for(var i=0;i<live.length;i++){
    var el=live[i],p=at(el);
    if(p<0)continue;
    var k=Math.floor(p*el.__d.steps);
    if(k!==el.__i){el.__i=k;el.__d.step(el,k);}
  }
  requestAnimationFrame(frame);
}

function run(){
  [].slice.call(document.querySelectorAll('[data-cover]')).forEach(build);
  if(RM||!live.length)return;
  live.forEach(function(el){el.__d.step(el,0);});
  requestAnimationFrame(frame);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
