const BASE=[
{id:'lib',name:'Central Library',loc:'Ground floor · East entrance',s:'g',d:120,walk:2,crowd:'Low',x:36,y:31,upd:'2 min ago'},
{id:'eng',name:'Engineering Block',loc:'Block 2 · Main lobby',s:'g',d:180,walk:3,crowd:'Low',x:72,y:22,upd:'5 min ago'},
{id:'caf',name:'Student Cafeteria',loc:'Ground floor · Near counter',s:'a',d:210,walk:3,crowd:'Medium',x:64,y:67,upd:'12 min ago'},
{id:'spo',name:'Sports Complex',loc:'Entrance · Left corridor',s:'x',d:350,walk:5,crowd:'Low',x:12,y:70,upd:'20 min ago'}];
let P,cur=null,sel=null,pic=null,reports;
const $=i=>document.getElementById(i);
function load(){P=JSON.parse(JSON.stringify(BASE));reports=[]}
load();
const label={g:'Clean & working',a:'Issues reported',x:'Unavailable'};
const drop=(c)=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/></svg>`;
function col(s){return s=='g'?'#1e8a5a':s=='a'?'#b86e12':'#7b8190'}
function go(t){document.querySelectorAll('.screen').forEach(e=>e.classList.remove('on'));$(t).classList.add('on');
 $('nav').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.t==(t=='map'||t=='detail'?(window.matchMedia('(min-width:900px)').matches?'map':'home'):t=='confirm'?'report':t)));
 if(t=='home')renderHome();if(t=='map')renderMap();if(t=='detail')renderDetail();if(t=='report')renderReport();if(t=='profile')renderProfile();
 $(t).scrollTop=0}
function renderHome(){const w=P.filter(p=>p.s=='g').length;$('hsub').textContent=`${P.length} water points · ${w} ready to refill`;$('n1').textContent=P.length;$('n2').textContent=w}
function renderMap(){let h=`<div class="road" style="left:46%;top:0;width:8%;height:100%"></div><div class="road" style="left:0;top:48%;width:100%;height:9%"></div>
 <div class="blk" style="left:18%;top:8%;width:22%;height:34%">CENTRAL LIBRARY</div><div class="blk" style="left:58%;top:6%;width:22%;height:34%">ENG. BLOCK</div><div class="blk" style="left:3%;top:62%;width:16%;height:30%">SP.</div><div class="blk" style="left:58%;top:62%;width:22%;height:30%">CAFETERIA</div>`;
 P.forEach(p=>h+=`<div class="pin ${p.s}" style="left:${p.x}%;top:${p.y}%" onclick="open_('${p.id}')">${drop('#fff')}</div>`);
 h+=`<div class="me" style="left:47%;top:73%"></div><small style="position:absolute;left:51%;top:70%;color:var(--blue);font-weight:700;font-size:11px">You</small>`;$('mapbox').innerHTML=h;renderList()}
function renderList(){const q=$('q').value.toLowerCase();const L=P.filter(p=>p.name.toLowerCase().includes(q)).sort((a,b)=>a.d-b.d);$('tot').textContent=L.length+' total';
 $('list').innerHTML=L.map(p=>`<div class="row ${p.s}" onclick="open_('${p.id}')"><div class="dropi">${drop(col(p.s))}</div><div class="grow"><b>${p.name}</b><small>${p.d} m · ${p.crowd} crowd</small></div><span class="tag">${label[p.s]}</span><span class="chev">›</span></div>`).join('')||'<p class="sub">No water points found.</p>'}
function open_(id){cur=P.find(p=>p.id==id);go('detail')}
function setCur(id){cur=P.find(p=>p.id==id);$('rloc').textContent=cur.loc}
function renderDetail(){const p=cur,c=p.s;const clean=c=='a'?'Needs cleaning':'Clean',work=c=='g'?'Working':c=='a'?'Partly working':'Not working',av=c=='x'?'Unavailable':c=='a'?'Limited':'Available';
 $('dbody').innerHTML=`<div class="dl"><div class="card ${c}"><div style="display:flex;gap:14px;align-items:center"><div class="dropi" style="background:var(--lblue)">${drop('#1560e0')}</div><div><b style="font-size:21px;color:var(--ink)">${p.name}</b><small style="display:block;color:var(--grey);margin-top:3px">${p.loc}</small></div></div><span class="pill"><i class="dot" style="background:var(--c);margin:0"></i>${c=='g'?'Clean and Working':label[c]}</span></div>
 <div style="color:var(--blue);font-weight:700;margin-bottom:4px">◎ ${p.walk} min walk · ${p.d} m</div><small style="color:var(--grey)">Updated ${p.upd}</small>
 <div class="route" id="route">Walking route started: head toward ${p.name}, ${p.walk} min (${p.d} m).</div>
</div><div class="dr"><div class="grid2"><div class="cell"><small>✧ Cleanliness</small><b>${clean}</b></div><div class="cell"><small>⛲ Working condition</small><b>${work}</b></div><div class="cell"><small>👥 Crowd level</small><b>${p.crowd}</b></div><div class="cell"><small>💧 Water availability</small><b>${av}</b></div></div>
 <div class="note"><span>ⓘ</span><span>Statuses are student-reported.<br>Check the area before you refill.</span></div>
 <button class="btn p" style="margin-bottom:10px" onclick="$('route').classList.add('on');toast('Directions to ${p.name} started')">Get Directions</button>
 <button class="btn o" onclick="sel=null;go('report')">Report a Problem</button></div>`}
const OPTS=['Broken Tap','Empty Dispenser','Unclean Area','Other'];
function renderReport(){if(!cur)cur=P[0];$('rsel').innerHTML=P.map(p=>`<option value="${p.id}" ${p.id==cur.id?'selected':''}>${p.name}</option>`).join('');$('rloc').textContent=cur.loc;
 $('opts').innerHTML=OPTS.map(o=>`<div class="opt ${sel==o?'sel':''}" onclick="sel='${o}';renderReport()"><i></i>${o}</div>`).join('');
 $('ph').innerHTML=pic?`<img src="${pic}"><span style="flex:1">Photo added</span><span>✓</span><input type="file" accept="image/*" hidden onchange="photo(this)">`:`<span>📷</span><span style="flex:1">Add a photo</span><span style="font-size:22px">+</span><input type="file" accept="image/*" hidden onchange="photo(this)">`}
function photo(i){const f=i.files[0];if(!f)return;const r=new FileReader();r.onload=e=>{pic=e.target.result;renderReport()};r.readAsDataURL(f)}
function submitR(){if(!sel){toast('Please select the problem first');return}
 reports.unshift({n:cur.name,t:sel});if(cur.s=='g'){cur.s='a';cur.upd='just now'}if(sel=='Broken Tap'||sel=='Empty Dispenser'){cur.s=sel=='Empty Dispenser'?'x':'a';cur.upd='just now'}
 $('cbody').innerHTML=`<b style="font-size:18px;color:var(--ink)">${cur.name}</b><div style="color:var(--grey);margin:6px 0 12px">${sel}</div><div style="border-top:1px solid var(--line);padding-top:12px;color:var(--blue);font-weight:600"><i class="dot" style="background:var(--blue)"></i>Pending review</div>`;
 sel=null;pic=null;go('confirm')}
function renderProfile(){$('myr').innerHTML=reports.length?reports.map(r=>`<div class="row" style="cursor:default"><div class="grow"><b>${r.n}</b><small>${r.t}</small></div><span class="tag" style="color:var(--blue)">Pending review</span></div>`).join(''):'<p class="sub">No reports yet.</p>'}
function scan(){$('chips').innerHTML=P.map(p=>`<button onclick="closeScan();open_('${p.id}')">${p.name}</button>`).join('');$('modal').classList.add('on')}
function closeScan(){$('modal').classList.remove('on')}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2200)}
function resetDemo(){load();cur=null;sel=null;pic=null;toast('Demo data reset');renderProfile()}
renderHome();