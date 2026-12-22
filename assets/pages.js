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
/* Shown only when a page has fields the person can see but can't edit. */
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
  <section class="box card2"><div class="kp" role="group" aria-label="Chart">${Object.keys(KPI).map(v=>`<button data-a="kpi" data-v="${v}" aria-pressed="${v===name}">${v}</button>`).join('')}</div><h2>${iv} ${name}</h2><div class="lg">${ser.map(([s,l,c])=>`<span><em style="background:${c}"></em>${l}</span>`).join('')}</div>${chart}</section>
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
  return `<h1>Pay Rates${edit?'':VIEWONLY}</h1><div class="box pay"><h2>Choose Country</h2><div class="ctry">${PAYC.map(([n,cur])=>`<label class="${n===c?'on':''}"><span><b>${FLAG[n]}</b><input type="radio" class="rad" name="pc" data-a="payc" data-v="${n}" ${n===c?'checked':''}></span><strong>${n}</strong><small>${cur} ($)</small></label>`).join('')}</div><h2>Set up your pay rates</h2>${PAYT.map(pan).join('')}</div>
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
const pageUiReset = () => { R = null; ['iv','kpi','ac','as','ao','aq','more','pc','po','ptry'].forEach(k => delete ui[k]); };
