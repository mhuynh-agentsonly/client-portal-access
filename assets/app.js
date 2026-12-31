/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = o => JSON.parse(JSON.stringify(o));
/* Updates the page in place, so typing, focus and scrolling are kept. */
/* Browser tools like Grammarly add their own elements next to a field. Only elements marked as ours are updated, so the field keeps its focus. */
const mark = n => { n.ours = true; n.childNodes.forEach(mark); return n; };
function morph(el, html){ const t = el.cloneNode(false); t.innerHTML = html; walk(el, t); }
function walk(a, b){
  const x = [...a.childNodes].filter(n => n.ours), y = [...b.childNodes];
  y.forEach((n, i) => {
    const o = x[i];
    if(!o) return a.appendChild(mark(n));
    if(o.nodeType !== n.nodeType || o.nodeName !== n.nodeName || (o.dataset && o.dataset.k !== n.dataset.k)) return o.replaceWith(mark(n));
    if(n.nodeType === 3){ if(o.data !== n.data) o.data = n.data; return; }
    if(n.nodeType !== 1) return;
    [...o.attributes].forEach(t => { if(!n.hasAttribute(t.name)) o.removeAttribute(t.name); });
    [...n.attributes].forEach(t => { if(o.getAttribute(t.name) !== t.value) o.setAttribute(t.name, t.value); });
    if(n.nodeName === 'TEXTAREA'){ if(o.value !== n.value) o.value = n.value; return; }
    if(n.nodeName === 'INPUT'){ if(/radio|checkbox/.test(n.type)) o.checked = n.hasAttribute('checked'); else if(o.value !== n.value) o.value = n.value; return; }
    walk(o, n);
    if(n.nodeName === 'SELECT') o.value = n.value;
  });
  x.slice(y.length).forEach(n => n.remove());
}
const P = {
  down:'<path d="m5 7.5 5 5 5-5"/>', left:'<path d="m12.5 15-5-5 5-5"/>', right:'<path d="m7.5 15 5-5-5-5"/>', close:'<path d="m5 5 10 10M15 5 5 15"/>', plus:'<path d="M10 4.2v11.6M4.2 10h11.6"/>',
  dots:'<path d="M10 10.8a.8.8 0 1 0 0-1.6.8.8 0 0 0 0 1.6ZM10 5a.8.8 0 1 0 0-1.7A.8.8 0 0 0 10 5ZM10 16.7a.8.8 0 1 0 0-1.7.8.8 0 0 0 0 1.7Z"/>',
  check:'<path d="m5.5 10.5 3 3 6-6.5"/><circle cx="10" cy="10" r="8.3"/>', info:'<path d="M10 13.3V10m0-3.3h.01"/><circle cx="10" cy="10" r="8.3"/>',
  err:'<path d="M10 6.7V10m0 3.3h.01"/><circle cx="10" cy="10" r="8.3"/>', warn:'<path d="M10 6.7V10m0 3.3h.01M8.6 2.4 1.5 14.2a1.7 1.7 0 0 0 1.4 2.5h14.1a1.7 1.7 0 0 0 1.5-2.5L11.4 2.4a1.7 1.7 0 0 0-2.8 0Z"/>',
  search:'<path d="m17.5 17.5-3.600-3.600"/><circle cx="9.200" cy="9.200" r="6.700"/>', back:'<path d="M17 10H3m6-6-6 6 6 6"/>', eye:'<path d="M1 10s3.3-6 9-6 9 6 9 6-3.3 6-9 6-9-6-9-6Z"/><circle cx="10" cy="10" r="2.6"/>', up:'<path d="M13.3 13.3 10 10l-3.3 3.3M10 10v7.5m7-2.2a4.2 4.2 0 0 0-2-7.8h-1A6.7 6.7 0 1 0 2.500 13.600"/>'
};
const ic = (n, c='currentColor', s=20, w=1.7) => `<svg width="${s}" height="${s}" viewBox="0 0 20 20" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const LOCK_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#667085" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 10V8A5 5 0 0 0 7 8v2m5 4.500v2M8.800 21h6.400c1.680 0 2.520 0 3.160-.330a3 3 0 0 0 1.310-1.310C20 18.720 20 17.880 20 16.200v-1.400c0-1.690 0-2.530-.330-3.170a3 3 0 0 0-1.310-1.310C17.720 10 16.880 10 15.200 10H8.800c-1.690 0-2.530 0-3.170.320a3 3 0 0 0-1.310 1.310C4 12.270 4 13.110 4 14.800v1.400c0 1.680 0 2.520.320 3.160a3 3 0 0 0 1.310 1.310C6.270 21 7.110 21 8.800 21Z"/></svg>';
const ONLYPO = x => `Only the Project Owner can edit ${x}.`;
const LOCK = t => `<span class="lock" tabindex="0" role="img" aria-label="${t}">${LOCK_SVG}<span class="tt" role="tooltip">${t}</span></span>`;
const XC = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#98a2b3" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m15 9-6 6m0-6 6 6"/><circle cx="12" cy="12" r="10"/></svg>';
const M16 = {
  edit:'<path d="M11.330 2a1.890 1.890 0 0 1 2.670 2.660l-9 9-3.670 1 1-3.670 9-9Z"/>',
  trash:'<path d="M2 4h12M3.330 4v9.330c0 .740.600 1.330 1.330 1.330h6.670c.730 0 1.330-.600 1.330-1.330V4M5.330 4V2.670c0-.740.600-1.340 1.330-1.340h2.670c.740 0 1.340.600 1.340 1.340V4M6.670 7.330v4m2.670-4v4"/>',
  refresh:'<path d="M14.670 2.670v4h-4M14.400 6.670A6.670 6.670 0 1 0 13.800 9.600"/>', eye:'<path d="M1 8s2.550-4.700 7-4.700S15 8 15 8s-2.550 4.700-7 4.700S1 8 1 8Z"/><circle cx="8" cy="8" r="2"/>', slash:'<circle cx="8" cy="8" r="6.600"/><path d="m3.400 3.400 9.200 9.200"/>'
};
const i16 = n => `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#344054" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${M16[n]}</svg>`;

/* ---------- data ---------- */
const PAGES = ['Dashboard','Project Metrics','Star Rating','Pay Rates','Platform Experience','Schedule','Contacts','Agents','Project Invoices','Agent Invoices','Project Settings','Project Members','Agent Requirements','Training','Legal','Integrations'];
const SET = 10, MEM = 11, LV = ['No Access','View Only','Edit Access'];
const PO = 'Project Owner', PM = 'Project Manager';
/* label, permission it follows, icon number, icon background. Names and order match the live Client Portal. */
const NAV = [['Dashboard',0,0,'#e9fef9'],['Project Metrics',1,1,'#f0f9ff'],['Star Rating',2,2,'#fffaeb'],['Pay Rates',3,3,'#e9fef9'],['Platform Experience',4,4,'#e0f2fe'],['Schedule',5,5,'#fffaeb'],['Contacts',6,6,'#e9fef9'],['Agents',7,7,'#e0f2fe'],['Project Invoices',8,9,'#e9fef9'],['Agent Invoices',9,10,'#f0f9ff'],null,['Project Settings',SET,11,'#f9f5ff'],['Agent Requirements',12,11,'#f9f5ff'],['Training',13,12,'#f9f5ff'],['Legal',14,13,'#f9f5ff'],['Integrations',15,14,'#f9f5ff']];
const DAY = 864e5, days = n => Date.now() + n*DAY;
const KEY = 'client-portal-access-prototype-v8';
/* Made-up companies: oakwellretail.com is this client, harborlinecx.com is another client, maplecrestcx.com is for agents. */
/* A new project only has Project Owner. The other roles here are examples that this project's owner created. */
const TC = 'Team Coordinator', CO = 'Client Observer', CO_P = [1,1,1,1,0,1,0,1,0,0,1,0,0,0,0,0];
/* Project Name 1 has data. Project Name 2 is brand new: only the Project Owner, no other roles and no data (nd).
   st holds the open project's data and st.rest holds the other one. Project Name 3 is only for a removed or
   invited person who also belongs to another project. Its pages are placeholders. */
const DATA = ['members','roles','det','active','agents','pay','pg','algs','def','gone','invite','guest','signed','link','acct','nd','moved'];
function load(n){ ui.rf = '';
  if(n !== st.ds){ const cur = {}, nx = st.rest; DATA.forEach(k => { cur[k] = st[k]; st[k] = nx[k]; }); st.rest = cur; st.ds = n; }
  st.project = n;
}
const PN = (n = st.ds) => 'Project Name '+n;
const inList = (l, e) => l.some(m => m.s === 'Active' && m.e.toLowerCase() === String(e).toLowerCase());
const inProj = (n, e) => inList(n === st.ds ? st.members : st.rest.members, e);
/* Example descriptions. QA has none on purpose, to show a role without one. */
const ROLE_D = {[PO]:'Full access. Invites people and manages roles.', [PM]:'Runs the project day to day and can edit most pages.', [TC]:'Plans schedules and looks after contacts and agents.', [CO]:'Checks how the project is going, without making changes.'};
/* Days since the last sign-in, for people who joined but haven't been back for a while. */
const SEEN = {'dan@oakwellretail.com':112,'sunny@oakwellretail.com':96}, seen = e => SEEN[e] ? days(-SEEN[e]) : undefined;
function fresh(){
  const m = (f,l,e,role,s,exp) => ({f,l,e,role,s:s||'Active',exp,seen:seen(e)});
  return {me:'janet@oakwellretail.com', project:1, ds:1, nd:false,
    rest:{members:[m('Janet','Doe','janet@oakwellretail.com',PO)], roles:[{n:PO,d:ROLE_D[PO],p:Array(16).fill(2)}], det:{name:'Project Name 2', desc:'', url:'', ver:false, contact:'Inbound', hiring:false}, active:true, agents:[], pay:emptyPay(), pg:emptyPg(), algs:[], def:0, gone:null, invite:'john@oakwellretail.com', signed:null, link:'', acct:false, nd:true}, invite:'john@oakwellretail.com', link:'', gone:null, signed:null, other:true, acct:false, notes:false, active:true, agents:newAgents(), pay:newPay(), pg:newPg(), algs:newAlgs(), def:0,
    det:{name:'Data Labeling Project', desc:'Lorem ipsum dolor sit amet', url:'https://contacts.example.com/start', ver:false, contact:'Inbound', hiring:true},
    roles:[{n:PO,d:ROLE_D[PO],p:Array(16).fill(2)},{n:PM,d:ROLE_D[PM],p:[2,2,2,2,2,2,2,2,2,2,1,1,2,2,2,2]},{n:TC,d:ROLE_D[TC],p:[1,1,1,0,1,2,2,2,0,0,0,0,1,2,0,0]},{n:CO,d:ROLE_D[CO],p:CO_P.slice()},{n:'QA',p:[1,1,1,0,0,0,0,1,0,0,0,0,0,0,0,0]}],
    members:[m('Janet','Doe','janet@oakwellretail.com',PO),m('Joseph','Smith','joseph@oakwellretail.com',PM),m('Sam','Doe','sam@oakwellretail.com',PM),m('Jessica','Chow','jessica@oakwellretail.com','Client Observer'),m('Jenny','Brown','jenny@oakwellretail.com','QA'),m('Chris','Smith','chris@oakwellretail.com',TC),m('Anna','Lee','anna@oakwellretail.com','Client Observer','Expired',days(-2)),m('Sunny','Chang','sunny@oakwellretail.com',PM),m('Dan','Lee','dan@oakwellretail.com','Client Observer')]};
}
let st; try{ st = JSON.parse(localStorage.getItem(KEY)); }catch(e){} if(!st || !st.members) st = fresh();
[st.roles, st.rest && st.rest.roles].forEach(l => (l||[]).forEach(r => { r.d ??= ROLE_D[r.n] || ''; }));
st.members.forEach(m => { if(m.s === 'Active') m.seen ??= seen(m.e); });
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(st)); }catch(e){} };
let ui = {sort:'asc', q:'', rf:'', menu:null, page:1, per:10, key:'', next:null, off:''};   // open menu, paging, note key, next step
let M = null, A = {}, D = null, toastT = null, protoOpen = false, back = null;
/* The code step someone left to look at the email. Going back opens it again. */
let keep = null;

const by = e => st.members.find(m => m.e.toLowerCase() === String(e).trim().toLowerCase());
const role = n => st.roles.find(r => r.n === n);
const full = m => (m.f+' '+m.l).trim();
const ini = m => ((m.f[0]||'')+(m.l[0]||'')).toUpperCase();
const an = (n, c) => (/^[aeiou]/i.test(n) ? 'an ' : 'a ') + n;
const fmt = t => new Date(t).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});
const owner = () => st.members.find(m => m.role === PO);
const active = () => { const m = by(st.me); return m && m.s === 'Active' ? m : null; };
const person = () => active() || (st.gone && st.gone.e === st.me ? st.gone : by(st.me)) || (st.signed && st.signed.e === st.me ? st.signed : null) || (st.invite === st.me ? guest() : null) || {f:st.me.split('@')[0], l:'', e:st.me, role:''};
/* The Edit / View only switch at the bottom right. st.peek shows the project the way a role with View Only on every page sees it.
   It belongs to one person, so signing in as someone else turns it off. It's only for the prototype. */
const peeking = () => !!st.peek && st.peek === st.me && st.project !== 3 && !!active();
function perms(){
  if(st.project === 3) return (role(st.gone && st.gone.role) || role(CO) || {p:CO_P}).p;
  if(peeking()) return Array(16).fill(1);
  const m = active(); return m ? (role(m.role)||{p:Array(16).fill(0)}).p : null;
}
/* The person's role in the open project, shown under their name. Empty if they have no access to it. */
const myRole = () => st.project === 3 ? (role(st.gone && st.gone.role) ? st.gone.role : 'Client Observer') : peeking() ? 'Viewer' : active() ? active().role : '';
const isOwner = () => st.project !== 3 && !peeking() && !!active() && active().role === PO;
const canNav = (n, p) => n[1] === SET ? p[SET] || p[MEM] : p[n[1]];
const first = p => (NAV.find(n => n && canNav(n, p)) || [null])[0];

/* ---------- pages (the part of the address after #) ---------- */
const path = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')) || 'members';
function go(p){ ui.menu = null; ui.key = ''; if(path() === p) render(); else location.hash = '/' + encodeURI(p); }
addEventListener('hashchange', () => { ui.menu = null; M = null; A = {}; D = null;
  if(path() !== 'email/code'){ if(keep && keep.at === path()){ M = keep.M; if(keep.fill) Object.assign(M || A, {code:'481920',err:false,tried:false}); } keep = null; }
  pageUiReset(); scrollTo(0,0); render(); });

const sel = (id, val, ph, opts, act, cls='', top='', end='') => `<div class="sel ${cls}" data-pop><button type="button" class="${val?'':'ph'}" data-a="menu" data-v="${id}" aria-haspopup="listbox" aria-expanded="${ui.menu===id}" ${cls==='sm'?'aria-label="Rows per page"':`aria-label="${esc(ph)}: ${esc(val||'none')}"`}><span class="slv">${esc(val||ph)}</span>${ic('down')}</button>${ui.menu===id?`<div class="pop ${cls==='sm'?'':'w'}" role="listbox">${top}${opts.map(o=>`<button type="button" role="option" aria-selected="${o===val||val==='Role: '+o}" data-a="${act}" data-v="${esc(o)}">${/^(role$|mv:)/.test(id)&&role(o)&&role(o).d?`<span class="ol">${esc(o)}<small>${esc(role(o).d)}</small></span>`:esc(o)}</button>`).join('')}${end}</div>`:''}</div>`;

/* True when the open page is View Only for this person. In Project Settings it follows the open tab. */
const viewOnly = (cur, p) => { if(!p || !cur) return false; if(cur === 'Project Settings') return path() === 'members' ? !isOwner() : path() === 'roles' ? false : p[SET] === 1; const n = NAV.find(x => x && x[0] === cur); return !!n && p[n[1]] === 1; };
function shell(cur, inner, p){
  /* In Project Settings the label sits next to the open tab's title, because each tab has its own access. */
  if(viewOnly(cur, p)) inner = inner.replace(/(<h1>[\s\S]*?)(?=<span class="r |<\/h1>)/, m => m + viewLabel(cur === 'Project Settings' ? 'Only the Project Owner can edit project details, invite members and manage roles.' : undefined));
  const me = person(), proj = p ? 'Project Name '+st.project : '', list = [];
  [1,2].forEach(n => { if(inProj(n, st.me)) list.push(PN(n)); }); if(st.gone && st.gone.e === st.me && st.other || st.signed && st.signed.e === st.me && st.other) list.push(PN(3));
  return `<div class="app"><aside class="side"><div class="top"><img src="assets/logo.png" alt="Agents Only">${list.length?sel('proj', proj, 'Select a project', list, 'proj'):''}</div>
  <nav aria-label="Project">${p ? NAV.map(n => n ? (canNav(n,p) ? `<button data-k="${n[0]}" data-a="nav" data-v="${n[0]}" class="${cur===n[0]?'on'+(n[1]>=SET?' p':''):''}" ${cur===n[0]?'aria-current="page"':''}><span class="ic" style="background-color:${n[3]}"><i style="background-position:${-40*n[2]}px 0"></i></span>${n[0]}</button>`:'') : (NAV.slice(NAV.indexOf(null)+1).some(x=>canNav(x,p))?'<hr>':'')).join('') : ''}</nav>
  <div class="acct" data-pop><button data-a="menu" data-v="acct" aria-expanded="${ui.menu==='acct'}"><span class="av">${esc(ini(me))}</span><span><b style="font-weight:500">${esc(full(me))}</b>${myRole()?`<small>${esc(myRole())}</small>`:''}</span>${ic('down')}</button>${ui.menu==='acct'?'<div class="pop" style="bottom:80px;left:0;right:0"><button data-a="signout">Sign out</button></div>':''}</div></aside>
  <main class="main"><div class="wrap">${inner}</div></main></div>`;
}
const empty = (t, d, b, a, v='') => `<div class="empty"><img src="assets/empty.png" alt=""><h2>${esc(t)}</h2><p>${esc(d)}</p>${b?`<button class="btn s" data-a="${a}" data-v="${esc(v)}">${esc(b)}</button>`:''}</div>`;
const tabs = (cur, p) => `<h1>Project Settings</h1><div class="box"><div class="tabs" role="tablist">${p[SET]?`<button role="tab" aria-selected="${cur===0}" class="${cur===0?'on':''}" data-a="go" data-v="details">Project Details</button>`:''}${p[MEM]?`<button role="tab" aria-selected="${cur===1}" class="${cur===1?'on':''}" data-a="go" data-v="members">Project Members</button>`:''}</div>`;
const BD = {Active:'g',Inactive:'',Invited:'b',Expired:''};
/* Inactive: joined, but no sign-in for 90 days. They keep their access, so everything else treats them as Active (m.s). */
const status = m => m.s === 'Active' && m.e !== st.me && m.seen && Date.now() - m.seen >= 90*864e5 ? 'Inactive' : m.s;
const INACT = 'Hasn’t signed in for 90 days.<br>Still has access to this project.';
const badge = (m, tip) => { const s = status(m), b = `<span class="bdg ${BD[s]}">${s}</span>`; return tip && s === 'Inactive' ? `<span class="lock ina" tabindex="0">${b}<span class="tt" role="tooltip">${INACT}</span></span>` : b; };

const byName = (a, b) => full(a).localeCompare(full(b)) * (ui.sort === 'asc' ? 1 : -1);
/* Search field with a clear button. The button only shows when the field has text. */
const SX = (input, key, v) => `<span class="sx">${input}${v?`<button type="button" class="sxb" data-a="clr" data-v="${key}" aria-label="Clear search">${ic('close','#667085')}</button>`:''}</span>`;
/* The rows to show: matches for the search, sorted by name. */
/* The role filter works together with the search. It goes back to All if the role is deleted. */
const shown = () => { const q = ui.q.trim().toLowerCase(); if(ui.rf && !role(ui.rf)) ui.rf = ''; return st.members.filter(m => (!ui.rf || m.role === ui.rf) && (!q || full(m).toLowerCase().includes(q) || m.e.toLowerCase().includes(q))).sort(byName); };
function membersPage(p){
  const own = isOwner(), all = shown(), n = Math.max(1, Math.ceil(all.length/ui.per)); ui.page = Math.min(ui.page, n);
  const rows = all.slice((ui.page-1)*ui.per, ui.page*ui.per);
  return tabs(1,p) + `<div class="hd"><h2>Project Members</h2>${own?'<button class="btn s" data-a="go" data-v="roles">Manage Roles</button><button class="btn p" data-a="invite">Invite New</button>':''}</div>
  <div class="srch"><div class="sbx"><label>${ic('search','#667085')}<input class="in" data-i="U.q" value="${esc(ui.q)}" placeholder="Search by name or email" aria-label="Search by name or email" autocomplete="off"></label>${ui.q?`<button data-a="clearq" aria-label="Clear search">${ic('close','#667085')}</button>`:''}</div>${sel('rf','Role: '+(ui.rf||'All'),'Filter by role',['All',...st.roles.map(r=>r.n)],'rolef')}</div>
  ${all.length?`<table><thead><tr><th aria-sort="${ui.sort}ending"><button class="srt ${ui.sort}" data-a="sort" aria-label="Name, sorted ${ui.sort==='asc'?'A to Z':'Z to A'}">Name<svg viewBox="0 0 10 14" aria-hidden="true"><path class="u" d="M5 1 9 6H1z"/><path class="d" d="M5 13 1 8h8z"/></svg></button></th><th>Email</th><th>Role</th><th>Status</th>${own?'<th><span class="vh" aria-label="Options"></span></th>':''}</tr></thead><tbody>${rows.map(m => `<tr data-k="${esc(m.e)}"><td><span class="nm"><span class="av">${esc(ini(m))}</span>${esc(full(m))}</span></td><td>${esc(m.e)}</td><td><span class="rl">${esc(m.role)}${m.role===PO?LOCK(own?'You can’t be removed or change your own role. To hand over this project, contact Agents Only.':'The Project Owner can’t be removed from this project.'):''}</span></td><td>${badge(m,1)}</td>${own?`<td class="act" data-pop>${m.role===PO?'':`<button class="dots" data-a="menu" data-v="m:${esc(m.e)}" aria-label="Options for ${esc(full(m))}" aria-haspopup="menu" aria-expanded="${ui.menu==='m:'+m.e}">${ic('dots')}</button>${ui.menu==='m:'+m.e?memberMenu(m):''}`}</td>`:''}</tr>`).join('')}</tbody></table>
  <div class="pg"><button class="sq" data-a="page" data-v="${ui.page-1}" ${ui.page<2?'disabled':''} aria-label="Previous page">${ic('left')}</button><span class="no">${Array.from({length:n},(_,i)=>`<button data-a="page" data-v="${i+1}" class="${ui.page===i+1?'on':''}">${i+1}</button>`).join('')}</span><button class="sq" data-a="page" data-v="${ui.page+1}" ${ui.page>=n?'disabled':''} aria-label="Next page">${ic('right')}</button>${sel('per', ui.per+'/page','Rows',['10/page','25/page','50/page'],'per','sm')}</div>`:`<div class="none" role="status"><b>No members found</b>${ui.rf&&ui.q.trim()?'Try another search, or choose another role.':ui.rf?'No one has this role yet. Choose another role.':'Check the spelling, or search for another name or email.'}</div>`}</div>`;
}
const mi = (a,v,i,t) => `<button role="menuitem" data-a="${a}" data-v="${esc(v)}">${i16(i)}${t}</button>`;
const memberMenu = m => `<div class="pop" role="menu">${mi('details',m.e,'eye','View details')}${m.s==='Active'?mi('change',m.e,'edit','Change role')+mi('remove',m.e,'trash','Remove from project'):m.s==='Invited'?mi('resend',m.e,'refresh','Resend invitation')+mi('revoke',m.e,'slash','Revoke invitation'):mi('again',m.e,'refresh','Send new invitation')+mi('unlist',m.e,'trash','Remove from list')}</div>`;

function detailsPage(p){
  const own = p[SET] === 2, d = own ? (D = D || clone(st.det)) : st.det, dis = own ? '' : 'disabled';
  const row = (a,b) => `<div class="kvr"><span>${a}</span><span>${esc(b)}</span></div>`, sec = x => `<div class="sec">${x}</div>`;
  const sw = (k,t,on) => `<button class="sw" role="switch" aria-checked="${on}" data-a="sw" data-v="${k}"><i></i>${t}</button>`;
  return tabs(0,p) + `<div class="det"><div class="hh"><h2>Project Details</h2>${own?sw('active',st.active?'Active':'Inactive',st.active):`<span class="bdg lg ${st.active?'g':''}">${st.active?'Active':'Inactive'}</span>`}</div>
  <div class="secs">${sec(`<span>Details</span><label class="f"><span>Project name</span><input class="in" data-i="D.name" value="${esc(d.name)}" ${dis}></label><label class="f"><span>Description</span><textarea class="in" data-i="D.desc" ${dis}>${esc(d.desc)}</textarea></label><label class="f"><span>Project ID</span><input class="in" value="ExampleProjectId1234" disabled></label><label class="f"><span>Handle contacts link</span><input class="in" data-i="D.url" value="${esc(d.url)}" ${dis}></label>${own?`<div><span class="lb">Upload project image (optional)</span><button class="upl" data-a="np" data-v="Uploading an image">${ic('up','#667085')}<br><span class="lk">Click to upload</span> or drag and drop<br>SVG, PNG, JPG or GIF (max. 5MB/file)</button></div>`:''}`)}
  ${sec(row('Task Type','Data Labeling'))}${sec(row('Payout Timing','Real-time Pay'))}
  ${own?sec(`<span>Verification Required</span>${sw('ver','Full verification',d.ver)}`)+sec(`<span>Contact Type</span><div style="display:flex;gap:48px">${['Inbound','Outbound','Both'].map(c=>`<label style="display:flex;gap:8px;align-items:center;font-weight:500"><input type="radio" class="rad" name="ct" data-a="ct" data-v="${c}" ${d.contact===c?'checked':''} style="${d.contact===c?'border-color:#6938ef;background:radial-gradient(circle,#6938ef 0 5.5px,#fff 6px)':''}">${c}</label>`).join('')}</div>`)+sec(`<span>Hiring Status</span>${sw('hiring','Hiring',d.hiring)}`):sec(row('Full verification',d.ver?'Required':'Not required'))+sec(row('Contact Type',d.contact))+sec(row('Hiring Status',d.hiring?'Hiring':'Not hiring'))}
  ${sec(row('Agent Location','Canada, Mexico, US'))}
  ${sec('<span>Times of Operation (PDT - PST)</span>'+['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map((x,i)=>row(x,i<5?'9:00 am – 5:00 pm':'Closed')).join(''))}</div>
  ${own?`<div style="display:flex;justify-content:flex-end;gap:20px"><button class="btn do" data-a="np" data-v="Deleting a project">Delete Project</button><button class="btn p" data-a="savedet" ${JSON.stringify(D)===JSON.stringify(st.det)?'disabled':''}>Save Changes</button></div>`:''}</div></div>`;
}
const cnt = n => st.members.filter(m => m.role === n && m.s === 'Active').length;
const mem = n => n ? n+' member'+(n>1?'s':'') : 'No members';
const lvl = (v) => v ? `<span class="bdg ${v===2?'g':''}">${LV[v]}</span>` : '<span class="noacc">No Access</span>';
function rolesPage(){
  return `<h1><button class="back" data-a="go" data-v="members" aria-label="Back to Project Members">${ic('back','currentColor',24)}</button>Manage Roles<button class="btn p r" data-a="create">${ic('plus','#fff')}Create New Role</button></h1>
  <div class="box rtw"><div class="rt" id="rt" style="--cw:${ui.cw||172}px" tabindex="0" role="region" aria-label="Roles and their access"><table><thead><tr><th>Page</th>${st.roles.map(r=>`<th data-k="${esc(r.n)}"><div>${r.d?`<span class="lock rw" tabindex="0"><span class="rn">${esc(r.n)}</span><span class="tt" role="tooltip">${r.n.length>16?`<b>${esc(r.n)}</b><br>`:''}${esc(r.d)}</span></span>`:`<span class="rn" title="${esc(r.n)}">${esc(r.n)}</span>`}${r.n===PO?LOCK('This role can’t be edited or deleted. It always has full access.'):`<button class="dots" data-a="edit" data-v="${esc(r.n)}" title="Edit role" aria-label="Edit ${esc(r.n)}">${i16('edit')}</button>`}</div></th>`).join('')}</tr><tr class="mc"><th>Members</th>${st.roles.map(r=>`<td data-k="${esc(r.n)}">${cnt(r.n)}</td>`).join('')}</tr></thead><tbody>${PAGES.map((x,i)=>`<tr><td>${x}</td>${st.roles.map(r=>`<td data-k="${esc(r.n)}">${lvl(r.p[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div><i class="fd"></i></div>`;
}

/* ---------- sign-in pages and emails ---------- */
const auth = (t, sub, body, foot, extra='') => `<div class="app"><main class="auth"><div class="card"><div class="h"><img src="assets/logo.png" alt="Agents Only"><h1>${esc(t)}</h1>${sub?`<p>${esc(sub)}</p>`:''}</div>${body?`<form class="fm" novalidate>${body}</form>`:''}${foot?`<div class="ft">${foot}</div>`:''}${extra}</div></main></div>`;
const pwd = (k, l, e) => `<label class="f"><span>${l}</span><span class="pw" style="margin:0;display:block"><input class="in ${e?'bad':''}" type="${A['s'+k]?'text':'password'}" data-i="A.${k}" value="${esc(A[k])}" autocomplete="off"><button type="button" data-a="eye" data-v="${k}" aria-label="${A['s'+k]?'Hide':'Show'} ${l.toLowerCase()}">${ic('eye','#98a2b3',16,1.66)}</button></span>${e?`<div class="hint bad">${e}</div>`:''}</label>`;
const locked = e => `<label class="f"><span>Email</span><input class="in" value="${esc(e)}" disabled><div class="hint">Your invitation was sent to this email.</div></label>`;
const pwOk = s => { s = s||''; const k = [/[a-z]/,/[A-Z]/,/\d/,/[^A-Za-z0-9]/].map(r=>r.test(s)); return {len:s.length>=8, k, ok:s.length>=8 && k.filter(Boolean).length>=3}; };
const CODE_ERR = 'This code is wrong or has expired. Check it or <button type="button" class="lk" data-a="resendcode">resend a new code</button>.';
const signin = 'Have an account already? <button class="lk" data-a="login">Sign in</button>';
function linkState(){ if(st.link) return st.link; const m = by(st.invite); return !m ? 'revoked' : m.s === 'Expired' ? 'expired' : m.s === 'Active' ? 'accepted' : 'ok'; }
function codePage(e){ return auth('Verify Your Identity', 'Please check your email.\nWe’ve sent a code to '+e, `<label class="f"><span>6-digit code</span><input class="in ${A.err?'bad':''}" data-i="A.code" value="${esc(A.code)}" inputmode="numeric" maxlength="6" autocomplete="off">${A.err?`<div class="hint bad">${CODE_ERR}</div>`:`<div class="hint">${A.re?'We sent a new code. ':''}The code expires in 5 minutes.</div>`}</label>${path()==='login/code'?'<label class="ck"><input type="checkbox">Remember this device for 30 days</label>':''}<button class="btn p" data-a="acode">Continue</button>`, 'Didn’t receive a code? <button class="lk" data-a="resendcode">Resend</button>'); }
/* The invited person, even after the invitation was revoked. */
const guest = () => by(st.invite) || (st.guest && st.guest.e === st.invite ? st.guest : {f:'John',l:'Doe',e:st.invite,role:PM,exp:days(7)});
function invitePage(sub){
  const s = linkState(), m = by(st.invite), foot = st.signed ? '<button class="lk" data-a="myprojects">Go to my projects</button>' : signin;
  if(s === 'expired') return auth('This invitation has expired','Ask the Project Owner to send you a new one.','',foot);
  if(s === 'revoked') return auth('This invitation is no longer valid','Check your email for a newer invitation, or ask the Project Owner to send you a new one.','',foot);
  if(s === 'accepted') return auth('You already joined this project','Sign in to open it.','<button class="btn p" data-a="login">Sign in</button>');
  if(s === 'other') return auth('This invitation is for a different email',`You’re signed in as ${st.me}. Switch to the account that received the invitation.`,'<button class="btn p" data-a="switch">Switch account</button>','<button class="lk" data-a="myprojects">Go to my projects</button>');
  if(sub === 'create'){
    if(A.name === undefined) A.name = full(m);
    const r = pwOk(A.pw), y = v => v?'class="y"':'';
    return auth('Create Account','',`<label class="f"><span>Full name</span><input class="in ${A.tried&&!A.name.trim()?'bad':''}" data-i="A.name" value="${esc(A.name)}">${A.tried&&!A.name.trim()?'<div class="hint bad">Enter your full name.</div>':''}</label>${locked(m.e)}${pwd('pw','Password',A.tried&&!r.ok?'Choose a stronger password.':'')}${pwd('pw2','Confirm password',A.tried&&r.ok&&A.pw!==A.pw2?'The passwords don’t match.':'')}<button class="btn p" data-a="mkacct">Continue</button>`,'',
      A.f==='pw'||(A.tried&&!r.ok)?`<div class="rules"><p>Your password must contain:</p><p ${y(r.len)}>At least 8 characters</p><p>At least 3 of the following:</p><ul><li ${y(r.k[0])}>Lower case letters (a-z)</li><li ${y(r.k[1])}>Upper case letters (A-Z)</li><li ${y(r.k[2])}>Numbers (0-9)</li><li ${y(r.k[3])}>Special characters (e.g. !@#$%^&*)</li></ul></div>`:'');
  }
  if(sub === 'login') return auth('Client Login','',`${locked(m.e)}<button class="btn p" data-a="iemail">Continue</button>`);
  if(sub === 'password') return pwPage('ilogin');
  if(sub === 'code') return codePage(m.e);
  return auth('You’re Invited',`This invitation expires on ${fmt(m.exp)}.`,`<div class="inv"><div>Project<b>${PN()}</b></div><div>Role<b>${esc(m.role)}</b></div><div>Invited by<b>${esc(full(owner()))}</b></div><div>Email<b>${esc(m.e)}</b></div></div><button class="btn p" data-a="accept">Accept invitation</button>`);
}
/* Email and password are separate steps, like the current login. */
const pwPage = act => auth('Client Login','',`${pwd('pw','Password',A.tried&&!A.pw?'Enter your password.':'')}<button type="button" class="lk fp" data-a="np" data-v="Resetting a password">Forgot password</button><button class="btn p" data-a="${act}">Continue</button>`);
function loginPage(){
  if(A.email === undefined) A.email = st.loginAs || '';
  const bad = A.tried && !okMail(A.email);
  return auth('Client Login','',`<label class="f"><span>Email</span><input class="in ${bad?'bad':''}" data-i="A.email" value="${esc(A.email)}" inputmode="email" placeholder="name@company.com">${bad?'<div class="hint bad">Enter a valid email address.</div>':''}</label><button class="btn p" data-a="lemail">Continue</button>`);
}
const mail = (t, b, foot='') => `<div class="app"><main class="mail"><article><img src="assets/logo.png" alt="Agents Only"><h1>${esc(t)}</h1>${b}<p class="cl">Cheers,\nYour Agents Only team</p>${foot}</article></main></div>`;
function mailInvite(){
  const m = guest(), o = full(owner()), u = 'https://clients.example.com/invitation/example-link';
  return mail(o+' invited you to '+PN(),`<p>Hi ${esc(m.f)},</p><p>${esc(o)} invited you to join ${PN()} in the Client Portal as ${esc(an(m.role))}.</p><p>Accept the invitation by ${fmt(m.exp)}. The link only works for ${esc(m.e)}.</p><p>If you weren’t expecting this email, you can ignore it.</p><button class="btn p" data-a="openinv">View invitation</button>`,`<div class="fo">If the button doesn’t work, paste this link into your browser:<br><button class="lk" data-a="openinv">${u}</button></div>`);
}
const mailRemoved = () => mail('You were removed from '+PN(),`<p>Hi ${esc((st.gone||{f:'Jessica'}).f)},</p><p>You can no longer open this project in the Client Portal. Your Agents Only account and any other projects haven’t changed.</p><p>If you think this is a mistake, contact the Project Owner.</p>`);
/* Sent to the person whose role changed, including when their old role is deleted. st.moved keeps who it was and both roles. */
const movedTo = (m, was) => ({f:m.f,l:m.l,e:m.e,was,now:m.role,p:role(m.role).p.slice()});
function mailRole(){
  const m = st.moved || movedTo({f:'Jessica',l:'Chow',e:'jessica@oakwellretail.com',role:PM}, CO), l = v => PAGES.filter((_,i) => m.p[i] === v).join(', '), row = (t, v) => l(v) ? `<div><b>${t}</b>${l(v)}</div>` : '';
  return mail('Your role in '+PN()+' has changed',`<p>Hi ${esc(m.f)},</p><p>Your role is now ${esc(m.now)}. Before, it was ${esc(m.was)}.</p><div class="acs">${row('You can edit',2)}${row('You can view',1)}</div><p>If you think this is a mistake, contact the Project Owner.</p><button class="btn p" data-a="asmoved">Open Client Portal</button>`);
}
/* st.mailed: k is 'in' for signing in or 'change' for confirming a change, n is the person, at is the page with the code step. */
function mailCode(){
  const c = st.mailed || {k:'in',n:'John Doe',at:'login/code'}, chg = c.k === 'change', hi = c.n.split(' ')[0];
  return mail(chg ? 'Confirm it’s you' : 'Your verification code',`<p>Hi${hi ? ' '+esc(hi) : ''},</p><p>${chg ? `Enter this code to confirm a change to members or roles in ${PN()}.` : 'Enter this code to sign in to the Client Portal.'}</p><div class="cod">481920</div><p>The code expires in 5 minutes. If you ask for a new code, this one stops working.</p><p>If this wasn’t you, don’t share the code. ${chg ? 'Someone may be using your account, so change your password and contact Agents Only.' : 'Someone may know your password, so change it.'}</p>`);
}

/* ---------- pop-ups ---------- */
const okMail = s => /^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/i.test((s||'').trim());
/* Free email providers. Company domains hosted by one of them still work. */
const FREE = /@(gmail|googlemail|yahoo|ymail|rocketmail|outlook|hotmail|live|msn|icloud|me|mac|aol|proton|protonmail|pm|gmx|mail|zohomail|yandex|tutanota|tuta)\.(com?\.)?[a-z]{2,3}$/i;
/* Example emails that already have another kind of account. */
const TAKEN = {'alex@maplecrestcx.com':'agent','maya@harborlinecx.com':'client','noah@agentsonly.com':'staff'};
const MAIL = {
  '4a':'Enter a valid email address.', '4b':'This person is already a member of this project.', '4c':'This person already has a pending invitation. You can resend it from Project Members.',
  '4d':'Enter a work email. Personal emails, such as Gmail or Yahoo, can’t be invited.', '4e':'This email is already used by an agent. Enter a different email.',
  '4f':'This email is already part of another client. Enter a different email.', '4g':'This email is already used by an Agents Only staff account. Enter a different email.'
};
function mailBad(s){
  if(!okMail(s)) return '4a';
  const m = by(s), t = TAKEN[s.trim().toLowerCase()];
  return m && m.s === 'Active' ? '4b' : m && m.s === 'Invited' ? '4c' : FREE.test(s.trim()) ? '4d' : t ? {agent:'4e',client:'4f',staff:'4g'}[t] : '';
}
const mailErr = s => MAIL[mailBad(s)] || '';
const kv = (a,b) => `<div class="kv"><small>${a}</small><b>${esc(b)}</b></div>`;
function summary(n){
  const r = role(n), l = v => PAGES.filter((_,i)=>r.p[i]===v).join(', ');
  return `<div class="sum"><div class="cap">What ${esc(an(n))} can access</div>${(l(2)?kv('Can edit',l(2)):'')+(l(1)?kv('View only',l(1)):'')+(l(0)?kv('No access',l(0)):'')}</div>`;
}
const alertBox = (t, d, red) => `<div class="al ${red?'r':''}" role="status">${red?ic('err','#d92d20'):ic('warn','#dc6803')}<div><b>${esc(t)}</b>${esc(d)}</div></div>`;
const foot = (a, b, act, off, red, sec='close') => `<footer><button type="button" class="btn" data-a="${sec}">${a}</button><button class="btn ${red?'d':'p'}" data-a="${act}" ${off?'disabled':''}>${b}</button></footer>`;
const dlg = (t, b, f, n) => `<div class="ov"><form class="dlg ${n?'n':''}" role="dialog" aria-modal="true" aria-label="${esc(t)}" novalidate data-k="${M.t}"><header><h2>${esc(t)}</h2><button type="button" data-a="close" aria-label="Close">${XC}</button></header><div class="bd">${b}</div>${f}</form></div>`;
const rolePick = (l, k, opts) => `<div><span class="lb">${l}</span>${sel('role', M.role, 'Select a role', opts, 'pickrole', M.tried && !M.role ? 'bad' : '', NEWROLE)}${need(M.role, l === 'Role' ? 'Select a role.' : 'Select a new role.')}</div>`;
const NEWROLE = `<button type="button" role="option" aria-selected="false" class="add" data-a="create">${ic('plus','#5028cd')}Create New Role</button>`;
/* Deleting a role: everyone who has it, invitations included, needs a new one first. */
/* Active members first, then pending and expired invitations, each A to Z. */
const GROUP = ['Active','Invited','Expired'];
const holders = n => st.members.filter(m => m.role === n).sort((a,b) => GROUP.indexOf(a.s) - GROUP.indexOf(b.s) || full(a).localeCompare(full(b)));
const plural = (n, a, b) => n ? n+' '+(n > 1 ? b : a) : '';
/* Expired invitations don't need a new role: they're removed from the list with the role. */
const movers = n => holders(n).filter(m => m.s !== 'Expired');
function holderRow(m){
  if(m.s === 'Expired') return `<li data-k="${esc(m.e)}"><div class="pn"><b>${esc(full(m))}</b><span class="bdg">Expired</span><small>${esc(m.e)}</small></div><div class="gonow"><b>Will be removed from the list</b><div class="hint">To invite this person again, send a new invitation.</div></div></li>`;
  const v = M.mv[m.e], inv = m.s !== 'Active', off = 'Revoke invitation', d = v && v !== '-' && !inv ? {up:'Access will increase.',down:'Access will decrease.',mix:'Access will change.'}[diff(m.role, v)] || 'Access stays the same.' : '';
  return `<li data-k="${esc(m.e)}"><div class="pn"><b>${esc(full(m))}</b>${inv?`<span class="bdg ${BD[m.s]}">${m.s}</span>`:''}<small>${esc(m.e)}</small></div><div>${sel('mv:'+m.e, v === '-' ? off : v, 'Select a role', st.roles.map(r=>r.n).filter(n=>n!==PO&&n!==M.old), 'mvrole', M.tried && !v ? 'bad' : '', NEWROLE, inv ? `<button type="button" role="option" aria-selected="${v==='-'}" class="rv" data-a="mvrole" data-v="-">${off}</button>` : '')}${need(v,'Select a role.')}${d?`<div class="hint">${d}</div>`:''}</div></li>`;
}
const who = m => `<div class="sum">${kv('Member',full(m)+' ('+m.e+')')}${kv('Current role',m.role)}</div>`;
const nameUsed = () => { const n = (M.name||'').trim().replace(/\s+/g,' ').toLowerCase(); return st.roles.some(r => r.n.toLowerCase() === n && r.n !== M.old); };
/* People can type past a limit but can't save. The counter only shows once they're over it: red, on the right, under a red field. Names: 60. Longer text: 150. */
const LIM = {name:60, first:60, last:60, desc:150, why:150}, size = k => (M[k]||'').trim().length, over = (...k) => k.some(x => size(x) > LIM[x]);
const cntr = k => over(k) ? `<div class="hint bad cnt" role="status">${size(k)}/${LIM[k]}<span class="vh"> characters. Make it shorter.</span></div>` : '';
const editDirty = () => { const r = role(M.old); return M.name.trim() !== r.n || (M.desc||'').trim() !== (r.d||'') || JSON.stringify(M.p) !== JSON.stringify(r.p); };
/* Pop-up buttons are always enabled. If something is missing, show an error on it and move to the first one. */
const need = (v, t) => M.tried && !String(v||'').trim() ? `<div class="hint bad" role="alert">${t}</div>` : '';
function missing(){ M.tried = true; if('email' in M) M.seen = true;
  setTimeout(() => { const t = document.querySelector('.dlg .in.bad, .dlg .sel.bad>button, .dlg .perm.bad input:checked, .dlg .hint.bad'); if(!t) return; if(t.matches('input,button,textarea')) t.focus({preventScroll:true}); const p = t.closest('.perm'); (p ? p.parentElement.querySelector('.hint.bad') : t).scrollIntoView({block:'center'}); }, 0); }
const ready = {
  change: () => !!M.role, remove: () => M.why.trim() && !over('why'),
  invite: () => M.first.trim() && M.last.trim() && !over('first','last') && !mailErr(M.email) && M.role,
  create: () => M.name.trim() && !nameUsed() && !over('name','desc') && M.p.some(Boolean), edit: () => M.name.trim() && !nameUsed() && !over('name','desc') && M.p.some(Boolean) && editDirty(),
  del: () => movers(M.old).every(m => M.mv[m.e]),
  code: () => st.backup ? (M.code||'').trim().toLowerCase() === typeWord() : /^\d{6}$/.test(M.code||'') && !M.err
};
function modal(){
  if(!M) return '';
  const m = M.e && by(M.e);
  if(M.t === 'invite'){
    const e = M.email.trim() ? (M.seen ? mailErr(M.email) : '') : M.tried ? 'Enter an email address.' : '', f = need(M.first,'Enter a first name.') || cntr('first'), l = need(M.last,'Enter a last name.') || cntr('last');
    return dlg('Invite New',`<p>They can access this project only after they accept the invitation. The invitation expires in 7 days.</p><div class="two"><label class="f"><span>First name</span><input class="in ${f?'bad':''}" data-i="M.first" value="${esc(M.first)}" placeholder="Enter first name">${f}</label><label class="f"><span>Last name</span><input class="in ${l?'bad':''}" data-i="M.last" value="${esc(M.last)}" placeholder="Enter last name">${l}</label></div><label class="f"><span>Email</span><input class="in ${e?'bad':''}" data-i="M.email" value="${esc(M.email)}" inputmode="email" placeholder="name@company.com" aria-invalid="${!!e}">${e?`<div class="hint bad" role="alert">${e}</div>`:''}</label>${rolePick('Role','role',st.roles.map(r=>r.n).filter(n=>n!==PO))}${st.roles.length===1?'<div class="hint" style="margin-top:-14px">This project has no roles to give yet. Create one in the list.</div>':''}${M.role?summary(M.role):''}`, foot('Cancel','Send invite','send'));
  }
  if(M.t === 'details'){
    const r = role(m.role), l = v => PAGES.filter((_,i) => r.p[i] === v).join(', '), row = (v, i, t) => l(v) ? `<div${v?'':' class="no"'}><dt>${i16(i)}${t}</dt><dd>${l(v)}</dd></div>` : '';
    return dlg('Member details',`<div class="pp1"><span class="av">${esc(ini(m))}</span><div><b>${esc(full(m))}${badge(m)}</b><span>${esc(m.e)}</span></div></div>
    <section class="uac" aria-label="Role and access"><div class="uah"><div><b><span class="vh">Role: </span>${esc(r.n)}</b>${r.d?`<p>${esc(r.d)}</p>`:''}</div>${m.s==='Active'?`<button type="button" class="btn s" data-a="change" data-v="${esc(m.e)}">Change role</button>`:''}</div><dl>${row(2,'edit','Can edit')}${row(1,'eye','View only')}${row(0,'slash','No access')}</dl></section>
    ${status(m)==='Inactive'?`<p class="by1">Last signed in on ${fmt(m.seen)}.</p>`:m.s==='Active'?'':`<p class="by1">The invitation ${m.s==='Invited'?'expires':'expired'} on ${new Date(m.exp).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}.</p>`}`,'');
  }
  if(M.t === 'change'){
    let a = '';
    if(M.role){ const x = diff(m.role, M.role); a = x==='up' ? alertBox('Access will increase',`${full(m)} will be able to see and edit more of this project.`) : x==='down' ? alertBox('Access will decrease',`${full(m)} will lose access to some pages.`) : x==='mix' ? alertBox('Access will change',`${full(m)} will get more access to some pages and less to others.`) : `<div class="al n" role="status">${ic('info')}<div><b>Access stays the same</b>${esc(m.role)} and ${esc(M.role)} have the same permissions.</div></div>`; }
    return dlg('Change role',`<p>The new role starts as soon as you change it.</p>${who(m)}${rolePick('New role','role',st.roles.map(r=>r.n).filter(n=>n!==PO&&n!==m.role))}${a}${M.role?summary(M.role):''}`, foot(M.from?'Back':'Cancel',needsCode()?'Continue':'Change role','dochange'));
  }
  if(M.t === 'code'){
    const x = M.for === 'del', p = M.for === 'person', r = M.for === 'remove', bad = M.err||(M.tried&&!ready.code());
    const to = r?`remove ${esc(full(by(M.e)))} from this project`:x?'delete this role':p?`change ${esc(full(by(M.e)))}’s role`:'change this role', f = foot(M.prev?'Back':'Cancel',r?'Remove':x?'Delete role':p?'Change role':'Apply changes','checkcode',0,x||r,M.prev?'backcode':'close');
    if(st.backup) return dlg('Confirm this change',`<p>To ${to}, type <b>${typeWord()}</b> below.</p><label class="f"><span>Type “${typeWord()}” to confirm</span><input class="in ${bad?'bad':''}" data-i="M.code" value="${esc(M.code)}" autocomplete="off" autocapitalize="off" spellcheck="false">${bad?`<div class="hint bad" role="alert">Type “${typeWord()}” to confirm.</div>`:''}</label>`, f);
    return dlg('Confirm it’s you',`<p>To ${to}, enter the 6-digit code we sent to ${esc(st.me)}. We won’t ask again for 2 hours.</p><label class="f"><span>Email code</span><input class="in ${bad?'bad':''}" data-i="M.code" value="${esc(M.code)}" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="Enter 6-digit code">${M.err?`<div class="hint bad" role="alert">${CODE_ERR}</div>`:M.tried&&!ready.code()?`<div class="hint bad" role="alert">Enter the 6-digit code. <button type="button" class="lk" data-a="resendcode">Resend code</button></div>`:`<div class="hint">${M.re?'We sent a new code. ':'Didn’t get the code? '}<button type="button" class="lk" data-a="resendcode">Resend code</button></div>`}</label>`, f);
  }
  if(M.t === 'remove') return dlg('Remove from project?',`<p>You can invite this person again later.</p>${who(m)}${alertBox('Access ends immediately',`${full(m)} will lose access to this project. Their account and other projects won’t change.`,1)}<label class="f"><span>Reason</span><textarea class="in ${M.tried&&!M.why.trim()||over('why')?'bad':''}" data-i="M.why" placeholder="Enter a reason" aria-invalid="${over('why')}">${esc(M.why)}</textarea>${need(M.why,'Enter a reason.')||cntr('why')}</label>`, foot('Cancel',needsCode()?'Continue':'Remove','doremove',0,!needsCode()));
  if(M.t === 'create' || M.t === 'edit'){
    const c = M.t === 'create', e = nameUsed() ? 'This role name is already in use. Choose another name.' : (M.tried || !c) && !M.name.trim() ? 'Enter a role name.' : '', pe = (M.tried || !c) && !M.p.some(Boolean);
    return dlg(c?'Create New Role':'Edit role',`<p>${c?'A new role starts with no access. Choose what it can see or edit.':'Changes apply to everyone with this role.'}</p><label class="f"><span>Role name</span><input class="in ${e||over('name')?'bad':''}" data-i="M.name" value="${esc(M.name)}" placeholder="Enter a role name" aria-invalid="${!!e||over('name')}">${e?`<div class="hint bad" role="alert">${e}</div>`:cntr('name')}</label><label class="f"><span>Description (optional)</span><textarea class="in ${over('desc')?'bad':''}" data-i="M.desc" placeholder="Enter a description" aria-invalid="${over('desc')}">${esc(M.desc||'')}</textarea>${cntr('desc')}</label><div><div class="perm ${pe?'bad':''}"><table><thead><tr><th>Page</th>${LV.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${PAGES.map((x,i)=>`<tr><td>${x}</td>${LV.map((l,v)=>(i===MEM||i===SET)&&v===2?`<td><span class="lock" tabindex="0" role="img" aria-label="${x}: ${l} isn’t available. ${ONLYPO(x)}"><input type="radio" disabled><span class="tt" role="tooltip">${ONLYPO(x)}</span></span></td>`:`<td><input type="radio" name="p${i}" data-a="lvl" data-v="${i},${v}" aria-label="${x}: ${l}" ${M.p[i]===v?'checked':''}></td>`).join('')}</tr>`).join('')}</tbody></table></div>${!c&&M.tried&&!editDirty()?'<div class="hint bad" role="alert">Nothing has changed yet. Change the name, the description or the access to at least one page.</div>':''}${pe?'<div class="hint bad" role="alert">Choose View Only or Edit Access for at least one page.</div>':''}</div>`, foot('Cancel',c?'Create role':'Continue',c?'docreate':'review').replace('<footer>', c?'<footer>':'<footer class="del"><button type="button" class="btn do" data-a="del">Delete role</button>'));
  }
  if(M.t === 'confirm'){
    const r = role(M.old), rows = PAGES.map((x,i)=>[x,r.p[i],M.p[i]]).filter(x=>x[1]!==x[2]).map(x=>[x[0],LV[x[1]],LV[x[2]]]); if(M.name.trim()!==r.n) rows.unshift(['Role name',r.n,M.name.trim()]); const nd = (M.desc||'').trim(); if(nd!==(r.d||'')) rows.splice(M.name.trim()!==r.n?1:0,0,['Description',r.d||'None',nd||'None']);
    return dlg('Confirm role changes',`<p>Everyone with this role gets the new permissions straight away.</p><div class="sum">${kv('Role',r.n)}${kv('People affected',mem(cnt(r.n)))}</div><div class="perm chg"><table><thead><tr><th>Permission</th><th>Before</th><th>After</th></tr></thead><tbody>${rows.map(x=>`<tr>${x.map(y=>`<td>${esc(y)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`, foot('Back',needsCode()?'Verify &amp; apply changes':'Apply changes','verify',0,0,'backedit'));
  }
  if(M.t === 'del'){
    const l = holders(M.old), c = l.filter(m => m.s === 'Active').length, i = l.filter(m => m.s === 'Invited').length, x = l.length-c-i;
    if(!l.length) return dlg(`Delete ${M.old}?`,'<p>No one has this role, so no one will lose access. You can’t undo this.</p>', foot('Back','Delete role','dodelete',0,1,'backedit'),1);
    const n = l.length-x, p = [plural(c,'person','people'), plural(i,'pending invitation','pending invitations')].filter(Boolean).join(' and ');
    return dlg(`Delete ${M.old}?`,`<p>${n?`${p} ${n>1?'have':'has'} this role. Choose a new role for ${n===1?'them':i?'each one':'each person'}. `:'No members have this role. '}${x?`${plural(x,'expired invitation','expired invitations')} will be removed. `:''}You can’t undo this.</p><ul class="mvl">${l.map(holderRow).join('')}</ul>`, foot('Back',n&&needsCode()?'Continue':'Delete role','delcode',0,!(n&&needsCode()),'backedit'));
  }
}
/* Changing who has access, or what they can access, needs an email code. A correct code then covers 2 hours of actual time for this person.
   The 2 hours don't restart, and signing out doesn't change them. */
const CODE_LASTS = 2*36e5;
const trusted = () => !st.backup && !!st.codeOk && st.codeOk.e === st.me && Date.now() - st.codeOk.at < CODE_LASTS;
const needsCode = () => !!st.backup || !trusted();
/* Backup if codes can't be sent outside login: type what you're about to do. It's asked every time. */
const typeWord = () => ({del:'delete role',person:'change role',remove:'remove'}[M.for] || 'apply changes');
function diff(a, b){ let u=0,d=0; const x=role(a)?role(a).p:Array(16).fill(0), y=role(b).p; x.forEach((v,i)=>{ if(y[i]>v)u++; if(y[i]<v)d++; }); return u&&d?'mix':u?'up':d?'down':''; }

/* ---------- which Figma screen is this? ---------- */
const m1 = m => ({Active:'8a',Inactive:'8b',Invited:'6c',Expired:'7b'})[status(m)];
function screenKey(){
  if(M) switch(M.t){
    case 'invite': { const e = M.seen && M.email ? mailErr(M.email) : ''; return e ? mailBad(M.email) : over('first','last') ? '2b' : ui.menu==='role'?'3':ready.invite()?'4':'2'; }
    case 'details': return m1(by(M.e)); case 'change': return ui.menu==='role'?'10':M.role?({down:'11a'}[diff(by(M.e).role,M.role)]||'11'):'9';
    case 'code': return st.backup ? 'B1' : ({role:['28','29','29a'],del:['28b','28b','29c']}[M.for] || ['14','15','15a'])[M.err?2:ready.code()?1:0];
    case 'remove': return over('why')?'17b':M.why.trim()?'18':'17'; case 'create': return nameUsed()?'22a':over('name','desc')?'22d':ready.create()?'22':'21';
    case 'edit': return over('name','desc')?'22d':editDirty()?'26':'25'; case 'confirm': return '27'; case 'del': return !holders(M.old).length?'32':ready.del()?'24b':'24a';
  }
  const p = path(), q = perms();
  if(p === 'email/invite') return '5a'; if(p === 'email/removed') return '19a'; if(p === 'email/role') return '12a'; if(p === 'email/code') return st.mailed && st.mailed.k === 'change' ? '14a' : '5d2';
  if(p.startsWith('invite')){ const s = linkState(); return {expired:st.signed?'5k':'5g',revoked:st.signed?'5l':'5h',other:'5i',accepted:'5j'}[s] || {create:'5c',login:'5f',password:'5f2',code:'5d'}[p.split('/')[1]] || '5b'; }
  if(p.startsWith('login')) return p === 'login/code' ? '5d' : '';
  if(!q) return st.gone && st.gone.e === st.me && st.other ? '19b' : '19c';
  if(ui.menu && ui.menu.startsWith('m:')) return {Active:'8',Invited:'6',Expired:'7'}[by(ui.menu.slice(2)).s];
  if(ui.key) return ui.key;
  if(st.project === 3) return '';
  if(denied(p, q)) return '1d';
  if(st.nd && p === 'page/Dashboard') return 'N1';
  if(p === 'page/Contacts' && q[6] && ui.cd === 2) return 'CO3';
  const mo = p.startsWith('page/') && MORE[p.slice(5)]; if(mo && q[mo[1]]) return mo[2] + (mo[3] && q[mo[1]] === 2 ? '1' : '2');
  if(p === 'page/Agents') return q[7] === 2 ? 'A1' : 'A2'; if(p === 'page/Pay Rates') return q[3] === 2 ? 'P1' : 'P2'; if(p === 'page/Dashboard' && q.every(v => v)) return 'D1';
  return p==='members'?(ui.menu==='rf'||ui.rf?'1h':isOwner()?'1':'1b'):p==='details'?(q[SET]===2?'1f':'1e'):p==='roles'?'20':q.some(v=>!v)?'1c':'';
}
const denied = (p, q) => p==='roles' ? !isOwner() : p==='members' ? !q[MEM] : p==='details' ? !q[SET] : p.startsWith('page/') ? !NAV.some(n => n && n[0]===p.slice(5) && canNav(n,q)) : false;

/* ---------- draw everything ---------- */
function view(){
  const p = path(), q = perms();
  if(p === 'email/invite') return mailInvite(); if(p === 'email/removed') return mailRemoved(); if(p === 'email/role') return mailRole(); if(p === 'email/code') return mailCode();
  if(p.startsWith('invite')) return invitePage(p.split('/')[1]);
  if(p === 'login') return loginPage(); if(p === 'login/password') return pwPage('dologin'); if(p === 'login/code') return codePage(st.loginAs);
  if(!q) return shell('', st.gone && st.gone.e === st.me && st.other ? empty('You no longer have access to this project','You can still open your other projects. If you think this is a mistake, contact the Project Owner.') : empty('You don’t have access to any projects','If you think this is a mistake, contact the person who invited you.','Sign out','signout'), null);
  if(denied(p, q)) return shell('', empty('You don’t have access to this page','Ask the Project Owner if you need access.','Go to '+first(q),'nav',first(q)), q);
  if(st.project !== 3){ if(p === 'members') return shell('Project Settings', membersPage(q), q); if(p === 'details') return shell('Project Settings', detailsPage(q), q); if(p === 'roles') return shell('Project Settings', rolesPage(), q); }
  const n = p.startsWith('page/') ? p.slice(5) : 'Project Settings', own = {Dashboard:dashboardPage, Agents:agentsPage, 'Pay Rates':payPage}[n] || (MORE[n] && MORE[n][0]);
  if(own && st.project !== 3) return shell(n, own(q), q);
  return shell(n, `<h1>${esc(n)}</h1><div class="box ph-page">Placeholder: the current ${esc(n)} page, no design change</div>`, q);
}
function hint(){
  const p = path(), k = screenKey(), f = (id,t,b,a,b2,a2) => ({id,t,b,a,b2,a2});
  if(M && M.t==='code' && st.backup) return ready.code() ? null : f('tw','Type the words shown in bold.','Fill it in','filltype');
  if(M && M.t==='code' || p==='invite/code' || p==='login/code') return f('code','Any 6 digits work. Enter 000000 to see the error.','Fill in a code','fillcode','See the email','mailcode');
  if(M && M.t==='invite' && k==='2') return f('fi','Type your own details, or use an example.','Fill in an example','fill');
  if(M && M.t==='create' && k==='21') return f('fc','Name the role and give it access, or use an example.','Fill in an example','fill');
  if(p==='invite/create' && !A.pw && linkState()==='ok') return f('fa','Any password that follows the rules works.','Fill in a password','fill');
  if(p==='login' && !A.email) return f('fe','Any email works.','Fill in an example','fill');
  if(/^(invite|login)\/password$/.test(p) && !A.pw && (p==='login/password' || linkState()==='ok')) return f('fl','Any password works.','Fill in an example','fill');
  if(M && trusted() && (/^(change|remove|confirm)$/.test(M.t) || M.t==='del' && movers(M.old).length)) return f('tr','You entered an email code less than 2 hours ago, so this won’t ask for one.','Ask for a code again','askagain');
  if(!M && p==='email/code') return !keep && st.mailed && st.mailed.k === 'change' ? f('ec','This is the email with the code.','Go back','entercode') : f('ec','Next, enter this code.','Go back and enter it','entercode');
  if(!M && p==='email/removed') return f('gr',`Next, see what ${st.gone.f} sees in the Client Portal.`,'Open the Client Portal','asgone');
  if(!M && ui.next) return ui.next;
  if(ui.tip) return ui.tip;
  if(!M && p === 'page/Contacts' && !st.nd && !ui.tb && !ui.cr) return f('ct','Any search works here.','Search an example','ctex');
  if(!M && p.startsWith('page/') && myRole() === 'Viewer'){ const n = p.slice(5); if(n === 'Dashboard' || (MORE[n] && !MORE[n][3])) return f('ax','This page has nothing to edit. Only the label is different.'); }
  return null;
}
/* Pop-ups: the header and buttons stay in place and only the middle scrolls.
   An open list floats over the pop-up, so the scrolling part can't cut it off. */
function fitModal(){
  const d = document.querySelector('.dlg'); if(!d) return;
  const bd = d.querySelector('.bd'), at = bd.scrollTop; d.classList.remove('scr'); d.classList.toggle('scr', bd.scrollHeight > bd.clientHeight + 1); if(bd.scrollTop !== at) bd.scrollTop = at;
  const pop = d.querySelector('.sel .pop'); if(!pop) return;
  const b = pop.parentElement.querySelector('button').getBoundingClientRect(), v = bd.getBoundingClientRect();
  if(b.bottom < v.top || b.top > v.bottom){ ui.menu = null; return render(); }
  const under = innerHeight - b.bottom - 24, over = b.top - 24, up = under < 200 && over > under;
  Object.assign(pop.style, {position:'fixed', left:b.left+'px', right:'auto', width:b.width+'px', maxHeight:Math.min(308, up ? over : under)+'px', top:up ? 'auto' : b.bottom+8+'px', bottom:up ? innerHeight-b.top+8+'px' : 'auto'});
}
/* Roles table: fades on the right and bottom while there's more to see, and shadows on the Page column and header once it's scrolled. */
function fitRoles(){
  const t = $('rt'); if(!t) return;
  /* If the columns don't all fit, size them so the last one in view is cut in half. That shows there's more. */
  const min = 172, room = t.clientWidth - 190, w = room >= min*st.roles.length ? min : Math.max(min, Math.floor(room / Math.max(1.5, Math.floor(room/min - .5) + .5)));
  if(ui.cw !== w){ ui.cw = w; t.style.setProperty('--cw', w+'px'); }
  const b = t.parentElement, on = (c, v) => b.classList.toggle(c, v);
  on('l', t.scrollLeft > 1); on('r', t.scrollLeft + t.clientWidth < t.scrollWidth - 1); on('t', t.scrollTop > 1); on('b', t.scrollTop + t.clientHeight < t.scrollHeight - 1);
  b.style.setProperty('--tw', t.clientWidth + 'px'); b.style.setProperty('--sbw', t.offsetWidth - t.clientWidth + 'px'); b.style.setProperty('--sbh', t.offsetHeight - t.clientHeight + 'px');
}
function render(){
  document.documentElement.style.setProperty('--dock', st.notes ? '340px' : '0px');
  document.body.classList.toggle('noted', !!st.notes);
  const had = !!document.querySelector('.dlg'), kind = document.querySelector('.dlg')?.dataset.k;
  morph($('app'), view()); morph($('modal'), modal());
  $('app').inert = !!M; document.body.style.overflow = M ? 'hidden' : '';
  const nv = document.querySelector('.side nav'), on = nv && nv.querySelector('.on');
  if(on && on.dataset.k !== ui.nav){ ui.nav = on.dataset.k; const n = nv.getBoundingClientRect(), o = on.getBoundingClientRect(); if(o.bottom + 24 > n.bottom) nv.scrollTop += o.bottom + 24 - n.bottom; else if(o.top < n.top) nv.scrollTop += o.top - n.top - 24; }
  const d = document.querySelector('.dlg');
  if(d && d.dataset.k !== kind) d.querySelector('.bd').scrollTop = 0;
  fitModal(); fitRoles();
  if(d && d.dataset.k !== kind) (d.querySelector('input:not([type=radio]),textarea') || d.querySelector('footer .btn:last-child') || d.querySelector('header button')).focus();
  if(!d && had && back && back.isConnected) back.focus({preventScroll:true});
  tools(); save();
}
function tools(){
  const h = hint(), k = screenKey(), n = NOTES[k];
  morph($('hint'), h && ui.off !== h.id ? `<div class="pnote" data-k="${h.id}"><button class="x" data-a="off" data-v="${h.id}" aria-label="Hide this tip">✕</button><b>Prototype</b>${esc(h.t)}${h.b?`<br><button data-a="${h.a}">${esc(h.b)}</button>${h.b2?`<button class="alt" data-a="${h.a2}">${esc(h.b2)}</button>`:''}`:''}</div>` : '');
  /* On emails, invitation pages and sign-in pages, the person looking isn't the last person signed in. */
  const at = path(), ls = linkState(), g = at === 'email/invite' || (at.startsWith('invite') && ls !== 'other'), rem = at === 'email/removed' && !!st.gone, out = at.startsWith('login');
  /* The other emails go to one person, so only that person is listed. */
  const one = at === 'email/role' ? `Person with a new role (${st.moved ? full(st.moved) : 'Jessica Chow'})` : at === 'email/code' ? (st.mailed && st.mailed.k === 'change' ? `Project Owner (${st.mailed.n})` : `Person signing in${st.mailed && st.mailed.n ? ` (${st.mailed.n})` : ''}`) : '';
  /* Whose other projects can be switched on or off: a removed person, or an invited person who is signed in. */
  const oth = one ? null : rem ? st.gone : g ? (ls === 'accepted' ? null : st.signed) : out || active() ? null : isGone() ? st.gone : st.signed && st.signed.e === st.me ? st.signed : null;
  const pick = (id, l, v, opts) => `<label class="grp"><span class="sl">${esc(l)}</span><select data-s="${id}">${opts.map(o=>`<option value="${o[0]}" ${o[0]===v?'selected':''}>${o[1]}</option>`).join('')}</select></label>`;
  /* One person per role, because people with the same role see the same thing. */
  const act1 = st.members.filter(m=>m.s==='Active'), ppl = st.roles.map(r => act1.find(m=>m.role===r.n && m.e===st.me) || act1.find(m=>m.role===r.n)).filter(Boolean).concat(st.gone && !by(st.gone.e) ? [{...st.gone, role:'removed'}] : []), me = ppl.some(m=>m.e===st.me);
  const pq = perms(), sw = pq && st.project !== 3 && /^(page\/|members$|details$)/.test(at) && !denied(at, pq), vo = sw && viewOnly(at.startsWith('page/') ? at.slice(5) : 'Project Settings', pq);
  morph($('strip'), `<div class="proto ${protoOpen?'open':''}"><div class="pmenu" role="group" aria-label="Prototype settings"><label class="grp"><span class="sl">${g||rem||one?'Viewing as':'Signed in as'}</span><select data-s="me">${one?`<option value="" selected>${esc(one)}</option>`:g?`<option value="" selected>Invited person (${esc(full(guest()))})</option>`:out?'<option value="" selected>Nobody, signed out</option>':me||rem?'':`<option value="" selected>${person().l ? `Invited person (${esc(full(person()))})` : 'Someone else'}</option>`}${ppl.map(m=>`<option value="${esc(m.e)}" ${!one&&!g&&!out&&!peeking()&&m.e===(rem?st.gone.e:st.me)?'selected':''}>${m.role==='removed'?'Removed person':esc(m.role)} (${esc(full(m))})</option>`).join('')}<option value="*" ${!one&&!g&&!out&&!rem&&peeking()?'selected':''}>View only on every page (example)</option></select></label>${g?(ls==='accepted'?'':pick('acct',guest().f+'’s Client Portal account',st.signed?'in':st.acct?'yes':'no',[['no','No Client Portal account'],['yes','Account with this client, signed out'],['in','Account with this client, signed in']]))+pick('link','Invitation link',ls,[['ok','Works'],['expired','Expired'],['revoked','Revoked'],...(ls==='accepted'?[['accepted','Already accepted']]:[])]):''}${oth?pick('other',oth.f+'’s other projects',st.other?'yes':'no',[['yes','Has another project'],['no','No other projects']]):''}${!one&&!g&&!rem&&!out&&isOwner()?pick('code','Email code',st.backup?'type':trusted()?'yes':'no',[['no','Not entered yet'],['yes','Entered in the last 2 hours'],['type','Can’t be sent: type to confirm']]):''}
  <div class="pend"><a class="pb" href="index.html">All flows</a><button class="pb" data-a="reset">Start over</button></div></div>
  <div class="pp">${sw?`<div class="ppill see" role="group" aria-label="See this page with">${[['edit','Edit'],['view','View only']].map(([v,l])=>`<button data-a="seeas" data-v="${v}" aria-pressed="${(v==='view')===vo}">${l}</button>`).join('')}</div>`:''}<button class="ppill" data-a="notes" aria-pressed="${st.notes}">${st.notes?'Hide notes':'Design notes'}</button><button class="ppill" data-pill aria-expanded="${protoOpen}">Prototype</button></div></div>`);
  $('strip').querySelectorAll('select').forEach(x => { const c = x.querySelector('option[selected]'); if(c && x.value !== c.value) x.value = c.value; });
  morph($('notesbox'), st.notes ? `<aside id="notes" aria-label="Design notes"><button class="x" data-a="notes" aria-label="Hide notes">✕</button>${n?`<small>Screen ${k}</small><h2>${esc(n[0])}</h2>${n[1]?`<a href="https://www.figma.com/design/${n[1].includes('/')?n[1]:'cTUxPtSg0v6qWErPceq6NF/?node-id='+n[1]}" target="_blank" rel="noopener">Open in Figma</a>`:'<span>Not in Figma yet</span>'}${n[2].length?`<ul>${n[2].map((t,i)=>{const about=(NOTE_ABOUT[k]||{})[i], tag=(t.match(/^(Assumption|Design decision): /)||[])[1]; if(tag) t=t.slice(tag.length+2); return `<li>${tag?`<em class="${tag==='Assumption'?'':'dd'}">${tag}</em>`:''}${about?`<b>${about}</b>`:''}${esc(tag?t[0].toUpperCase()+t.slice(1):t)}</li>`;}).join('')}</ul>`:'<p>No notes for this screen.</p>'}`:'<small>Design notes</small><h2>No notes for this screen</h2><p>This is an existing page, or isn’t in the Figma flow.</p>'}</aside>` : '');
}
/* Prototype menu: try the invitation with another kind of account or link. */
const isGone = () => !!st.gone && st.gone.e === st.me, asPerson = m => ({f:m.f,l:m.l,e:m.e,role:''});
function tryInvite(what, v){
  const m = guest();
  if(what === 'acct'){ st.acct = v !== 'no'; st.signed = v === 'in' ? asPerson(m) : null; st.other = true; }
  else if(what === 'other'){ st.other = v === 'yes'; if(!/^(invite|email\/)/.test(path())){ st.project = st.other && !isGone() ? 3 : st.ds; ui.next = null; untoast(); const p = perms(); return go(p ? 'page/'+first(p) : 'members'); } }
  else { const i = st.members.indexOf(m); if(i >= 0) st.members.splice(i,1); st.link = ''; Object.assign(m, v === 'expired' ? {s:'Expired',exp:days(-1)} : {s:'Invited',exp:days(7)}); st.guest = {...m}; if(v !== 'revoked') st.members.splice(i < 0 ? 6 : i, 0, m); }
  A = {}; ui.next = null; untoast(); if(path().startsWith('invite')) go('invite'); render();
}
function toast(t, d, key){
  ui.key = key || ''; clearTimeout(toastT);
  $('toast').innerHTML = `<div class="toast" role="status"><span class="okc">${ic('check','#039855')}</span><div><b>${esc(t)}</b><span>${esc(d)}</span></div><button data-a="untoast" aria-label="Close">${ic('info','#98a2b3').replace(P.info,'<path d="m12.500 7.500-5 5m0-5 5 5"/><circle cx="10" cy="10" r="8.300"/>')}</button></div>`;
  toastT = setTimeout(untoast, 7000);
}
function untoast(){ clearTimeout(toastT); $('toast').innerHTML = ''; }
const tip = t => { ui.tip = {id:'t'+Date.now(), t}; };
const open = o => { if(!M) back = document.activeElement; M = o; ui.menu = null; ui.key = ''; ui.next = null; untoast(); };
const next = (id,t,b,a) => ui.next = {id,t,b,a};

/* ---------- actions ---------- */
function join(m){ m.s = 'Active'; m.exp = undefined; st.me = m.e; st.project = st.ds; st.link = ''; if(A.name && A.name.trim()){ const w = A.name.trim().split(/\s+/); m.f = w.shift(); m.l = w.join(' '); }
  const f = first(role(m.role).p); go(f ? 'page/'+f : 'members'); toast('You joined '+PN(), `Your role is ${m.role}.`, '5e'); next('own','Next, see the new status as the Project Owner.','Back to the Project Owner','asowner'); setTimeout(()=>{ ui.key='5e'; render(); },0); }
const setrole = (m, r) => { const was = m.role; m.role = r; st.moved = movedTo(m, was); M = null; toast('Role changed',`${full(m)} is now ${an(r)}.`,'12'); next('mr',`Next, see what ${m.f} gets.`,'Open the email','mailrole'); };
/* The name of whoever is signing in, if the prototype knows them. */
const nameOf = e => { const m = by(e) || st.rest.members.find(m => m.e === e) || (st.gone && st.gone.e === e ? st.gone : st.invite === e ? guest() : null); return m ? full(m) : ''; };
function codeTry(o, ok){ if(!/^\d{6}$/.test(o.code||'') || o.code === '000000'){ o.err = true; o.n = (o.n||0)+1; } else ok(); }
function inviteOut(m, t, d, key){ m.s = 'Invited'; m.exp = days(7); st.invite = m.e; st.link = ''; st.signed = null; st.other = true; ui.q = ''; ui.rf = ''; ui.page = Math.floor(shown().indexOf(m)/ui.per)+1; toast(t, d, key); next('ma',`Next, see what ${m.f} gets.`,'Open the invitation email','asinvited'); }
const act = {
  ...pageActs,
  go: v => go(v), nav: v => go(v === 'Project Settings' ? (perms()[MEM] ? 'members' : 'details') : 'page/'+v),
  menu: v => { ui.menu = ui.menu === v ? null : v; }, page: v => { ui.page = +v; }, sort: () => { ui.sort = ui.sort === 'asc' ? 'desc' : 'asc'; ui.page = 1; }, rolef: v => { ui.rf = v === 'All' ? '' : v; ui.page = 1; ui.menu = null; setTimeout(() => { const b = document.querySelector('.srch .sel>button'); if(b) b.focus({preventScroll:true}); }, 0); }, clr: k => { ui[k] = ''; ui.page = 1; document.querySelector(`[data-i="U.${k}"]`).focus(); }, clearq: () => { ui.q = ''; ui.page = 1; document.querySelector('.srch input').focus(); }, per: v => { ui.per = parseInt(v); ui.page = 1; ui.menu = null; },
  proj: v => { const n = +v.slice(-1); clean(); if(n === 3) st.project = 3; else load(n); const p = perms(); go(p ? 'page/'+first(p) : 'members'); },
  /* Edit keeps the same person if they can edit this page. If not, it signs in as the Project Manager, or the Project Owner. */
  seeas: v => { const at = path(), n = NAV.find(x => x && x[0] === at.slice(5)), ok = m => !!m && m.s === 'Active' && (at === 'members' ? m.role === PO : (role(m.role)||{p:[]}).p[at === 'details' ? SET : n[1]] === 2);
    keepPlace(clean); if(v === 'view'){ if(!viewOnly(n ? n[0] : 'Project Settings', perms())) st.peek = st.me; } else { st.peek = ''; if(!ok(active())) st.me = (st.members.filter(m => m.role === PM).find(ok) || owner()).e; } },
  signout: () => { st.peek = ''; st.loginAs = st.me; st.project = st.ds; A = {}; go('login'); }, login: () => { const m = by(st.invite); st.loginAs = m ? m.e : st.invite; go('login'); },
  lemail: () => { A.tried = true; if(okMail(A.email)){ st.loginAs = A.email.trim(); go('login/password'); } }, dologin: () => { A.tried = true; if(A.pw) go('login/code'); },
  myprojects: () => { st.link = ''; if(st.signed){ st.me = st.signed.e; st.project = st.other ? 3 : st.ds; } const p = perms(); go(p ? 'page/'+first(p) : 'members'); }, switch: () => { st.link = ''; go('invite'); },
  openinv: () => { ui.next = null; untoast(); go('invite'); }, accept: () => go(st.acct || st.signed ? 'invite/login' : 'invite/create'),
  mkacct: () => { A.tried = true; if(A.name.trim() && pwOk(A.pw).ok && A.pw === A.pw2){ st.newName = A.name.trim(); go('invite/code'); } },
  iemail: () => go('invite/password'), ilogin: () => { A.tried = true; if(A.pw) go('invite/code'); }, eye: v => { A['s'+v] = !A['s'+v]; },
  acode: () => codeTry(A, () => { if(path() === 'login/code'){ const e = st.loginAs, m = by(e); st.me = m ? m.e : e; st.project = st.ds; if(!active() && inList(st.rest.members, e)) load(3 - st.ds); if(!active() && st.invite === st.me && !isGone()){ if(!st.signed){ st.signed = asPerson(guest()); st.other = false; } if(st.other) st.project = 3; } const p = perms(); go(p ? 'page/'+first(p) : 'members'); } else { A.name = st.acct || st.signed ? '' : st.newName; st.newName = ''; join(by(st.invite)); } }),
  resendcode: () => { const o = M || A; o.code = ''; o.err = false; o.re = true; o.n = 0; o.tried = false; },
  invite: () => open({t:'invite',first:'',last:'',email:'',role:''}), pickrole: v => { M.role = v; ui.menu = null; },
  send: () => { if(!ready.invite()) return missing(); act.sendnow(); },
  backcode: () => { M = M.prev; }, askagain: () => { st.codeOk = null; },
  sendnow: () => { const o = by(M.email), m = {f:M.first.trim(),l:M.last.trim(),e:M.email.trim(),role:M.role}; if(o) st.members.splice(st.members.indexOf(o),1); const i = st.members.findIndex(x=>x.s==='Expired'); st.members.splice(i<0?st.members.length:i,0,m); st.acct = inList(st.rest.members, m.e); M = null; ui.menu = null; inviteOut(m,'Invitation sent',`${full(m)} will get an email with a link to join this project.`,'5'); },
  resend: v => { const m = by(v); ui.menu = null; inviteOut(m,'Invitation resent',`${full(m)} will get a new link. The old link no longer works.`,'6a'); },
  again: v => { const m = by(v); ui.menu = null; inviteOut(m,'Invitation sent',`${full(m)} will get an email with a new link to join this project.`,'7a'); },
  revoke: v => { const m = by(v); ui.menu = null; st.members.splice(st.members.indexOf(m),1); st.invite = m.e; st.guest = {...m}; st.signed = null; toast('Invitation revoked',`${full(m)} can no longer use the link to join this project.`,'6b'); next('rv',`Next, see what ${m.f} sees after opening the old link.`,'Open the old link','openinv'); },
  unlist: v => { const m = by(v); st.members.splice(st.members.indexOf(m),1); st.invite = m.e; st.guest = {...m}; ui.menu = null; },
  details: v => open({t:'details',e:v}), change: v => open({t:'change',e:v,role:'',from:M}), remove: v => open({t:'remove',e:v,why:''}),
  dochange: () => { if(!ready.change()) return missing(); const m = by(M.e); if(needsCode()){ M = {t:'code',for:'person',e:m.e,role:M.role,code:'',from:M.from}; return; } setrole(m, M.role); },
  doremove: () => { if(!ready.remove()) return missing(); if(needsCode()) M = {t:'code',for:'remove',prev:M,e:M.e,code:''}; else act.removenow(); },
  removenow: () => { const m = by(M.e); st.gone = {...m}; st.other = true; st.members.splice(st.members.indexOf(m),1); M = null; toast('Member removed',`${full(m)} can no longer access this project.`,'19'); next('rm',`Next, see what ${m.f} gets.`,'Open the email','mailgone'); },
  checkcode: () => !ready.code() ? missing() : (st.backup ? (o, ok) => ok() : codeTry)(M, () => {
    if(!st.backup) st.codeOk = {e:st.me,at:Date.now()};
    if(M.for === 'remove') act.removenow(); else if(M.for === 'del') act.dodelete(); else if(M.for === 'person') setrole(by(M.e), M.role);
    else act.applyrole(); }),
  applyrole: () => { const r = role(M.old), n = M.name.trim(); st.members.forEach(m => { if(m.role === r.n) m.role = n; }); if(ui.rf === r.n) ui.rf = n; r.n = n; r.d = (M.desc||'').trim(); r.p = M.p; M = null; toast('Role updated',`The new permissions for ${n} now apply.`,'30'); },
  create: () => { const b = M; if(b){ if(b.t === 'del') b.at = ui.menu.slice(3); ui.menu = null; } else open({}); M = {t:'create',name:'',desc:'',p:Array(16).fill(0),old:null,from:b}; },
  docreate: () => { if(!ready.create()) return missing(); const n = M.name.trim().replace(/\s+/g,' '), b = M.from; st.roles.push({n,d:(M.desc||'').trim(),p:M.p}); M = b || null; if(b && b.t === 'del') b.mv[b.at] = n; else if(b) b.role = n; toast('Role created',`You can now give ${n} to members.`,'23'); if(!b) setTimeout(()=>{ const t = $('rt'); if(t) t.scrollTo({left:t.scrollWidth,behavior:'smooth'}); },60); },
  edit: v => open({t:'edit',old:v,name:v,desc:role(v).d||'',p:role(v).p.slice()}), del: () => { M.t = 'del'; M.mv = M.mv || {}; M.tried = false; }, mvrole: v => { M.mv[ui.menu.slice(3)] = v; ui.menu = null; }, delcode: () => { if(!ready.del()) return missing(); if(!needsCode() || !movers(M.old).length) return act.dodelete(); Object.assign(M,{t:'code',for:'del',code:'',err:false,tried:false,re:false}); },
  lvl: v => { const [i,l] = v.split(',').map(Number); M.p[i] = l; }, review: () => { if(!ready.edit()) return missing(); M.t = 'confirm'; M.tried = false; }, backedit: () => { M.t = 'edit'; M.tried = false; }, verify: () => { if(!needsCode()) return act.applyrole(); M.t = 'code'; M.for = 'role'; M.code = ''; M.err = false; },
  dodelete: () => { const n = M.old, l = holders(n), c = l.filter(m => m.s === 'Active').length, mv = M.mv; l.forEach(m => { if(mv[m.e] === '-' || m.s === 'Expired'){ st.members.splice(st.members.indexOf(m),1); if(st.invite === m.e) st.guest = {...m}; } else m.role = mv[m.e]; }); st.roles = st.roles.filter(r => r.n !== n); const g1 = l.find(m => m.s === 'Active' && m.role !== n && by(m.e)); if(g1) st.moved = movedTo(g1, n); M = null; ui.page = 1; toast('Role deleted',c ? `${plural(c,'person now has a new role','people now have new roles')}. ${n} is no longer available.` : `${n} is no longer available.`,'33'); if(g1) next('mr',`Next, see what ${g1.f} gets.`,'Open the email','mailrole'); },
  /* A pop-up opened from another one goes back to it: Create New Role to its role list, Change role to Member details. */
  close: () => { M = M.from || null; ui.menu = null; },
  sw: v => { if(v === 'active') st.active = !st.active; else D[v] = !D[v]; }, ct: v => { D.contact = v; }, savedet: () => { st.det = clone(D); tip('Saved. The success message for this page isn’t part of this prototype.'); }, np: v => tip(v+' isn’t part of this prototype.'),
  untoast, off: v => { ui.off = v; ui.tip = null; }, notes: () => { st.notes = !st.notes; },
  asinvited: () => { ui.next = null; untoast(); go('email/invite'); }, asowner: () => { ui.next = null; untoast(); st.peek = ''; st.me = owner().e; st.project = st.ds; go('members'); },
  mailrole: () => { ui.next = null; untoast(); go('email/role'); },
  asmoved: () => { const m = st.moved && by(st.moved.e); if(!m) return act.asowner(); st.peek = ''; st.me = m.e; st.project = st.ds; const f = first(perms()); go(f ? 'page/'+f : 'members'); next('own','Next, go back to the Project Owner.','Back to the Project Owner','asowner'); },
  mailcode: () => { const at = path(), chg = !!M; keep = {at, M}; st.mailed = {k:chg?'change':'in', at, n:chg ? full(person()) : at === 'login/code' ? nameOf(st.loginAs) : st.newName || full(guest())}; ui.next = null; untoast(); go('email/code'); },
  entercode: () => { const c = st.mailed || {k:'in',at:'login'}; if(c.k === 'in') keep = {at:c.at,M:null}; if(keep) keep.fill = true; go(c.at); },
  mailgone: () => { ui.next = null; untoast(); go('email/removed'); }, asgone: () => { st.me = st.gone.e; st.project = st.ds; go('page/Dashboard'); },
  reset: () => { const n = st.notes; st = fresh(); st.notes = n; protoOpen = false; clean(); go('members'); },
  filltype: () => { M.code = typeWord(); },
  fillcode: () => { (M || A).code = '481920'; (M || A).err = false; },
  fill: () => { if(M && M.t === 'invite') Object.assign(M,{first:'John',last:'Doe',email:by('john@oakwellretail.com')?'maria@oakwellretail.com':'john@oakwellretail.com',role:role(PM)?PM:''}, by('john@oakwellretail.com')?{first:'Maria',last:'Garcia'}:{}); else if(M){ const x = role('Team Lead'); M.name = x ? 'Trainer' : 'Team Lead'; M.desc = x ? 'Creates and updates training for the chat team.' : LEAD_D; M.p = [1,1,2,0,0,2,0,1,0,0,0,0,0,1,0,0]; } else { if(path() === 'login') A.email = 'janet@oakwellretail.com'; else A.pw = A.pw2 = 'Welcome2026!'; } }
};
function clean(){ pageUiReset(); M = null; keep = null; A = {}; D = null; back = null; untoast(); Object.assign(ui,{sort:'asc',q:'',rf:'',menu:null,page:1,key:'',next:null,off:'',tip:null}); }
const john = s => { const m = {f:'John',l:'Doe',e:'john@oakwellretail.com',role:PM,s,exp:days(s==='Expired'?-1:7)}; st.members.splice(6,0,m); st.invite = m.e; return m; };
const LEAD_D = 'Runs shifts and reviews star ratings for the chat team.';
const lead = () => st.roles.push({n:'Team Lead',d:LEAD_D,p:[1,1,2,0,0,2,0,1,0,0,0,0,0,1,0,0]});
/* The invited person is already signed in, because they have another project. */
const inn = () => { st.me = 'john@oakwellretail.com'; st.signed = {f:'John',l:'Doe',e:st.me,role:''}; };
const gone = () => { const m = by('jessica@oakwellretail.com'); st.gone = {...m}; st.members.splice(st.members.indexOf(m),1); };
function start(id){
  const n = st.notes; st = fresh(); st.notes = n; clean(); protoOpen = false; let to = 'members', then = null; const jes = 'jessica@oakwellretail.com';
  const inv = (first,last,email) => () => { M = {t:'invite',first,last,email,role:PM,seen:true}; };
  if(VIEWFLOW[id]){ viewerRole(); to = 'page/'+VIEWFLOW[id]; }
  if(/^(view-)?contact-expired$/.test(id)){ if(id[0] === 'v') viewerRole(); else st.me = 'joseph@oakwellretail.com'; to = 'page/Contacts'; then = () => { ui.cq = 'CT-0874'; ui.cr = {q:'CT-0874'}; ui.cd = 2; }; }
  switch(id){
    case 'pm': st.me = 'joseph@oakwellretail.com'; break; case 'owner-details': to = 'details'; break; case 'pm-dashboard': st.me = 'joseph@oakwellretail.com'; to = 'page/Dashboard'; break; case 'pm-agents': st.me = 'joseph@oakwellretail.com'; to = 'page/Agents'; break; case 'pm-pay': st.me = 'joseph@oakwellretail.com'; to = 'page/Pay Rates'; break;
    case 'view-agents': st.me = 'jessica@oakwellretail.com'; to = 'page/Agents'; break; case 'view-pay': st.me = 'jessica@oakwellretail.com'; to = 'page/Pay Rates'; break; case 'view-details': st.me = 'jessica@oakwellretail.com'; to = 'details'; break;
    case 'qa-menu': st.me = 'jenny@oakwellretail.com'; to = 'page/Dashboard'; break; case 'qa-link': st.me = 'jenny@oakwellretail.com'; break;
    case 'invite': then = () => act.invite(); break;
    case 'invite-invalid': then = inv('John','Doe','john@oakwellretail'); break; case 'invite-member': then = inv('Joseph','Smith','joseph@oakwellretail.com'); break;
    case 'invite-personal': then = inv('John','Doe','john.example@gmail.com'); break; case 'invite-agent': then = inv('Alex','Kim','alex@maplecrestcx.com'); break;
    case 'invite-client': then = inv('Maya','Patel','maya@harborlinecx.com'); break; case 'invite-staff': then = inv('Noah','Reed','noah@agentsonly.com'); break;
    case 'invite-norole': load(2); then = () => { act.invite(); ui.menu = 'role'; }; break;
    case 'invite-pending': john('Invited'); then = inv('John','Doe','john@oakwellretail.com'); break;
    case 'pending': john('Invited'); then = () => { ui.menu = 'm:john@oakwellretail.com'; }; break; case 'expired': then = () => { ui.menu = 'm:anna@oakwellretail.com'; }; break;
    case 'join-new': john('Invited'); to = 'email/invite'; break; case 'join-account': john('Invited'); st.acct = true; to = 'email/invite'; break; case 'join-signed': john('Invited'); inn(); st.acct = true; to = 'invite'; break;
    case 'link-expired': john('Expired'); to = 'invite'; break; case 'link-revoked': st.invite = 'john@oakwellretail.com'; to = 'invite'; break;
    case 'link-expired-in': john('Expired'); inn(); to = 'invite'; break; case 'link-revoked-in': st.invite = 'john@oakwellretail.com'; inn(); to = 'invite'; break;
    case 'link-other': john('Invited'); st.me = 'joseph@oakwellretail.com'; st.link = 'other'; to = 'invite'; break; case 'link-used': john('Active'); to = 'invite'; break;
    case 'change-role': then = () => { ui.menu = 'm:'+jes; }; break;
    case 'change-less': then = () => { M = {t:'change',e:jes,role:'QA'}; }; break;
    case 'code-recent': st.codeOk = {e:st.me,at:Date.now()}; then = () => { M = {t:'change',e:jes,role:PM}; }; break;
    case 'backup': st.backup = true; to = 'roles'; then = () => { act.edit(CO); act.del(); movers(CO).forEach(m => { M.mv[m.e] = TC; }); act.delcode(); }; break;
    case 'email-role': { const m = by(jes); m.role = PM; st.moved = movedTo(m, CO); to = 'email/role'; } break;
    case 'email-code': st.mailed = {k:'change',at:'members',n:'Janet Doe'}; keep = {at:'members',M:{t:'code',for:'person',e:jes,role:PM,code:''}}; to = 'email/code'; break;
    case 'email-signin': john('Invited'); st.newName = 'John Doe'; st.mailed = {k:'in',at:'invite/code',n:'John Doe'}; to = 'email/code'; break;
    case 'code-wrong': then = () => { M = {t:'code',for:'person',e:jes,role:PM,code:'000000',err:true}; }; break;
    case 'member-details': then = () => act.details('joseph@oakwellretail.com'); break;
    case 'inactive': then = () => act.details('dan@oakwellretail.com'); break;
    case 'role-filter': then = () => { ui.menu = 'rf'; }; break;
    case 'remove': then = () => { M = {t:'remove',e:jes,why:''}; }; break;
    case 'removed-other': gone(); to = 'email/removed'; break; case 'removed-none': gone(); st.other = false; to = 'email/removed'; break;
    case 'roles': to = 'roles'; break; case 'new-project': load(2); to = 'roles'; break; case 'new-empty': load(2); to = 'page/Dashboard'; break; case 'create-role': to = 'roles'; then = () => act.create(); break;
    case 'invite-long': then = () => { M = {t:'invite',first:'Maria Fernanda Guadalupe de los Angeles Concepcion Montserrat',last:'Garcia',email:'maria@oakwellretail.com',role:PM}; }; break;
    case 'remove-long': then = () => { M = {t:'remove',e:jes,why:'Jessica moved to another account at Oakwell Retail this month and no longer needs to see this project. Their manager asked us to remove them before the new quarter starts.'}; }; break;
    case 'role-long': to = 'roles'; then = () => { M = {t:'create',name:'Team Lead for Chat and Email Support, Evening and Weekend Shifts',desc:'Runs shifts and reviews star ratings for the chat team, checks contact quality, shares feedback with agents every week and helps new people learn the tools.',p:[1,1,2,0,0,2,0,1,0,0,0,0,0,1,0,0],old:null}; }; break;
    case 'role-used': to = 'roles'; then = () => { M = {t:'create',name:'qa',p:[1,1,2,0,0,0,0,1,0,0,0,0,0,0,0,0],old:null}; }; break;
    case 'edit-role': to = 'roles'; then = () => act.edit('QA'); break; case 'delete-used': to = 'roles'; then = () => { act.edit('Client Observer'); act.del(); }; break;
    case 'delete-role': lead(); to = 'roles'; then = () => { act.edit('Team Lead'); act.del(); }; break;
  }
  history.pushState(null, '', location.pathname + '#/' + encodeURI(to)); scrollTo(0,0);
  if(then) then(); render(); const pop = document.querySelector('.act .pop'); if(pop) pop.scrollIntoView({block:'center'}); if(id === 'delete-role') $('rt').scrollLeft = 9999;
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const pill = e.target.closest('[data-pill]'); if(pill){ protoOpen = !protoOpen; return tools(); }
  if(protoOpen && !e.target.closest('.proto')){ protoOpen = false; tools(); }
  const b = e.target.closest('[data-a]');
  if(!b){ if(ui.menu && !e.target.closest('[data-pop]')){ ui.menu = null; render(); } return; }
  if(b.type !== 'radio') e.preventDefault();
  if(b.disabled || !act[b.dataset.a]) return;
  if(!/^(menu|pickrole|mvrole|notes|off)$/.test(b.dataset.a) && !b.closest('.pop')) ui.menu = null;
  if(!/^(off|savedet|np|notes)$/.test(b.dataset.a)) ui.tip = null;
  act[b.dataset.a](b.dataset.v, b); render();
});
document.addEventListener('submit', e => { e.preventDefault(); });
document.addEventListener('input', e => {
  const k = e.target.dataset.i; if(!k) return; const [o, f] = k.split('.'), t = {M, A, D, U:ui, R, F}[o]; let v = e.target.value; if(o === 'R') v = v.replace(/[^\d.]/g,'');
  if(f === 'code' && !(o === 'M' && st.backup)){ v = v.replace(/\D/g,'').slice(0,6); e.target.value = v; t.err = false; } if(o === 'M' && f === 'email') M.seen = false;
  t[f] = v; if(o === 'U'){ ui.page = 1; ui.menu = null; } render();
});
/* Checks a field when the person leaves it. Waits for the click to finish, so buttons don't move under the pointer. */
let down = false;
document.addEventListener('pointerdown', () => { down = true; }, true);
document.addEventListener('pointerup', () => { setTimeout(() => { down = false; }, 0); }, true);
const later = f => { if(down) setTimeout(() => later(f), 30); else f(); };
document.addEventListener('focusout', e => { const k = e.target.dataset.i; if(k === 'M.email') later(() => { if(M && M.t === 'invite' && !M.seen){ M.seen = true; render(); } }); if(k === 'A.pw') later(() => { if(A.f){ A.f = ''; render(); } }); });
document.addEventListener('focusin', e => { if(e.target.dataset.i === 'A.pw' && path() === 'invite/create' && A.f !== 'pw'){ A.f = 'pw'; setTimeout(render,0); } });
document.addEventListener('change', e => { if(e.target.dataset.s === 'code'){ st.backup = e.target.value === 'type'; if(M && M.t === 'code'){ M.code = ''; M.err = M.tried = false; } st.codeOk = e.target.value === 'yes' ? {e:st.me,at:Date.now()} : null; return render(); } if(['acct','link','other'].includes(e.target.dataset.s)) return tryInvite(e.target.dataset.s, e.target.value); if(e.target.dataset.s === 'me' && e.target.value){ if(e.target.value === '*'){ if(!active()) st.me = owner().e; st.peek = st.me; } else { st.me = e.target.value; st.peek = ''; } st.project = st.ds; protoOpen = false; const at = path(), p = perms(); if(p && /^(page\/|members$|details$)/.test(at)){ if(!denied(at, p)){ keepPlace(clean); return render(); } if(!at.startsWith('page/') && p[SET]){ clean(); go('details'); return render(); } } clean(); go(p && !p[MEM] ? 'page/'+first(p) : 'members'); render(); } });
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ if(protoOpen){ protoOpen = false; return tools(); } if(ui.menu){ ui.menu = null; return render(); } if(M){ act.close(); render(); } return; }
  if(e.key === 'Enter' && e.target.matches('.dlg input:not([type=radio])')){ e.preventDefault(); const b = document.querySelector('.dlg footer .btn:last-child'); if(M && M.t === 'invite') M.seen = true; if(!b.disabled) b.click(); else render(); return; }
  if(/^Arrow(Up|Down)$/.test(e.key) && ui.menu){ const l = [...document.querySelectorAll('.pop button')]; if(!l.length) return; e.preventDefault(); const i = l.indexOf(document.activeElement); l[(i + (e.key==='ArrowDown'?1:-1) + l.length) % l.length].focus(); return; }
  if(e.key === 'Tab' && M && !document.activeElement.closest('#strip,#hint,#notesbox')){ const f = [...document.querySelectorAll('.dlg button:not(:disabled),.dlg input:not(:disabled),.dlg textarea')], a = f[0], z = f[f.length-1]; if(!document.activeElement.closest('.dlg')){ e.preventDefault(); a.focus(); } else if(e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } }
});
addEventListener('scroll', e => { if(e.target.id === 'rt') fitRoles(); else if(M && e.target.matches?.('.dlg .bd')) fitModal(); }, true);
addEventListener('resize', () => { fitModal(); fitRoles(); });
addEventListener('popstate', () => { M = null; });

const want = new URLSearchParams(location.search).get('flow');
if(want){ history.replaceState(null, '', location.pathname); start(want); } else render();
