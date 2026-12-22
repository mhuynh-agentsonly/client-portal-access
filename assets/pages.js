/* Dashboard, Agents and Pay Rates. They follow the live Client Portal, with made-up data.
   Edit Access and View Only change what each page shows. */
const FLAG = {Canada:'🇨🇦', Mexico:'🇲🇽', US:'🇺🇸', Philippines:'🇵🇭'};
let R = null;   // open pay rate changes, before they are saved

/* ---------- made-up data ---------- */
const newAgents = () => [['Ava Martin','Canada',4.6,'Approved'],['Ben Torres','Mexico',4.4,'Approved'],['Carla Ruiz','Mexico',null,'Pending'],['Daniel Park','US',4.2,'Approved'],['Elena Cruz','Philippines',4.8,'Approved'],['Felix Reed','US',null,'Training'],['Grace Kim','Canada',4.1,'Approved'],['Hugo Silva','Mexico',3.2,'Removed'],['Isla Novak','Canada',null,'Pending'],['James Cole','US',4.5,'Approved'],['Kara Diaz','Philippines',3.9,'Approved'],['Leo Grant','US',null,'Training'],['Mila Santos','Philippines',4.7,'Approved'],['Noah Evans','Canada',3.7,'Approved']]
  .map(([n,c,r,s]) => ({n, c, r, s, e:n.toLowerCase().replace(' ','.')+'@example.com'}));
const PAYC = [['Canada','Canadian Dollar'],['Mexico','Mexican Peso'],['US','US Dollar']];
const PAYT = [['od','On Demand','Per minute','Pay per minute for agents who handle contacts on demand.','b'],['sc','Scheduled','Per hour','Pay based on hourly productive time.','v'],['sh','Pay During Shift','Per minute','Pay per contact during a scheduled shift.','g']];
const PAYF = ['pay','acw','b2','b3','b4','b5'];
function newPay(){
  const o = {}, base = {od:['0.35','60','0.02','0.04','0.06','0.10'], sc:['19.00','60','0.50','1.00','1.50','2.00'], sh:['0.30','45','0.02','0.04','0.06','0.10']}, x = {Canada:1, Mexico:12, US:.8};
  PAYC.forEach(([c]) => PAYT.forEach(([t]) => { o[c+'_'+t+'_on'] = t !== 'sc'; PAYF.forEach((f,i) => { o[c+'_'+t+'_'+f] = f === 'acw' ? base[t][i] : (base[t][i]*x[c]).toFixed(2); }); }));
  return o;
}
/* Shown next to the page title on every page where the role has View Only. shell() adds it, so the place is always the same. */
const VIEWONLY = '<span class="lock vo" tabindex="0" role="note" aria-label="View only. Ask the Project Owner if you need to make changes."><span class="bdg">View only</span><span class="tt" role="tooltip">Ask the Project Owner if you need to make changes.</span></span>';

/* ---------- Dashboard: the same for View Only and Edit Access ---------- */
const KPI = {
  'Star Rating':{u:'', lo:3, hi:5, top:[4.5,4.6,4.5,4.7,4.6,4.7,4.8], all:[4.0,4.1,3.9,4.2,4.2,4.3,4.3]},
  'Adherence':{u:'%', lo:60, hi:100, top:[94,95,93,96,95,97,96], all:[84,86,83,87,88,87,89]},
  'Cancellation':{u:'%', lo:0, hi:20, top:[3,2,3,2,2,1,2], all:[9,8,10,7,8,7,6]}};
const SUMM = [['active agents','42','#53b1fd'],['active agents above 3.5 stars','35','#d6a5fb'],['schedule adherence','89%','#fdb022'],['contact count','318','#f97066'],['platform minutes','2,846','#6172f3'],['platform spend','$1,024','#32a583']];
function dashboardPage(){
  const iv = ui.iv || 'Daily', name = ui.kpi || 'Star Rating', k = KPI[name], W = 1000, H = 260, L = 48, RR = 116, n = 7;
  const x = i => L + 30 + i*(W-L-RR-30)/(n-1), y = v => 12 + (k.hi-v)/(k.hi-k.lo)*(H-24), step = {Daily:1,Weekly:7,Monthly:30}[iv];
  const lab = i => new Date(Date.now()-(n-i)*step*864e5).toLocaleDateString('en-US', iv==='Monthly'?{month:'short',year:'numeric'}:{month:'short',day:'numeric'});
  const val = v => (k.u ? v : v.toFixed(1)) + k.u, line = a => a.map((v,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1)).join('');
  const ser = [['top','3.5 Star Agents','#1570ef'],['all','Project','#d6409f']], ticks = [0,1,2,3,4].map(i => k.lo+(k.hi-k.lo)*i/4);
  const chart = `<div class="plot"><svg viewBox="0 0 ${W} ${H+34}" aria-hidden="true">${ticks.map(t=>`<line x1="${L}" x2="${W-RR+10}" y1="${y(t)}" y2="${y(t)}"/><text x="${L-10}" y="${y(t)+4}" text-anchor="end">${val(t)}</text>`).join('')}${ser.map(([s,l,c])=>`<path d="${line(k[s])}" stroke="${c}"/>${k[s].map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="4.500" fill="${c}"/>`).join('')}<text class="end" x="${x(n-1)+14}" y="${y(k[s][n-1])+4}">${l}</text>`).join('')}${Array.from({length:n},(_,i)=>`<text x="${x(i)}" y="${H+26}" text-anchor="middle">${lab(i)}</text>`).join('')}</svg>${Array.from({length:n},(_,i)=>`<div class="hit" tabindex="0" role="img" aria-label="${lab(i)}: ${ser.map(([s,l])=>l+' '+val(k[s][i])).join(', ')}" style="left:${(x(i)-(W-L-RR-30)/(n-1)/2)/W*100}%;width:${(W-L-RR-30)/(n-1)/W*100}%"><i></i><span class="ct"><b>${lab(i)}</b>${ser.map(([s,l,c])=>`<span><em style="background:${c}"></em>${l}<strong>${val(k[s][i])}</strong></span>`).join('')}</span></div>`).join('')}</div>`;
  const lead = st.agents.filter(a=>a.s==='Approved' && a.r).sort((a,b)=>b.r-a.r);
  return `<h1>Project Name ${st.project}<span class="r iv">${sel('iv', iv, 'Time range', ['Daily','Weekly','Monthly'], 'iv')}</span></h1>
  <section class="box card2"><div class="kp" role="group" aria-label="Chart">${Object.keys(KPI).map(v=>`<button data-a="kpi" data-v="${v}" aria-pressed="${v===name}">${v}</button>`).join('')}</div><h2>${iv} ${name}</h2><div class="lgd">${ser.map(([s,l,c])=>`<span><em style="background:${c}"></em>${l}</span>`).join('')}</div>${chart}</section>
  <h2 class="sh">Summary</h2><section class="smm">${SUMM.map(([t,v,c])=>`<div><i style="background:${c}"></i><span><small>${iv} ${t}</small><b>${v}</b></span></div>`).join('')}</section>
  <h2 class="sh">Leaderboard</h2><div class="box"><div class="tabs"><button class="on" aria-current="true">Star Rating</button><button data-a="np" data-v="The Streaks tab">Streaks</button></div><div class="hd"><h2></h2><button class="btn s" data-a="np" data-v="Downloading the leaderboard">Download All</button></div>
  <table><thead><tr><th>Rank</th><th>Name</th><th>Avg. Star Rating</th><th>Total Mins</th></tr></thead><tbody>${lead.map((a,i)=>`<tr data-k="${a.e}"><td>${i+1}</td><td>${esc(a.n)}</td><td>${a.r.toFixed(1)}</td><td>${412-i*31}</td></tr>`).join('')}</tbody></table></div>`;
}

/* ---------- Agents ---------- */
const NEXTS = {Pending:['Training','Training'], Training:['Approve','Approved'], Removed:['Restore','Approved']};
function agentsPage(p){
  const edit = p[7] === 2, q = (ui.aq||'').trim().toLowerCase(), c = ui.ac||'All', s = ui.as||'All', [sk,sd] = ui.ao||['n',1];
  const all = st.agents.filter(a => (c==='All'||a.c===c) && (s==='All'||a.s===s) && a.e.includes(q)).sort((a,b)=>a[sk].localeCompare(b[sk])*sd), rows = all.slice(0, ui.more ? 99 : 10);
  const th = (k,t) => `<th ${sk===k?`aria-sort="${sd>0?'asc':'desc'}ending"`:''}><button class="srt ${sk===k?(sd>0?'asc':'desc'):''}" data-a="asort" data-v="${k}">${t}<svg viewBox="0 0 10 14" aria-hidden="true"><path class="u" d="M5 1 9 6H1z"/><path class="d" d="M5 13 1 8h8z"/></svg></button></th>`;
  return `<h1>Agents</h1><div class="box ag"><div class="flt">${sel('ac','Country: '+c,'Country',['All','Canada','Mexico','Philippines','US'],'acf')}${sel('as','Status: '+s,'Status',['All','Pending','Training','Approved','Removed'],'asf')}<input class="in" data-i="U.aq" value="${esc(ui.aq||'')}" placeholder="Search by email" aria-label="Search by email" autocomplete="off"></div>
  ${rows.length?`<div class="tw"><table><thead><tr>${th('n','Name')}${th('e','Email')}${th('c','Country')}<th>Avg. Star Rating</th><th>Status</th>${edit?'<th>Action</th>':''}</tr></thead><tbody>${rows.map(a=>`<tr data-k="${a.e}"><td>${esc(a.n)}</td><td>${a.e}</td><td style="white-space:nowrap">${FLAG[a.c]}&nbsp; ${a.c}</td><td>${a.r?a.r.toFixed(1):'--'}</td><td>${a.s}</td>${edit?`<td>${NEXTS[a.s]?`<button class="btn p ab" data-a="agent" data-v="${a.e}" aria-label="${NEXTS[a.s][0]}: ${esc(a.n)}">${NEXTS[a.s][0]}</button>`:`<button class="btn p ab" disabled aria-label="Approve: ${esc(a.n)}">Approve</button>`}</td>`:''}</tr>`).join('')}</tbody></table></div>
  <div class="pg">${rows.length<all.length?'<button class="btn s" data-a="amore">Load More</button>':''}<span class="cnt">${rows.length} of ${all.length} shown</span></div>`:'<div class="none" role="status"><b>No agents found</b>Choose a different filter, or search for another email.</div>'}</div>`;
}

/* ---------- Pay Rates ---------- */
const badPay = v => !/^\d+(\.\d+)?$/.test(v);
const payErrs = o => Object.keys(o).filter(k => !k.endsWith('_on') && o[k.replace(/_[^_]+$/,'_on')] && badPay(o[k]));
function payPage(p){
  const edit = p[3] === 2, d = edit ? (R = R || clone(st.pay)) : st.pay, c = ui.pc || 'Canada', dis = edit ? '' : 'disabled';
  const fld = (t,f,label,unit) => { const k = c+'_'+t+'_'+f, bad = edit && ui.ptry && d[c+'_'+t+'_on'] && badPay(d[k]); return `<label class="f"><span>${label}</span><span class="un ${f==='acw'?'af':''}"><i>${unit}</i><input class="in ${bad?'bad':''}" inputmode="decimal" data-i="R.${k}" value="${esc(d[k])}" ${dis}></span>${bad?'<span class="hint bad">Enter a number.</span>':''}</label>`; };
  const pan = ([t,name,unit,help]) => { const on = d[c+'_'+t+'_on'], op = (ui.po||{}).hasOwnProperty(t) ? ui.po[t] : t === 'od'; return `<section class="pr"><div class="ph"><h3>${name}</h3>${edit?`<button class="sw" role="switch" aria-checked="${on}" aria-label="${name}" data-a="payon" data-v="${c}_${t}_on"><i></i></button>`:`<span class="bdg ${on?'g':''}">${on?'On':'Off'}</span>`}<button class="dots" data-a="payopen" data-v="${t}" aria-expanded="${op}" aria-label="${op?'Hide':'Show'} ${name}">${ic('down','#667085')}</button></div>
  ${op?`<p>${help}</p><h4>Base Pay</h4><div class="three">${fld(t,'pay','Pay rate, '+unit.toLowerCase(),'$')}${fld(t,'acw','ACW max per call','secs')}</div><h4>Quality-based Bonus Rates</h4><div class="four">${['b2','b3','b4','b5'].map(f=>fld(t,f,f[1]+' stars','$')).join('')}</div>`:''}</section>`; };
  const on = PAYT.filter(([t])=>d[c+'_'+t+'_on']), v = (t,f) => esc(d[c+'_'+t+'_'+f]) || '--';
  return `<h1>Pay Rates</h1><div class="box pay"><h2>Choose Country</h2><div class="ctry">${PAYC.map(([n,cur])=>`<label class="${n===c?'on':''}"><span><b>${FLAG[n]}</b><input type="radio" class="rad" name="pc" data-a="payc" data-v="${n}" ${n===c?'checked':''}></span><strong>${n}</strong><small>${cur} ($)</small></label>`).join('')}</div><h2>Set up your pay rates</h2>${PAYT.map(pan).join('')}</div>
  <section class="paysum"><h2>Summary</h2>${on.length?`<div>${on.map(([t,name,,,b])=>`<div><span class="bdg ${b}">${name}</span><p>Pay rate: <b>$${v(t,'pay')}</b></p><p>ACW max per call: <b>${v(t,'acw')} secs</b></p><p>Quality-based Bonus Rates:</p><ul>${['b2','b3','b4','b5'].map(f=>`<li>${f[1]} stars: <b>$${v(t,f)}</b></li>`).join('')}</ul></div>`).join('')}</div>`:'<p>No pay rates are on for this country.</p>'}</section>
  ${edit?`<div style="display:flex;justify-content:flex-end;margin-top:24px"><button class="btn p" data-a="savepay" ${JSON.stringify(d)===JSON.stringify(st.pay)?'disabled':''}>Save Changes</button></div>`:''}`;
}
const pageActs = {
  iv: v => { ui.iv = v; ui.menu = null; }, kpi: v => { ui.kpi = v; },
  acf: v => { ui.ac = v; ui.menu = null; ui.more = false; }, asf: v => { ui.as = v; ui.menu = null; ui.more = false; },
  asort: v => { const o = ui.ao||['n',1]; ui.ao = [v, o[0]===v ? -o[1] : 1]; }, amore: () => { ui.more = true; },
  agent: v => { const a = st.agents.find(a => a.e === v); a.s = NEXTS[a.s][1]; },
  payc: v => { ui.pc = v; }, payon: v => { R[v] = !R[v]; }, payopen: v => { const o = ui.po||{}; ui.po = {...o, [v]: !(v in o ? o[v] : v === 'od')}; },
  savepay: () => { const bad = payErrs(R); if(bad.length){ ui.ptry = true; const [c,t] = bad[0].split('_'); ui.pc = c; ui.po = {...ui.po, [t]:true}; setTimeout(() => { const i = document.querySelector('.pay .in.bad'); if(i) i.focus(); }, 0); return; } st.pay = clone(R); ui.ptry = false; toast('Pay rates saved', 'The new pay rates for this project now apply.'); }
};
const pageUiReset = () => { R = null; F = null; FK = ''; ['tb','alg','ftry','wk','cd','cm','ch','cq','cdt','cr','cmode','isort','iq','lq','iv','kpi','ac','as','ao','aq','more','pc','po','ptry'].forEach(k => delete ui[k]); };

/* ---------- The other 11 pages ---------- */
/* F is the open draft of one page's fields. It's saved to st.pg[FK]. */
let F = null, FK = '';
const newPg = () => ({
  px:{d1:'Star Rating',d2:'CSAT',d3:'Email Touches',h1:'Start Time',h2:'Star Rating',h3:'Contact Outcome',h4:'CSAT',h5:'Pay Type',h6:'Ticket SLA',g1:'Star Rating',g2:'CSAT',min:'3.5',fo:'Handle Time',s1:'Password Reset - Chat',s2:'Technical Support - Inbound',ma:'Contact Reason'},
  sc:{on:true,a1:'98',a2:'100',a3:'95',a4:'98',a5:'90',a6:'95',r1:'4.5',r2:'5',r3:'4',r4:'4.5',r5:'3.5',r6:'4',c1:'0',c2:'1',c3:'1',c4:'3',c5:'3',c6:'5',l1:'48 hours',l2:'36 hours',l3:'24 hours'},
  rq:{Chat:true,Email:true,Social:false,Inbound:true,Outbound:false,exp:'Less than 3 years experience',skill:false,out:'Give accurate answers quickly, and make every customer feel supported.'},
  tr:{t1:'Welcome guide',t2:'Product basics',t3:'',n:2},
  ig:{sys:'None (Manual data upload)',id:'example-instance-0001'},
  a0:{w1:'50',w2:'30',w3:'20'}, a1:{w1:'40',w2:'40',w3:'20'}, a2:{w1:'60',w2:'20',w3:'20'}, a3:{w1:'50',w2:'25',w3:'25'}
});
const newAlgs = () => [['Password Reset - Chat','Contact Type is Chat, Contact Reason is Password Reset',true],['Technical Support - Inbound','Contact Type is Inbound, Contact Reason is App crash',true],['New Listing - Email','Contact Type is Email, Contact Reason is New listing',true],['Refunds - Inbound','Contact Type is Inbound, Contact Reason is Refund',false]].map(([n,c,on],i) => ({n, c, on, d:['12/14/2026','12/02/2026','11/18/2026','10/07/2026'][i]}));
const draft = (k, edit) => { if(FK !== k){ F = null; FK = k; ui.ftry = false; } return edit ? (F = F || clone(st.pg[k])) : st.pg[k]; };
const empties = d => Object.keys(d).filter(k => d[k] === '' && !(FK === 'tr' && +k.slice(1) > d.n));
const fi = (d, k, label, edit, o={}) => { const bad = edit && ui.ftry && d[k] === ''; return `<label class="f">${label?`<span>${label}</span>`:''}<${o.area?'textarea':'input'} class="in ${bad?'bad':''}" data-i="F.${k}" ${o.area?'':`value="${esc(d[k])}"`} ${o.name?`aria-label="${o.name}"`:''} ${edit?'':'disabled'}>${o.area?esc(d[k])+'</textarea>':''}${bad&&!o.name?'<span class="hint bad">Fill in this field.</span>':''}</label>`; };
const fs = (d, k, label, opts, edit) => edit ? `<div class="f"><span>${label}</span>${sel('f:'+k, d[k], label, opts, 'fpick')}</div>` : `<label class="f"><span>${label}</span><input class="in" value="${esc(d[k])}" disabled></label>`;
const fsave = (d, edit) => edit ? `<div class="fend"><button class="btn p" data-a="fsave" ${JSON.stringify(d)===JSON.stringify(st.pg[FK])?'disabled':''}>Save Changes</button></div>` : '';
const ptabs = (names, extra='') => { const c = ui.tb || names[0]; return `<div class="tabs">${names.map(t=>`<button data-a="ptab" data-v="${t}" class="${t===c?'on':''}" ${t===c?'aria-current="true"':''}>${t}</button>`).join('')}${extra}</div>`; };
const np = (label, what, cls='p') => `<button class="btn ${cls}" data-a="np" data-v="${what}">${label}</button>`;
const tbl = (heads, rows) => `<div class="tw"><table class="tx"><thead><tr>${heads.map(h=>`<th>${h||'<span class="vh">Action</span>'}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

function metricsPage(p){
  const e = p[1] === 2, pen = n => e ? [`<button class="dots" data-a="np" data-v="Editing a metric" aria-label="Edit ${n}"><svg width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="#6938ef" stroke-width="1.300" stroke-linejoin="round" aria-hidden="true">${M16.edit}</svg></button>`] : [], x = e ? [''] : [];
  const cd = [['Contact Type','contactType','Chat, Inbound, Email'],['Contact Reason','contactReason','Password reset, App crash, New listing, Refund'],['Customer Type','customerType','New, Returning'],['CSAT','csat','Numerical'],['Email Touches','emailTouches','Numerical'],['Ticket SLA','ticketSla','Numerical']];
  const cm = [['Resolution %','Sum of Resolution / Count of Resolution'],['Average CSAT','Sum of CSAT / Count of CSAT']];
  return `<h1>Project Metrics</h1><div class="box">${ptabs(['Metrics Library'])}<div class="hd"><h2>Custom Dimensions</h2>${e?np('Create New','Creating a custom dimension'):''}</div>${tbl(['Friendly Name','Field Name','Values',...x], cd.map(r=>[...r,...pen(r[0])]))}
  <div class="hd" style="margin-top:24px"><h2>Calculated Metrics</h2>${e?np('Create New','Creating a calculated metric'):''}</div>${tbl(['Friendly Name','Formula',...x], cm.map(r=>[...r,...pen(r[0])]))}</div>`;
}
function starPage(p){
  const e = p[2] === 2;
  if(ui.alg !== undefined){ const i = +ui.alg, a = st.algs[i], d = draft('a'+i, e), sum = ['w1','w2','w3'].reduce((t,k)=>t+(+d[k]||0),0), bad = e && ui.ftry && sum !== 100;
    return `<h1><button class="back" data-a="algback" aria-label="Back to Star Rating">${ic('back','currentColor',24)}</button>${esc(a.n)}</h1><div class="box form"><h2>Condition</h2><p class="mut">${esc(a.c)}</p><h2>Dimensions</h2><p class="mut">Set how much each dimension counts toward the star rating. The total must be 100%.</p><div class="g3">${[['w1','CSAT, %'],['w2','Handle Time, %'],['w3','Resolution, %']].map(([k,l])=>fi(d,k,l,e)).join('')}</div><p class="mut ${bad?'badt':''}" ${bad?'role="alert"':''}>Total: ${sum}%${bad?'. Change the numbers so they add up to 100%.':''}</p>${fsave(d,e)}</div>`; }
  const row = (a,i) => { const def = st.def === i; return [a.d, `<b class="b5">${esc(a.n)}</b><small class="mut">${esc(a.c)}</small>`, ...(a.on?[e?`<input type="radio" class="rad" name="def" data-a="algdef" data-v="${i}" aria-label="Make ${esc(a.n)} the default" ${def?'checked':''}>`:def?'<span class="bdg v">Default</span>':'--']:[]), e?`<button class="sw" role="switch" aria-checked="${a.on}" data-a="algsw" data-v="${i}" aria-label="${esc(a.n)}" ${def?'disabled title="The default algorithm must stay live"':''}><i></i>${a.on?'Live':'Off'}</button>`:`<span class="bdg ${a.on?'g':''}">${a.on?'Live':'Off'}</span>`, `<button class="btn" data-a="alg" data-v="${i}" aria-label="Details: ${esc(a.n)}">Details</button>`]; };
  const pick = on => st.algs.map((a,i)=>[a,i]).filter(([a])=>a.on===on).map(([a,i])=>row(a,i)), off = pick(false);
  return `<h1>Star Rating</h1><div class="box">${ptabs(['Project Algorithms'])}<div class="hd"><h2>Live Algorithms</h2>${e?np('Create Algorithm','Creating an algorithm'):''}</div>${tbl(['Last Edit','Algorithm','Default','Status',''],pick(true))}<div class="hd" style="margin-top:24px"><h2>Offline Algorithms</h2></div>${off.length?tbl(['Last Edit','Algorithm','Status',''],off):'<div class="none">No offline algorithms</div>'}</div>`;
}
const METR = ['Star Rating','CSAT','Email Touches','Handle Time','Ticket SLA','Start Time','Contact Outcome','Pay Type'];
function platformPage(p){
  const e = p[4] === 2, d = draft('px',e), t = ui.tb || 'Agent Dashboard', k = (ks, o=METR) => `<div class="g3">${ks.map((x,i)=>fs(d,x,'KPI '+(i+1),o,e)).join('')}</div>`, S = (h,b) => `<section><h2>${h}</h2>${b}</section>`;
  const alg = st.algs.map(a=>a.n);
  return `<h1>Platform Experience</h1><div class="box">${ptabs(['Agent Dashboard','Agent Insights','Client Insights'])}<div class="form">${t==='Agent Dashboard'?S('Project KPIs',k(['d1','d2','d3']))+S('History Columns',k(['h1','h2','h3','h4','h5','h6'])):t==='Agent Insights'?S('Graph KPIs',k(['g1','g2'])+`<div class="g3">${fi(d,'min','Top Performers Minimum Star Rating',e)}</div>`)+S('Focus KPI',k(['fo']))+S('Subcomponent KPIs',k(['s1','s2'],alg)):S('MAI Analysis',k(['ma'],['Contact Reason','Contact Type','Customer Type']))}${fsave(d,e)}</div></div>`;
}
function schedulePage(p){
  const e = p[5] === 2, t = ui.tb || 'Shifts'; let body;
  if(t === 'Shifts'){
    const now = new Date(), wk = Array.from({length:7},(_,i)=>new Date(now.getFullYear(),now.getMonth(),now.getDate()-now.getDay()+i+7*(ui.wk||0))), today = new Date(now.getFullYear(),now.getMonth(),now.getDate());
    const cell = (r,i,past) => { const n = 2+(r*3+i*2)%4, open = (r+i)%5===3, f = open?n-1:n; if((r===0||r===11)&&i%6===0) return e&&!past?`<button class="sft add" data-a="np" data-v="Adding a shift" aria-label="Add a shift">+ Add</button>`:''; const x = `<b>${f}/${n}</b>${past?'':open?'Open':'Full'}`; return e&&!past?`<button class="sft ${open?'op':''}" data-a="np" data-v="Editing a shift">${x}</button>`:`<span class="sft ${open?'op':''} ${past?'past':''}">${x}</span>`; };
    body = `<div class="hd"><h2>${wk[3].toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h2><button class="btn sqb" data-a="wk" data-v="-1" aria-label="Previous week">${ic('left')}</button><button class="btn sqb" data-a="wk" data-v="1" aria-label="Next week">${ic('right')}</button>${e?np('Bulk Schedule','Bulk scheduling','s'):''}</div><div class="tw"><table class="cal"><thead><tr><th><span class="vh">Time</span></th>${wk.map(x=>`<th class="${+x===+today?'td':''}"><small>${x.toLocaleDateString('en-US',{weekday:'short'})}</small>${x.getDate()}</th>`).join('')}</tr></thead><tbody>${Array.from({length:12},(_,r)=>`<tr><th>${8+(r>>1)}:${r%2?'30':'00'}</th>${wk.map((x,i)=>`<td>${cell(r,i,x<=today)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  } else if(t === 'Surge') body = `<div class="hd"><div style="flex:1"><h2>Surge Schedules</h2><p class="mut">Schedule a surge when you expect more contacts than usual. Agents earn more during a surge.</p></div></div><div class="none" style="padding:32px"><b>${e?'Start creating one':'No scheduled surges'}</b>There are no scheduled surge pays.${e?`<br><br>${np('Create a Surge','Creating a surge','s')}`:''}</div><div class="hd"><h2>Surge History</h2></div>${tbl(['Starts on','Ends on','Country','Surge Pay Rate'],[['11/27/2026, 8:00 am','11/27/2026, 10:00 am','🇨🇦&nbsp; Canada','$0.50'],['11/26/2026, 6:00 am','11/26/2026, 9:00 am','🇺🇸&nbsp; US','$0.45'],['10/12/2026, 1:00 pm','10/12/2026, 4:00 pm','🇨🇦&nbsp; Canada','$0.50']])}`;
  else { const d = draft('sc',e), T = (k,n) => [1,3,5].map((x,i)=>`<div class="to">${fi(d,k+x,'',e,{name:n+', Tier '+(i+1)+', from'})}<span>to</span>${fi(d,k+(x+1),'',e,{name:n+', Tier '+(i+1)+', to'})}</div>`), H = ['12 hours','24 hours','36 hours','48 hours'];
    body = `<div class="form"><div class="hh"><h2>Preferred Agents</h2>${e?`<button class="sw" role="switch" aria-checked="${d.on}" data-a="fsw" data-v="on"><i></i>${d.on?'Active':'Inactive'}</button>`:`<span class="bdg lg ${d.on?'g':''}">${d.on?'Active':'Inactive'}</span>`}</div><p class="mut">Top agents who can book new schedules before all other agents.</p><section><div class="hh"><h2>Eligibility Criteria</h2>${e?np('Select Metrics','Selecting metrics','s'):''}</div>${tbl(['Metrics','Tier 1','Tier 2','Tier 3'],[['Adherence',...T('a','Adherence')],['Average Star Rating',...T('r','Average Star Rating')],['Cancellation',...T('c','Cancellation')]])}${e&&ui.ftry&&empties(d).length?'<p class="hint bad" role="alert">Fill in all the numbers.</p>':''}</section><section><h2>Schedule Lead Time</h2><div class="g3">${[1,2,3].map(i=>fs(d,'l'+i,'Tier '+i,H,e)).join('')}</div></section>${fsave(d,e)}</div>`; }
  return `<h1>Schedule</h1><div class="box">${ptabs(['Shifts','Surge','Preferred Agents'],t==='Shifts'?'<button class="r" data-a="np" data-v="Exporting data">Export Data</button>':'')}${body}</div>`;
}
const CONT = [['CT-1001','12/21/2026','Ava Martin','Resolved',4.6,'$4.20'],['CT-1002','12/21/2026','Ben Torres','Follow-up needed',4.1,'$3.85']];
function contactsPage(p){
  const e = p[6] === 2, t = ui.tb || 'Contact Search';
  const chat = (k,first) => { const m = [...first, ...((ui.ch||{})[k]||[])]; return `<div class="chat"><div class="msgs" role="log" aria-label="Chat">${m.map(([me,x])=>`<p class="${me?'me':''}">${esc(x)}</p>`).join('')}</div>${e?`<div class="ask"><input class="in" data-i="U.cm" data-chat="${k}" value="${esc(ui.cm||'')}" placeholder="Ask a question" aria-label="Ask a question" autocomplete="off"><button class="btn p" data-a="ask" data-v="${k}" ${(ui.cm||'').trim()?'':'disabled'}>Send</button></div>`:''}</div>`; };
  if(ui.cd !== undefined){ const c = CONT[ui.cd]; return `<h1><button class="back" data-a="cback" aria-label="Back to Contacts">${ic('back','currentColor',24)}</button>Contact Details</h1><div class="cdet"><div class="box form"><div>${[['Agent Name',c[2]],['Contact ID',c[0]],['Date',c[1]],['Contact Outcome',c[3]],['Star Rating',c[4]]].map(([a,b])=>`<div class="kvr"><span>${a}</span><b>${b}</b></div>`).join('')}</div><h2>Pay Breakdown</h2><div>${[['Base Pay','$'+(parseFloat(c[5].slice(1))-.5).toFixed(2)],['Star Bonus','$0.50'],['Total Pay',c[5]]].map(([a,b])=>`<div class="kvr"><span>${a}</span><b>${b}</b></div>`).join('')}</div></div><div class="box">${chat('c'+ui.cd,[[1,'Why did the customer contact us?'],[0,'The customer could not reset their password. The agent sent a new link and checked that it worked.']])}</div></div>`; }
  const em = ui.cmode === 'e', ok = em ? (ui.cq||'').trim() && ui.cdt : (ui.cq||'').trim(), res = ui.cr ? (em ? CONT : CONT.slice(0,1)) : null;
  return `<h1>Contacts</h1><div class="box">${ptabs(['Contact Search','Ask MAI'])}${t==='Ask MAI'?chat('mai',[[1,'What did most customers ask about this week?'],[0,'Most customers asked about password resets, followed by refunds.']]):`<div class="form"><div class="find"><div class="rads">${[['','Contact ID'],['e','Email & Date']].map(([v,l])=>`<label><input type="radio" class="rad" name="cmode" data-a="cmode" data-v="${v}" ${(ui.cmode||'')===v?'checked':''}>${esc(l)}</label>`).join('')}</div><div class="frow"><label class="f"><span>${em?'Email':'Contact ID'}</span><input class="in" data-i="U.cq" value="${esc(ui.cq||'')}" placeholder="${em?'Enter agent email':'Enter contact ID'}" autocomplete="off"></label>${em?`<label class="f"><span>Date</span><input class="in" type="date" data-i="U.cdt" value="${esc(ui.cdt||'')}"></label>`:''}<button class="btn p" data-a="cfind" ${ok?'':'disabled'}>Search</button></div></div>${res?`<p class="mut" role="status">${res.length} search result${res.length>1?'s':''} found.</p>${tbl(['Date','Contact ID','Agent Name','Contact Outcome','Star Rating','Earnings',''],res.map((c,i)=>[c[1],c[0],c[2],c[3],c[4],c[5],`<button class="btn" data-a="copen" data-v="${i}" aria-label="Details: ${c[0]}">Details</button>`]))}`:'<div class="none" style="padding:72px 0"><b>Search for an agent’s contact record</b></div>'}</div>`}</div>`;
}
function projInvPage(){
  const all = Array.from({length:14},(_,i)=>{ const b = 298+(i*37)%160, s = 210+(i*53)%190, f = 30+(i*7)%22; return ['INV-'+(2014-i), new Date(Date.UTC(2026,11,20-i,12)), 92+(i*11)%60, 557+(i*61)%300, b, s, f]; });
  if(ui.isort) all.reverse(); const rows = all.slice(0, ui.more?99:10), $$ = v => '$'+v.toFixed(2);
  return `<h1>Project Invoices</h1><div class="box">${tbl(['Invoice ID',`<button class="srt ${ui.isort?'asc':'desc'}" data-a="isort">Date<svg viewBox="0 0 10 14" aria-hidden="true"><path class="u" d="M5 1 9 6H1z"/><path class="d" d="M5 13 1 8h8z"/></svg></button>`,'Contact Count','Platform Minutes','Base Pay','Star Bonus','Platform Fee','Total'],rows.map(r=>[r[0],r[1].toLocaleDateString('en-US',{month:'2-digit',day:'2-digit',year:'numeric'}),r[2],r[3],$$(r[4]),$$(r[5]),$$(r[6]),$$(r[4]+r[5]+r[6])]))}<div class="pg">${rows.length<all.length?'<button class="btn s" data-a="amore">Load More</button>':''}<span class="cnt">${rows.length} of ${all.length} shown</span></div></div>`;
}
function agentInvPage(){
  const q = (ui.iq||'').trim().toLowerCase(), rows = st.agents.filter(a=>a.r && a.e.includes(q)).map((a,i)=>['12/20/2026',esc(a.n),'AI-'+(3101+i),i%3?'On Demand':'Shift',6+i*2,'$'+(38.5+i*7.25).toFixed(2)]);
  return `<h1>Agent Invoices<span class="r srchx"><input class="in" data-i="U.iq" value="${esc(ui.iq||'')}" placeholder="Search by email" aria-label="Search by email" autocomplete="off"></span></h1><div class="box">${rows.length?tbl(['Date','Agent Name','Invoice ID','Invoice Type','No. of Contacts/Shifts','Total'],rows)+`<div class="pg"><span class="cnt">${rows.length} of ${rows.length} shown</span></div>`:'<div class="none" role="status"><b>No invoices found</b>Search for another email.</div>'}</div>`;
}
function reqPage(p){
  const e = p[12] === 2, d = draft('rq',e);
  return `<h1>Agent Requirements</h1><div class="box"><div class="det"><div class="secs"><div class="sec"><span class="b5">Transaction Type</span><div class="g3">${['Chat','Email','Social','Inbound','Outbound'].map(k=>`<label class="ck"><input type="checkbox" data-a="fck" data-v="${k}" ${d[k]?'checked':''} ${e?'':'disabled'}>${k}</label>`).join('')}</div>${e&&ui.ftry&&!hasType(d)?'<span class="hint bad" role="alert">Choose at least one type.</span>':''}</div><div class="sec"><span class="b5">Customer Service Experience</span>${fs(d,'exp','Required customer service experience',['No experience','Less than 3 years experience','3 years experience or more'],e)}</div><div class="sec"><div class="kvr"><span class="b5">Skill Test</span>${e?`<button class="sw" role="switch" aria-checked="${d.skill}" data-a="fsw" data-v="skill"><i></i>Required</button>`:`<span>${d.skill?'Required':'Not required'}</span>`}</div></div><div class="sec"><span class="b5">Customer Outcomes</span>${fi(d,'out','Description',e,{area:1})}</div></div>${fsave(d,e)}</div></div>`;
}
const hasType = d => ['Chat','Email','Social','Inbound','Outbound'].some(k => d[k]);
function trainPage(p){
  const e = p[13] === 2, d = draft('tr',e);
  return `<h1>Training</h1><div class="box"><div class="det"><div class="secs">${Array.from({length:d.n},(_,i)=>`<div class="sec"><div class="kvr"><span class="b5">Document ${i+1}</span>${e?`<button class="lk" data-a="trdel" data-v="${i+1}" aria-label="Remove document ${i+1}">Remove</button>`:''}</div>${fi(d,'t'+(i+1),'Document name',e)}<div class="kvr"><span>${['welcome-guide.pdf','product-basics.pdf','new-document.pdf'][i]}</span><button class="lk" data-a="np" data-v="Viewing a document" aria-label="View document ${i+1}">View</button></div></div>`).join('')||'<div class="none">No training documents</div>'}</div>${e?`<div class="hh" style="justify-content:center;gap:40px"><button class="lk" data-a="tradd" ${d.n>2?'disabled':''}>+ Add Document</button><button class="lk" data-a="np" data-v="Adding an LMS integration">+ Add LMS Integration</button></div>`:''}${fsave(d,e)}</div></div>`;
}
function legalPage(p){
  const e = p[14] === 2, q = (ui.lq||'').trim().toLowerCase(), rows = [['All countries','NDA Agreement','Active','06/21/2026'],['Canada','Project Agreement','Active','06/21/2026'],['US','Independent Contractor Agreement','Active','05/02/2026'],['US','Independent Contractor Agreement','Offline','01/15/2026']].filter(r=>r[0].toLowerCase().includes(q));
  return `<h1>Legal</h1><div class="box"><div class="hd"><div style="flex:1"><h2>Legal Contracts</h2><p class="mut">${e?'Upload the project legal contracts during onboarding, per country.':'The project legal contracts for onboarding, per country.'}</p></div>${e?np('+ Upload Project Contract','Uploading a contract'):''}</div><div class="flt" style="padding-top:0"><input class="in" style="margin:0" data-i="U.lq" value="${esc(ui.lq||'')}" placeholder="Search country" aria-label="Search country" autocomplete="off"></div>${rows.length?`<table class="tx"><thead><tr>${['Country','Contract','Status','Upload Date','Actions'].map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr><td>${FLAG[r[0]]||'🌐'}&nbsp; ${r[0]}</td><td>${r[1]}</td><td><span class="bdg ${r[2]==='Active'?'g':''}">${r[2]}</span></td><td>${r[3]}</td><td class="act" data-pop><button class="dots" data-a="menu" data-v="l:${i}" aria-expanded="${ui.menu==='l:'+i}" aria-label="Actions for ${r[1]}, ${r[0]}">${ic('dots')}</button>${ui.menu==='l:'+i?`<div class="pop" style="width:160px"><button data-a="lact" data-v="Viewing a contract">View</button>${e&&r[2]==='Active'?'<button data-a="lact" data-v="Taking a contract offline">Offline</button>':''}</div>`:''}</td></tr>`).join('')}</tbody></table>`:'<div class="none" role="status"><b>No countries match your search</b></div>'}</div>`;
}
function integPage(p){
  const e = p[15] === 2, d = draft('ig',e);
  return `<h1>System Integrations</h1><div class="box">${ptabs(['Integrations'])}<div class="form" style="max-width:640px">${fs(d,'sys','System',['None (Manual data upload)','Example System A','Example System B'],e)}${fi(d,'id','Instance ID',e)}${fsave(d,e)}</div></div>`;
}
/* page name: [function, permission number, note key, has an edit version] */
const MORE = {'Project Metrics':[metricsPage,1,'ME',1],'Star Rating':[starPage,2,'SR',1],'Platform Experience':[platformPage,4,'PX',1],'Schedule':[schedulePage,5,'SC',1],'Contacts':[contactsPage,6,'CO',1],'Project Invoices':[projInvPage,8,'PI',0],'Agent Invoices':[agentInvPage,9,'AI',0],'Agent Requirements':[reqPage,12,'RQ',1],'Training':[trainPage,13,'TR',1],'Legal':[legalPage,14,'LE',1],'Integrations':[integPage,15,'IG',1]};
const VIEWFLOW = {'view-metrics':'Project Metrics','view-star':'Star Rating','view-platform':'Platform Experience','view-schedule':'Schedule','view-contacts':'Contacts','view-pinv':'Project Invoices','view-ainv':'Agent Invoices','view-req':'Agent Requirements','view-training':'Training','view-legal':'Legal','view-integ':'Integrations'};
const viewerRole = () => { st.roles.push({n:'Viewer', p:Array(16).fill(1)}); const m = by('dan@example.com'); m.role = 'Viewer'; m.s = 'Active'; st.me = m.e; };
Object.assign(pageActs, {
  ptab: v => { ui.tb = v; ui.menu = null; ui.cm = ''; }, fpick: v => { F[ui.menu.slice(2)] = v; ui.menu = null; }, fsw: v => { F[v] = !F[v]; }, fck: v => { F[v] = !F[v]; },
  fsave: () => { ui.ftry = true; const w = /^a\d/.test(FK) && (+F.w1)+(+F.w2)+(+F.w3) !== 100, em = empties(F); if(em.length || w || (FK === 'rq' && !hasType(F))){ if(FK === 'px' && em.includes('min')) ui.tb = 'Agent Insights'; setTimeout(() => { const i = document.querySelector('.in.bad'); if(i) i.focus(); }, 0); return; } st.pg[FK] = clone(F); ui.ftry = false; toast('Changes saved','Your changes now apply to this project.'); },
  alg: v => { ui.alg = v; scrollTo(0,0); }, algback: () => { delete ui.alg; F = null; FK = ''; }, algdef: v => { st.def = +v; }, algsw: v => { st.algs[v].on = !st.algs[v].on; },
  wk: v => { ui.wk = (ui.wk||0) + +v; }, isort: () => { ui.isort = !ui.isort; }, lact: v => { ui.menu = null; tip(v+' isn’t part of this prototype.'); },
  cmode: v => { ui.cmode = v; ui.cq = ''; ui.cdt = ''; ui.cr = false; }, cfind: () => { ui.cr = true; }, ctex: () => { if(ui.cmode === 'e'){ ui.cq = 'ava.martin@example.com'; ui.cdt = '2026-12-21'; } else ui.cq = 'CT-1001'; ui.cr = true; }, copen: v => { ui.cd = +v; scrollTo(0,0); }, cback: () => { delete ui.cd; ui.cm = ''; },
  ask: v => { const c = ui.ch || {}; ui.ch = {...c, [v]:[...(c[v]||[]), [1,ui.cm.trim()], [0,'This is an example answer.']]}; ui.cm = ''; setTimeout(() => { const l = document.querySelector('.msgs'); if(l) l.scrollTop = l.scrollHeight; }, 0); },
  tradd: () => { F.n++; F['t'+F.n] = ''; }, trdel: v => { for(let i = +v; i < 3; i++) F['t'+i] = F['t'+(i+1)]; F.t3 = ''; F.n--; },
  axswap: () => { st.me = role(by(st.me).role).n === 'Viewer' ? 'joseph@example.com' : 'dan@example.com'; keepPlace(pageUiReset); }
});
/* Enter works like the button beside a search or chat field. */
document.addEventListener('keydown', e => { if(e.key === 'Enter' && e.target.matches && e.target.matches('.frow .in, .ask .in')){ const b = e.target.closest('.frow, .ask').querySelector('.btn.p'); if(b && !b.disabled) b.click(); } });
/* Switching person keeps the open tab, details page, week and search. Unsaved edits are dropped. */
const PLACE = ['tb','alg','wk','cd','cq','cdt','cr','cmode','iv','kpi','pc','po'];
const keepPlace = fn => { const k = {}; PLACE.forEach(x => { if(x in ui) k[x] = ui[x]; }); fn(); Object.assign(ui, k); };
