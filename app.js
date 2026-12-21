'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const FILES=['cards_it-base','cards_it-cultura_pop','cards_en-base','cards_es-base','cards_pt-base','cards_de-basis'];
const LANGS={it:'🇮🇹 Italiano',en:'🇬🇧 English',es:'🇪🇸 Español',pt:'🇵🇹 Português',de:'🇩🇪 Deutsch'};
const APP_URL='https://sexypirupiru.github.io/Rude_Cards_WPA/';
const QR_SVG="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 33 33\" class=\"segno\"><path class=\"qrline\" stroke=\"#000\" d=\"M0 0.5h7m2 0h1m2 0h3m3 0h4m1 0h1m2 0h7m-33 1h1m5 0h1m1 0h1m3 0h4m1 0h1m2 0h2m1 0h1m2 0h1m5 0h1m-33 1h1m1 0h3m1 0h1m1 0h2m2 0h3m3 0h1m1 0h1m5 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m4 0h3m3 0h3m2 0h1m1 0h1m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m4 0h1m1 0h5m3 0h1m1 0h2m1 0h1m1 0h3m1 0h1m-33 1h1m5 0h1m2 0h2m1 0h1m1 0h6m2 0h1m1 0h1m1 0h1m5 0h1m-33 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-22 1h1m1 0h1m1 0h4m1 0h1m1 0h1m1 0h1m-24 1h3m1 0h2m2 0h5m1 0h1m1 0h3m1 0h1m1 0h2m5 0h2m-31 1h5m1 0h1m3 0h2m1 0h1m2 0h3m1 0h3m2 0h2m1 0h4m-32 1h3m1 0h3m1 0h1m1 0h1m1 0h2m1 0h1m1 0h1m4 0h3m1 0h3m1 0h2m-31 1h1m1 0h2m1 0h2m2 0h2m2 0h1m2 0h3m5 0h2m1 0h1m1 0h1m-32 1h1m2 0h5m4 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h2m1 0h1m1 0h3m2 0h1m-33 1h2m1 0h2m3 0h3m5 0h2m4 0h5m4 0h1m-32 1h3m2 0h2m1 0h6m1 0h1m1 0h6m1 0h1m1 0h2m1 0h1m-28 1h3m2 0h4m2 0h1m1 0h2m1 0h4m3 0h2m1 0h3m-28 1h2m1 0h1m11 0h1m2 0h6m1 0h3m-31 1h2m1 0h2m2 0h1m2 0h2m5 0h1m2 0h1m2 0h2m1 0h1m1 0h2m1 0h2m-30 1h1m2 0h2m1 0h1m4 0h1m2 0h2m5 0h1m2 0h2m1 0h2m-31 1h2m7 0h1m1 0h2m1 0h1m1 0h1m1 0h2m2 0h1m4 0h1m3 0h1m-33 1h1m1 0h2m2 0h2m1 0h2m1 0h1m1 0h1m2 0h5m1 0h1m5 0h2m-31 1h1m1 0h1m4 0h3m4 0h4m2 0h2m1 0h1m1 0h2m3 0h1m1 0h1m-28 1h3m1 0h1m1 0h1m1 0h3m6 0h2m2 0h2m1 0h4m-32 1h3m1 0h1m1 0h2m1 0h1m3 0h1m5 0h1m3 0h1m1 0h1m4 0h2m-33 1h1m5 0h1m2 0h1m2 0h3m2 0h4m1 0h1m1 0h5m2 0h2m-25 1h3m2 0h1m1 0h2m1 0h2m2 0h1m1 0h1m3 0h2m1 0h1m-32 1h7m4 0h2m3 0h1m1 0h3m2 0h2m1 0h1m1 0h1m-29 1h1m5 0h1m1 0h2m3 0h1m1 0h4m2 0h1m1 0h2m3 0h4m-32 1h1m1 0h3m1 0h1m2 0h1m3 0h1m2 0h2m1 0h1m1 0h8m1 0h1m-31 1h1m1 0h3m1 0h1m1 0h2m7 0h1m1 0h2m2 0h1m3 0h1m1 0h4m-33 1h1m1 0h3m1 0h1m1 0h1m1 0h1m1 0h2m2 0h1m1 0h1m1 0h2m1 0h2m1 0h2m-28 1h1m5 0h1m1 0h2m1 0h1m1 0h1m3 0h1m1 0h2m2 0h6m3 0h1m-33 1h7m5 0h3m2 0h1m1 0h1m1 0h1m1 0h1m4 0h1m1 0h1\"/></svg>";
const SKULL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3C7.6 3 5 6 5 9.7c0 2.3 1.1 3.8 2.5 4.8V18a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1v-3.5c1.4-1 2.5-2.5 2.5-4.8C19 6 16.4 3 12 3z"/><circle cx="9" cy="10.5" r="1.4" fill="currentColor"/><circle cx="15" cy="10.5" r="1.4" fill="currentColor"/><path d="M10 19v-2.2M12 19v-2.2M14 19v-2.2"/></svg>';
const S={lang:'it',decks:[],bl:[],wl:[],sel:new Set(),loading:true};
const t=k=>(STRINGS[S.lang]||{})[k]??STRINGS.it[k]??k;
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const txt=c=>typeof c==='string'?c:(c&&c.text)||'';
const normDeck=(j,path='')=>{const d=Array.isArray(j.decks)&&j.decks.length?j.decks[0]:j;
  const m=/(?:_|-|\/)(it|en|es|pt|de)(?:[-_.]|$)/.exec(path.toLowerCase());
  return{id:d.id||'custom_'+Date.now(),name:d.name||'Mazzo Importato',description:d.description||'',
    language:String(d.language||d.lang||'').trim().toLowerCase().slice(0,2)||(m?m[1]:'all'),
    b:(d.black_cards||d.blackCards||[]).map(txt),w:(d.white_cards||d.whiteCards||[]).map(txt)}};
const save=()=>{LS.set('rc_decks',S.decks);LS.set('rc_loose',{b:S.bl,w:S.wl})};
const allDecks=()=>S.bl.length||S.wl.length?[...S.decks,{id:'legacy_custom',name:'Carte Sciolte (Custom)',description:'',language:'all',b:S.bl,w:S.wl}]:S.decks;
const active=()=>allDecks().filter(d=>S.sel.has(d.id));
const pickDecks=()=>{const a=allDecks(),m=a.filter(d=>d.language===S.lang||d.language==='all');S.sel=new Set((m.length?m:a.slice(0,1)).map(d=>d.id))};

// Migra i dati salvati dalla vecchia PWA Flutter (stesso dominio): mazzi custom, carte sciolte, lingua
function migrate(){try{const fl=k=>{const v=localStorage.getItem('flutter.'+k);return v==null?null:JSON.parse(v)};
  const ds=fl('custom_user_decks');if(Array.isArray(ds))S.decks=ds.map(s=>normDeck(JSON.parse(s)));
  const lc=k=>(fl(k)||[]).map(s=>txt(JSON.parse(s)));S.bl=lc('custom_black_cards');S.wl=lc('custom_white_cards');
  const l=fl('app_language_code');if(typeof l==='string'&&LANGS[l])S.lang=l}catch{}}
async function init(){
  const saved=LS.get('rc_decks',null);
  if(saved){S.decks=saved;const l=LS.get('rc_loose',{});S.bl=l.b||[];S.wl=l.w||[];S.lang=LS.get('rc_lang','it')}else migrate();
  for(const f of FILES){try{const d=normDeck(DECKS[f],f);if(!S.decks.some(x=>x.id===d.id))S.decks.push(d)}catch{}}
  save();pickDecks();S.loading=false;render();
}

// ---------- Logica di gioco ----------
let G=null;
const draw=n=>{const r=[];for(let i=0;i<n;i++){if(!G.wp.length)G.wp=shuffle(active().flatMap(d=>d.w));r.push(G.wp.pop())}return r};
function startGame(names,target,ghost){
  names=names.map(n=>n.trim()).filter(Boolean);const n=names.length+(ghost?1:0);
  if(n<3)return 'Servono almeno 3 giocatori in totale (inclusi eventuali bot)!';
  const ad=active(),B=ad.flatMap(d=>d.b),W=ad.flatMap(d=>d.w);
  if(!B.length)return 'I mazzi selezionati non contengono carte nere!';
  if(W.length<n*8)return 'Carte bianche insufficienti. Seleziona più mazzi!';
  G={target:target==='inf'?Infinity:+target,bp:shuffle([...B]),wp:shuffle([...W]),players:[],czar:0,ch:0,subs:[],black:'',winner:null,phase:''};
  G.players=names.map((name,i)=>({id:'p'+i,name,score:0,hand:draw(8),cpu:false}));
  if(ghost)G.players.push({id:'ghost',name:'👻 Fantasma',score:0,hand:draw(8),cpu:true});
  G.czar=0;newRound(true);return null;
}
function newRound(silent){G.subs=[];G.winner=null;if(!G.bp.length)G.bp=shuffle(active().flatMap(d=>d.b));G.black=G.bp.pop();G.phase='czarFirst';if(!silent)render()}
function nextChooser(){
  const P=G.players;if(G.ch===G.czar)G.ch=(G.ch+1)%P.length;
  if(G.subs.length>=P.length-1){shuffle(G.subs);G.phase='czarAfter';return render()}
  const p=P[G.ch];
  if(p.cpu){const c=p.hand.splice(rnd(p.hand.length),1)[0];p.hand.push(...draw(1));G.subs.push({pid:p.id,name:p.name,text:c});G.ch=(G.ch+1)%P.length;return nextChooser()}
  G.phase='passPlayer';render();
}
function submitCard(i){const P=G.players,p=P[G.ch],c=p.hand.splice(i,1)[0];p.hand.push(...draw(1));G.subs.push({pid:p.id,name:p.name,text:c});G.ch=(G.ch+1)%P.length;nextChooser()}
function pickWinner(i){const s=G.subs[i],pl=G.players.find(p=>p.id===s.pid);G.winner=s;pl.score++;G.czar=G.players.indexOf(pl);G.phase=pl.score>=G.target?'over':'result';render()}

// ---------- Navigazione ----------
let stack=['home'];const cur=()=>stack[stack.length-1];
function go(v){stack.push(v);history.pushState({},'');render()}
addEventListener('popstate',()=>{
  if(stack.length<2)return;
  if(cur()==='game'&&G&&G.phase!=='over'){history.pushState({},'');return exitDlg()}
  stack.pop();render();
});
function modal(h){closeModal();const o=document.createElement('div');o.className='ov';o.innerHTML=`<div class="dlg">${h}</div>`;document.body.append(o)}
const closeModal=()=>$$('.ov').forEach(o=>o.remove());
function toast(m,ok){const e=document.createElement('div');e.className='toast '+(ok?'ok':'err');e.textContent=m;document.body.append(e);setTimeout(()=>e.remove(),3000)}
const exitDlg=()=>modal(`<h3>${esc(t('dialog_exit_title'))}</h3><p class="dim">${esc(t('dialog_exit_body'))}</p><div class="acts"><button class="tb" data-a="mc">${esc(t('dialog_cancel'))}</button><button class="tb w" data-a="exit">${esc(t('dialog_exit'))}</button></div>`);

// ---------- Viste ----------
const bar=(title,back,extra='')=>`<header class="bar">${back?'<button class="ib" data-a="back" aria-label="Back">←</button>':'<span class="ib"></span>'}<h1>${esc(title)}</h1><span class="ib"></span></header>${extra}`;
const V={};
const SU={names:[],target:'5',ghost:true,open:false};
const ED={tab:0,target:'',q:['',''],lf:'all'};
const ob=(a,l,c='')=>`<button class="btn out ${c}" data-a="${a}">${esc(l)}</button>`;

V.home=()=>`<header class="bar"><span class="ib"></span><span></span><select class="lang" data-a="lang">${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${k===S.lang?'selected':''}>${v.toUpperCase()}</option>`).join('')}</select></header>
<main class="center col"><img src="app_icon.png" width="80" height="80" alt=""><h2 class="logo">RUDE<br>CARDS</h2><p class="mut sp">${esc(t('subtitle').toUpperCase())}</p>
<button class="btn big" data-a="setup">${esc(t('play'))}</button>${ob('editor',t('manage_cards'))}${ob('settings',t('settings'),'dimb')}${ob('rules',t('rules_btn'),'dimb')}<button class="tb" data-a="credits">${esc(t('credits_btn'))}</button></main>`;

V.setup=()=>{const ad=allDecks(),n=ad.filter(d=>S.sel.has(d.id)).length;
  return `${bar(t('setup_title'),1)}<main class="pg"><div class="card"><div class="row li" data-a="tdecks"><div><b>${esc(t('setup_decks'))}</b><div class="dim sm">${esc(t('decks_selected_count').replace('{selected}',n).replace('{total}',ad.length))}</div></div><span>${SU.open?'▲':'▼'}</span></div>
${SU.open?`<div class="pad">${ad.length?ad.map(d=>`<label class="card dk ${S.sel.has(d.id)?'on':''}"><input type="checkbox" data-a="tgl" data-id="${esc(d.id)}" ${S.sel.has(d.id)?'checked':''}><div><b>${esc(d.name)} [${d.language.toUpperCase()}]</b><div class="sm dim">${esc(d.description)}<br>(${d.b.length} ${esc(t('black_abbr').toLowerCase())} • ${d.w.length} ${esc(t('white_abbr').toLowerCase())})</div></div></label>`).join(''):`<p class="dim">${esc(t('empty_decks_message'))}</p><a class="btn" href="https://github.com/SexyPiruPiru/Rude_Cards/releases" target="_blank" rel="noopener">${esc(t('download_base_deck'))}</a>`}</div>`:''}</div>
<div class="row sp2"><b class="mut">${esc(t('setup_target_score'))}</b><select data-a="target">${['5','10','15','20','inf'].map(v=>`<option value="${v}" ${SU.target===v?'selected':''}>${v==='inf'?esc(t('unlimited')):v+' '+esc(t('score_points'))}</option>`).join('')}</select></div>
<div class="row sp2"><b class="mut">${esc(t('setup_players'))}</b>${SU.names.length<10?`<button class="tb" data-a="addp">+ ${esc(t('setup_add_player'))}</button>`:''}</div>
${SU.names.map((n,i)=>`<div class="row pl"><input data-in="nm" data-i="${i}" value="${esc(n)}" aria-label="${esc(t('player_default'))} ${i+1}">${SU.names.length>2?`<button class="ib" data-a="rmp" data-i="${i}">✕</button>`:''}</div>`).join('')}
<label class="row sw"><b>${esc(t('setup_ghost'))}</b><input type="checkbox" data-a="ghost" ${SU.ghost?'checked':''}></label>
<button class="btn big" data-a="start">${esc(t('setup_start'))}</button></main>`};

const blackCard=(x,w=260,h=340)=>`<div class="bc" style="width:${w}px;height:${h}px"><div class="bt">${esc(x)}</div><div class="bf">▣ RUDE CARDS</div></div>`;
const pass=(l,n,s,b,a)=>`<main class="center col"><p class="mut sp">${esc(l)}</p><h2>${esc(n.toUpperCase())}</h2><p class="dim ctr">${esc(s)}</p><button class="btn big" data-a="${a}">${esc(b)}</button></main>`;
const fan=a=>`<div class="fanw"><div class="fan" style="width:${150+(a.length-1)*108+48}px">${a.map((x,i)=>`<div class="fc" data-i="${i}" style="left:${i*108}px;--a:${i%2?.04:-.04}rad"><div>${esc(x)}</div><small>RUDE CARDS</small></div>`).join('')}</div></div>`;
const mid=x=>`<div class="mid">${blackCard(G.black,235,280)}</div>`;
V.game=()=>{
  if(G.phase==='over')return V.over();
  const P=G.players,c=P[G.czar],ph=G.phase;
  const top=bar('TARGET: '+(G.target===Infinity?'∞':G.target),1,`<div class="score">${P.map(p=>`<span class="${p===c?'on':''}">${p===c?'👑 ':''}${esc(p.name)}: ${p.score}</span>`).join('')}</div>`);
  let b='';
  if(ph==='czarFirst')b=pass(t('phase_judge_turn'),c.name,t('phase_judge_pass_subtitle'),t('btn_ready'),'czarRead');
  else if(ph==='czarRead')b=`<main class="center col"><p class="mut sp">${esc(t('black_card_label'))}</p>${blackCard(G.black)}<button class="btn big" data-a="startChoose">${esc(t('btn_start_choosing'))}</button></main>`;
  else if(ph==='passPlayer')b=pass(t('phase_choice_turn'),P[G.ch].name,t('phase_choice_pass_subtitle'),t('btn_ready'),'playerReady');
  else if(ph==='choosing')b=`<main class="gm"><p class="sp sm ctr">${esc(t('turn_of')+' '+P[G.ch].name.toUpperCase())}</p>${mid()}<p class="hint" id="hint">${esc(t('tap_card_hint'))}</p>${fan(P[G.ch].hand)}</main>`;
  else if(ph==='czarAfter')b=pass(t('all_cards_played'),t('judge_label')+': '+c.name,t('judge_pass_subtitle'),t('btn_read_answers'),'czarJudge');
  else if(ph==='judging')b=`<main class="gm"><p class="sp sm ctr">${esc(t('judge_choose_best'))}</p>${mid()}<p class="hint" id="hint">${esc(t('tap_card_hint'))}</p>${fan(G.subs.map(s=>s.text))}</main>`;
  else if(ph==='result')b=`<main class="center col"><p class="mut sp">${esc(t('round_winner_label'))}</p><h2>${esc(G.winner.name.toUpperCase())}</h2><div class="wc">${esc(G.winner.text)}</div><button class="btn big" data-a="next">${esc(t('btn_next_round'))}</button></main>`;
  return top+b;
};
V.over=()=>{const w=G.players.find(p=>p.score>=G.target);return `<main class="center col"><div class="trophy">🏆</div><p class="mut sp">${esc(t('game_over_label'))}</p><h2 class="huge">${esc((w?w.name:'').toUpperCase())}</h2><p class="dim">${esc(t('game_over_subtitle'))}</p><button class="btn big" data-a="home">${esc(t('btn_back_home'))}</button></main>`};

const cardsList=k=>{const key=k?'b':'w',q=ED.q[k].trim().toLowerCase(),rows=[];
  const opts=did=>`<option value="">${esc(t('loose_label'))}</option>`+S.decks.map(d=>`<option value="${esc(d.id)}" ${d.id===did?'selected':''}>${esc(d.name)}</option>`).join('');
  const add=(did,arr)=>arr.forEach((x,i)=>{if(!q||x.toLowerCase().includes(q))rows.push(`<div class="card ct"><select data-a="mv" data-k="${key}" data-d="${esc(did)}" data-i="${i}">${opts(did)}</select><span>${esc(x)}</span><button class="ib red" data-a="delc" data-k="${key}" data-d="${esc(did)}" data-i="${i}" aria-label="${esc(t('delete_card_tooltip'))}">${SKULL}</button></div>`)});
  add('',S[key+'l']);S.decks.forEach(d=>add(d.id,d[key]));return rows.join('')};
V.editor=()=>{const tb=['white_cards','black_cards','decks'];let b;
  if(ED.tab<2){const k=ED.tab;
    b=`<div class="pad"><select data-a="tdeck"><option value="">${esc(t('loose_cards'))}</option>${S.decks.map(d=>`<option value="${esc(d.id)}" ${d.id===ED.target?'selected':''}>${esc(d.name)}</option>`).join('')}</select>
<div class="row pl"><input id="ni" placeholder="${esc(t(k?'hint_black_card':'hint_white_card'))}"><button class="btn sq" data-a="addc">+</button></div>
<input class="srch" data-in="q" placeholder="${esc(t('search_cards_hint'))}" value="${esc(ED.q[k])}"></div><div id="lst">${cardsList(k)}</div>`;
  }else b=`<div class="pad"><div class="row pl"><button class="btn" data-a="newDeck">${esc(t('new_deck_btn'))}</button>${ob('imp',t('import_file_btn'))}</div>
<select data-a="lf"><option value="all">${esc(t('all_languages'))}</option>${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${ED.lf===k?'selected':''}>${v}</option>`).join('')}</select>
${S.decks.filter(d=>ED.lf==='all'||d.language===ED.lf||d.language==='all').map(d=>`<div class="card row dkr"><div><b>${esc(d.name)} [${d.language.toUpperCase()}]</b><div class="sm dim">${esc(d.description)}<br>${esc(t('black_abbr'))}: ${d.b.length} • ${esc(t('white_abbr'))}: ${d.w.length}</div></div><span><button class="ib" data-a="exp" data-id="${esc(d.id)}" aria-label="${esc(t('share_export_tooltip'))}">⤴</button><button class="ib red" data-a="deld" data-id="${esc(d.id)}" aria-label="${esc(t('delete_deck_tooltip'))}">${SKULL}</button></span></div>`).join('')}</div>`;
  return `${bar(t('management_title'),1,`<nav class="tabs">${tb.map((k,i)=>`<button class="${ED.tab===i?'on':''}" data-a="tab" data-i="${i}">${esc(t(k))}</button>`).join('')}</nav>`)}<main class="pg wide">${b}</main>`};

V.settings=()=>`${bar(t('settings'),1)}<main class="pg"><div class="row li"><div><b>${esc(t('app_version'))}</b><div class="dim sm">1.1.0 (Rude Cards)</div></div></div><hr><h3 class="sp">${esc(t('pwa_install_title'))}</h3>
<div class="card pad"><b>🤖 ${esc(t('pwa_android_title'))}</b><p class="dim sm pre">${esc(t('pwa_android_steps'))}</p><hr><b>📱 ${esc(t('pwa_ios_title'))}</b><p class="dim sm pre">${esc(t('pwa_ios_steps'))}</p></div><h3 class="sp">${esc(t('qr_title'))}</h3><div class="card pad ctr"><p class="dim sm">${esc(t('qr_body'))}</p><div class="qr" role="img" aria-label="QR code">${QR_SVG}</div><a class="dim sm" href="${APP_URL}" target="_blank" rel="noopener">${APP_URL}</a></div></main>`;
V.rules=()=>`${bar(t('rules_title'),1)}<main class="pg"><div class="card pad"><p class="dim pre">${esc(t('rules_text'))}</p></div></main>`;
V.credits=()=>`${bar(t('credits_title'),1)}<main class="pg"><div class="center col" style="flex:none;overflow:visible;padding:8px 0 4px"><div class="trophy">▣</div><h2 class="logo sm2">RUDE CARDS</h2><p class="mut">${esc(t('credits_sub'))}</p></div>
<div class="card pad"><h3 class="amb">⚖ ${esc(t('legal_title'))}</h3><p class="dim pre">${esc(t('legal_body'))}</p><a class="btn out" href="https://www.cardsagainsthumanity.com/" target="_blank" rel="noopener">${esc(t('visit_cah'))}</a></div>
<div class="card pad"><h3 class="amb">✉ ${esc(t('contact_title'))}</h3><p class="dim">${esc(t('contact_body'))}</p><a class="btn out" href="mailto:fiorini.emanuele@outlook.com?subject=Rude%20Cards">${esc(t('send_email_btn'))}</a></div>
<div class="card pad blue"><h3 class="ctr">☕ ${esc(t('support_title'))}</h3><p class="dim ctr">${esc(t('support_body'))}</p><a class="btn pp" href="https://paypal.me/emanuelepirupiru" target="_blank" rel="noopener">♥ ${esc(t('donate_paypal'))}</a></div></main>`;

function render(){const a=$('#app');a.innerHTML=S.loading?'<div class="center"><div class="spin"></div></div>':V[cur()]();}

// ---------- Azioni ----------
let sel=null,fi=null,fy=0;
const A={
  back:()=>history.back(),
  mc:closeModal,
  exit(){closeModal();stack.pop();render();history.back()},
  lang(el){S.lang=el.value;LS.set('rc_lang',S.lang);pickDecks();render()},
  setup(){SU.names=[1,2,3].map(i=>t('player_default')+' '+i);SU.open=false;go('setup')},
  editor(){go('editor')},settings(){go('settings')},rules(){go('rules')},credits(){go('credits')},
  tdecks(){SU.open=!SU.open;render()},
  tgl(el){const id=el.dataset.id;if(S.sel.has(id)){if(S.sel.size>1)S.sel.delete(id)}else S.sel.add(id);render()},
  target(el){SU.target=el.value},ghost(el){SU.ghost=el.checked},
  addp(){SU.names.push(t('player_default')+' '+(SU.names.length+1));render()},
  rmp(el){SU.names.splice(+el.dataset.i,1);render()},
  start(){const e=startGame(SU.names,SU.target,SU.ghost);if(e)return toast(e);sel=null;stack[stack.length-1]='game';render()},
  czarRead(){G.phase='czarRead';render()},
  startChoose(){G.ch=(G.czar+1)%G.players.length;nextChooser()},
  playerReady(){sel=null;G.phase='choosing';render()},
  czarJudge(){sel=null;G.phase='judging';render()},
  next(){sel=null;newRound()},
  home(){stack=['home'];G=null;render()},
  // editor
  tab(el){ED.tab=+el.dataset.i;render()},
  tdeck(el){ED.target=el.value},
  addc(){const x=$('#ni').value.trim();if(!x)return;const k=ED.tab?'b':'w',d=S.decks.find(d=>d.id===ED.target);(d?d[k]:S[k+'l']).push(x);if(!d)S.sel.add('legacy_custom');save();render()},
  delc(el){const{k,d,i}=el.dataset,arr=d?S.decks.find(x=>x.id===d)[k]:S[k+'l'];arr.splice(+i,1);save();render()},
  mv(el){const{k,d,i}=el.dataset,src=d?S.decks.find(x=>x.id===d)[k]:S[k+'l'],dst=el.value?S.decks.find(x=>x.id===el.value)[k]:S[k+'l'];if(src===dst)return;dst.push(src.splice(+i,1)[0]);save();render()},
  lf(el){ED.lf=el.value;render()},
  deld(el){const i=S.decks.findIndex(d=>d.id===el.dataset.id);if(i<0)return;S.sel.delete(el.dataset.id);S.decks.splice(i,1);if(!S.sel.size)pickDecks();save();render()},
  newDeck(){modal(`<h3>${esc(t('create_new_deck'))}</h3><input id="dn" placeholder="${esc(t('deck_name'))}"><input id="dd" placeholder="${esc(t('description'))}"><select id="dl"><option value="all">🌐 ${esc(t('all_languages'))}</option>${Object.entries(LANGS).map(([k,v])=>`<option value="${k}" ${k===S.lang?'selected':''}>${v}</option>`).join('')}</select><div class="acts"><button class="tb" data-a="mc">${esc(t('cancel'))}</button><button class="tb w" data-a="mk">${esc(t('create'))}</button></div>`)},
  mk(){const n=$('#dn').value.trim();if(!n)return;const d={id:'custom_deck_'+Date.now(),name:n,description:$('#dd').value.trim(),language:$('#dl').value,b:[],w:[]};S.decks.push(d);S.sel.add(d.id);save();closeModal();render()},
  imp(){$('#imp').click()},
  async exp(el){const d=S.decks.find(x=>x.id===el.dataset.id);if(!d)return;
    const body=JSON.stringify({id:d.id,name:d.name,description:d.description,language:d.language,black_cards:d.b,white_cards:d.w},null,2),name=d.name.replace(/\s+/g,'_')+'.json',f=new File([body],name,{type:'application/json'});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:`Rude Cards: ${d.name}`});return}}catch(e){if(e.name==='AbortError')return}
    const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
};
['click','change'].forEach(ev=>document.addEventListener(ev,e=>{
  const f=e.target.closest('.fc');
  if(ev==='click'&&f&&!f.classList.contains('go')){const i=+f.dataset.i;return e.detail>1&&sel===i?launch(i):setSel(i)}
  const el=e.target.closest('[data-a]');if(!el||!A[el.dataset.a])return;
  if(/^(INPUT|SELECT)$/.test(el.tagName)!==(ev==='change'))return;A[el.dataset.a](el,e)}));
document.addEventListener('input',e=>{const a=e.target.dataset.in;
  if(a==='nm')SU.names[+e.target.dataset.i]=e.target.value;
  if(a==='q'){ED.q[ED.tab]=e.target.value;$('#lst').innerHTML=cardsList(ED.tab)}});
$('#imp').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';let ok=false;
  if(f)try{const d=normDeck(JSON.parse(await f.text()));d.id='custom_deck_'+Date.now();d.name+=' (Importato)';S.decks.push(d);S.sel.add(d.id);save();ok=true}catch{}
  toast(t(ok?'deck_imported_success':'deck_import_error'),ok);render()});

// Ventaglio di carte: tocca per selezionare, swipe verso l'alto (o doppio clic) per giocare
function setSel(i){sel=sel===i?null:i;$$('.fc:not(.fly)').forEach(el=>el.classList.toggle('sel',+el.dataset.i===sel));const h=$('#hint');if(h){h.textContent=t(sel!=null?'swipe_up_hint':'tap_card_hint');h.classList.toggle('amb',sel!=null)}}
function launch(i){const el=$(`.fc[data-i="${i}"]`);if(!el||el.classList.contains('go'))return;
  const r=el.getBoundingClientRect(),cl=el.cloneNode(true),cx=r.left+r.width/2,cy=r.top+r.height/2;
  el.classList.add('go');cl.removeAttribute('data-i');cl.className='fc sel fly';
  cl.style.cssText=`left:${cx-75}px;top:${cy-105}px;transform:scale(1.12)`;
  document.body.append(cl);void cl.offsetWidth;
  const rot=(Math.random()<.5?-1:1)*(12+Math.random()*14);
  cl.style.transform=`translate(${(innerWidth/2-cx)*.6}px,${30-cy}px) rotate(${rot}deg) scale(.5)`;cl.style.opacity='0';
  setTimeout(()=>{sel=null;G.phase==='choosing'?submitCard(i):pickWinner(i)},400);
  setTimeout(()=>cl.remove(),650)}
document.addEventListener('pointerdown',e=>{const f=e.target.closest('.fc');fi=f?+f.dataset.i:null;fy=e.clientY});
document.addEventListener('pointermove',e=>{if(fi!==null&&fi===sel&&fy-e.clientY>40){const i=fi;fi=null;launch(i)}});
document.addEventListener('pointerup',()=>{fi=null});

if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
init();
