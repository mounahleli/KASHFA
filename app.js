const $=s=>document.querySelector(s);
const G=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const S=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const U=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=80`;
const E=[
["food1","FOOD DISCOVERY","Une escale gourmande","Goûte une spécialité locale que tu n'as pas l'habitude de commander.","food",["gourmande","curieuse"],18,50,"1555939594-58d7cb561ad1","Commande quelque chose que tu n'as jamais goûté."],
["culture1","CULTURE","Une histoire dans la ville","Découvre un lieu culturel et les histoires qu'il cache.","culture",["curieuse","zen"],8,55,"1566127992631-137a642a90f4","Repère un détail d'architecture jamais remarqué."],
["hidden1","LIEUX CACHÉS","Le détour inattendu","Explore une ruelle ou une boutique hors de tes habitudes.","hidden",["audacieuse","curieuse"],5,40,"1518005020951-eccb494ad742","Trouve un détail qui raconte l'histoire du lieu."],
["nature1","SLOW MOMENT","Une pause au vert","Respire, marche et regarde ton environnement autrement.","nature",["zen","curieuse"],0,45,"1441974231531-c6227db76b6e","Photographie un détail naturel qui t'apaise."],
["art1","ART & CRÉATIVITÉ","L'œil de l'artiste","Une galerie ou un atelier pour changer de perspective.","art",["audacieuse","curieuse"],15,60,"1579783902614-a3fb3927b6a5","Photographie une couleur qui t'inspire."],
["social1","RENCONTRE LOCALE","Une rencontre authentique","Échange avec un artisan passionné par son métier.","social",["audacieuse","gourmande"],10,50,"1452860606245-08befc0ff44b","Pose une question sur son savoir-faire."],
["food2","TASTE SOMETHING NEW","Le challenge des saveurs","Pars chercher une boisson ou un dessert différent.","food",["gourmande","audacieuse"],12,35,"1488477181946-6428a0291777","Décris cette saveur en trois mots."],
["culture2","HISTOIRES LOCALES","Les détails du patrimoine","Observe les façades et les traditions qui rendent un quartier unique.","culture",["zen","curieuse"],0,40,"1511818966892-d7d671e672a2","Capture un détail que personne ne regarde."],
["food3","CAFÉ ET DOUCEURS","La pause café authentique","Installe-toi dans un café traditionnel et goûte une pâtisserie locale.","food",["zen","gourmande"],8,40,"1541167760496-1628856ab772","Demande ce que le serveur recommande."],
["nature2","SLOW MOMENT","Le coin de calme","Trouve un banc ou un jardin et prends dix minutes sans téléphone.","nature",["zen"],0,30,"1470071459604-3b5ec3a7fe05","Écris trois choses que tu entends."],
["art2","ART ET CRÉATIVITÉ","L'atelier surprise","Teste une activité créative : poterie, dessin ou calligraphie.","art",["audacieuse","curieuse"],20,60,"1513364776144-60967b0f800f","Garde ta création en souvenir."],
["food4","FOOD DISCOVERY","La table du quartier","Un repas dans un petit restaurant que tu ne connais pas.","food",["gourmande","curieuse"],25,60,"1517248135467-4c7edcad34c4","Choisis le plat que le restaurant recommande."]
].map(a=>({id:a[0],cat:a[1],t:a[2],d:a[3],type:a[4],moods:a[5],cost:a[6],time:a[7],img:U(a[8]),m:a[9]}));
const M={curieuse:["🧭","Curieuse","The Explorer","Aime les endroits inconnus et les surprises."],gourmande:["🍓","Gourmande","The Bon Vivant","Aime les nouvelles saveurs et les belles tables."],zen:["🌿","En mode zen","The Slow Soul","Préfère les moments calmes et les beaux paysages."],audacieuse:["⚡","Audacieuse","The Bold Adventurer","Veut sortir du cadre et tenter l'inattendu."]};
const T={food:"🍜 Food",culture:"🏛️ Culture",nature:"🌳 Nature",art:"🎨 Art",hidden:"🗝️ Lieux cachés",social:"🤝 Rencontres"};
const P=[["index","🏠","Accueil"],["creer","✨","Créer"],["aventure","🧭","Mon aventure"],["decouvrir","📸","Découvrir"],["carnet","📓","Mes aventures"],["profil","🧬","Mon profil"]];
const cur=location.pathname.split("/").pop().replace(".html","")||"index";
document.body.insertAdjacentHTML("afterbegin",`<nav class="side"><div class="brand">✦ KASHFA</div>${P.map(p=>`<a href="${p[0]}.html" class="${p[0]==cur?"on":""}">${p[1]} <span class="t">${p[2]}</span></a>`).join("")}<button class="mys" id="mys">🕵️ <span class="t">Mystery Mode</span></button></nav>`);
const setM=on=>{document.body.classList.toggle("mystery",on);$("#mys").classList.toggle("on",on)};
setM(G("mys",false));
$("#mys").onclick=()=>{const on=!document.body.classList.contains("mystery");S("mys",on);setM(on);window.onMys&&window.onMys()};
const anim=()=>document.querySelectorAll(".grid>*,.stop,.panel").forEach((e,i)=>e.style.animationDelay=i*.08+"s");
const card=e=>`<article class="card"><img src="${e.img}" alt="${e.t}"><div><span class="cat">${e.cat}</span><h3>${e.t}</h3><p class="sub" style="margin:6px 0 0">${e.d}</p><div class="meta"><span>◈ ${e.cost} DT</span><span>◷ ${e.time} min</span></div></div></article>`;
const pg=document.body.dataset.page;
document.body.insertAdjacentHTML("beforeend",'<footer class="ft">KASHFA · Discover beyond your routine ✦ Exemples fictifs : vérifie lieux, prix et horaires avant de partir.</footer>');
document.addEventListener("error",e=>{if(e.target.tagName==="IMG"){e.target.alt="";e.target.removeAttribute("src")}},true);
const burst=(x,y)=>{for(let i=0;i<14;i++){const s=document.createElement("i");s.className="cf";s.textContent=["✦","🎉","⭐","💙"][i%4];s.style.left=x+"px";s.style.top=y+"px";s.style.setProperty("--x",(Math.random()*240-120)+"px");s.style.setProperty("--y",(-20-Math.random()*200)+"px");document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}};
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&matchMedia("(pointer:fine)").matches){let lt=0;document.addEventListener("mousemove",e=>{if(Date.now()-lt<70)return;lt=Date.now();const s=document.createElement("i");s.className="spk";s.textContent="✦";s.style.cssText=`left:${e.clientX}px;top:${e.clientY}px;color:hsl(${Math.random()*360},90%,60%)`;document.body.appendChild(s);setTimeout(()=>s.remove(),800)})}

if(pg==="creer"){
  const st={mood:G("prof","curieuse"),ints:["food","culture"],budget:40,dur:2,sur:50,city:"Tunis"};
  const draw=()=>{
    $("#moods").innerHTML=Object.entries(M).map(([k,v])=>`<button class="chip ${st.mood==k?"on":""}" data-m="${k}">${v[0]} ${v[1]}</button>`).join("");
    $("#ints").innerHTML=Object.entries(T).map(([k,v])=>`<button class="chip ${st.ints.includes(k)?"on":""}" data-i="${k}">${v}</button>`).join("");
    $("#durs").innerHTML=[[2,"⚡ 2 heures"],[4,"☀️ Demi-journée"],[8,"🌈 Journée"]].map(d=>`<button class="chip ${st.dur==d[0]?"on":""}" data-d="${d[0]}">${d[1]}</button>`).join("");
    $("#bv").textContent=st.budget;
    $("#sum").innerHTML=`${M[st.mood][0]} <b>${M[st.mood][2]}</b> · ${st.ints.length} envies · ${st.budget} DT · ${st.dur} h · surprise ${st.sur} %`;
    $("#sv").textContent=st.sur<30?"🧸 Confort":st.sur<70?"🎁 Un peu d'inattendu":"🚀 Ose l'inconnu";
  };
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-m],[data-i],[data-d]");if(!b)return;
    if(b.dataset.m)st.mood=b.dataset.m;
    if(b.dataset.d)st.dur=+b.dataset.d;
    if(b.dataset.i){const i=b.dataset.i;st.ints=st.ints.includes(i)?st.ints.filter(x=>x!=i):[...st.ints,i];if(!st.ints.length)st.ints=[i]}
    draw();
  });
  $("#budget").oninput=e=>{st.budget=+e.target.value;draw()};
  $("#sur").oninput=e=>{st.sur=+e.target.value;draw()};
  $("#city").oninput=e=>st.city=e.target.value.trim();
  $("#go").onclick=()=>{
    const n=st.dur==2?2:st.dur==4?3:4;
    const sc=x=>(st.ints.includes(x.type)?5:0)+(x.moods.includes(st.mood)?3:0)+(st.sur>=70&&["hidden","art","social"].includes(x.type)?2:0);
    let pool=[...E].sort((a,b)=>sc(b)-sc(a)),stops=[],tot=0;
    while(stops.length<n){
      pool=pool.filter(x=>x.cost<=st.budget-tot);if(!pool.length)break;
      let i=0;if(st.sur>=50&&stops.length){const j=pool.findIndex(x=>!st.ints.includes(x.type));if(j>=0)i=j}
      const s=pool.splice(i,1)[0];tot+=s.cost;stops.push(s);
    }
    const city=st.city||"ta ville";
    S("cur",{id:Date.now(),title:`${M[st.mood][2]} · ${city}`,mood:st.mood,budget:st.budget,dur:st.dur,sur:st.sur,city,stops});
    location.href="aventure.html";
  };
  draw();
}

if(pg==="aventure"){
  const a=G("cur",null),rev=new Set([0]),dn=new Set();
  function render(){
    if(!a){$("#out").innerHTML='<div class="panel"><p class="sub">Tu n\'as pas encore d\'aventure.</p><a class="btn" href="creer.html">Créer mon aventure ✨</a></div>';anim();return}
    const my=document.body.classList.contains("mystery"),n=a.stops.length;
    const tc=a.stops.reduce((s,x)=>s+x.cost,0),tt=a.stops.reduce((s,x)=>s+x.time,0),sh=a.stops.filter((s,i)=>!my||rev.has(i)).length;
    $("#out").innerHTML=`<div class="banner"><small>${M[a.mood][2]} · ${a.dur} h · ${a.budget} DT max · surprise ${a.sur}%</small><h2>${a.title}</h2><div class="tots"><span>◈ ${tc} DT estimés</span><span>◷ ~${Math.round(tt/6)/10} h sur place</span><span>🎯 ${dn.size}/${n} missions · ${dn.size*10} pts</span></div></div>`+(my?`<div class="prog"><b style="width:${sh/n*100}%"></b></div><p class="sub">🕵️ ${sh}/${n} étapes révélées</p>`:"")+`<div class="stops">`+
    a.stops.map((s,i)=>{const lk=my&&!rev.has(i);
      return `<div class="st"><i class="dot">${i+1}</i><article class="stop ${lk?"lock":""}"><div class="im"><img src="${s.img}" alt="${lk?"Étape cachée":s.t}">${lk?'<div class="q">🔒</div>':""}</div><div class="in"><span class="cat">${s.cat}</span><h3 class="${lk?"hid":""}">${s.t}</h3><p class="${lk?"hid":""}">${s.d}</p>${lk?`<button class="btn" data-r="${i}">✦ Révéler cette étape</button>`:`<div class="meta"><span>◷ ${s.time} min</span><span>◈ ${s.cost} DT (indicatif)</span></div><button class="mission ${dn.has(i)?"done":""}" data-d="${i}">${dn.has(i)?"✅":"🎯"} ${s.m}</button>`}</div></article></div>`}).join("")+
    `</div><button class="btn" id="save">♡ Enregistrer l'aventure</button><a class="btn alt" href="creer.html">↻ Autre idée</a>`;
    anim();
  }
  window.onMys=render;
  $("#out").addEventListener("click",e=>{
    const r=e.target.closest("[data-r]");if(r){rev.add(+r.dataset.r);render();return}
    const m=e.target.closest("[data-d]");if(m){const i=+m.dataset.d;if(dn.has(i))dn.delete(i);else{dn.add(i);burst(e.clientX,e.clientY)}render();return}
    if(e.target.id==="save"){const l=G("saved",[]);if(!l.some(x=>x.id==a.id)){l.unshift(a);S("saved",l)}e.target.textContent="✓ Enregistrée";burst(e.clientX,e.clientY)}
  });
  render();
}

if(pg==="decouvrir"){
  let f="all";
  const d=()=>{
    $("#fl").innerHTML=[["all","✨ Tout"],...Object.entries(T),["rnd","🎲 Surprends-moi"]].map(x=>`<button class="chip ${f==x[0]?"on":""}" data-f="${x[0]}">${x[1]}</button>`).join("");
    $("#list").innerHTML=(f=="rnd"?[E[Math.random()*E.length|0]]:E.filter(e=>f=="all"||e.type==f)).map(card).join("");anim();
  };
  document.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){f=b.dataset.f;d()}});
  d();
}

if(pg==="carnet"){
  const d=()=>{
    const l=G("saved",[]),ns=l.reduce((s,a)=>s+a.stops.length,0),dt=l.reduce((s,a)=>s+a.stops.reduce((t,x)=>t+x.cost,0),0);
    const bd=[[1,"🏅 Première aventure"],[3,"🔥 Aventurière"],[5,"🌍 Globe-trotteuse"]].filter(b=>l.length>=b[0]);
    $("#cs").innerHTML=`<div class="stat"><b>${l.length}</b>aventures</div><div class="stat"><b>${ns}</b>étapes</div><div class="stat"><b>${dt}</b>DT prévus</div>`+(bd.length?`<div class="stat bdg">${bd.map(b=>`<span>${b[1]}</span>`).join("")}</div>`:"");
    $("#list").innerHTML=l.length?l.map(a=>`<div class="panel"><h3>${a.title}</h3><p class="sub" style="margin:4px 0 0">${M[a.mood][2]} · ${a.dur} h · ${a.budget} DT · ${a.stops.length} étapes</p><div class="thumbs">${a.stops.map(s=>`<img src="${s.img}" alt="">`).join("")}</div><button class="btn" data-v="${a.id}">Revoir</button><button class="btn alt" data-x="${a.id}">Supprimer</button></div>`).join(""):'<div class="panel"><p class="sub">Ton carnet est vide. Enregistre une aventure pour la retrouver ici.</p><a class="btn" href="creer.html">Créer une aventure ✨</a></div>';
    anim();
  };
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-v],[data-x]");if(!b)return;
    if(b.dataset.x){S("saved",G("saved",[]).filter(a=>a.id!=+b.dataset.x));d()}
    else{S("cur",G("saved",[]).find(a=>a.id==+b.dataset.v));location.href="aventure.html"}
  });
  d();
}

if(pg==="profil"){
  const Q=[["Un samedi libre, tu choisis…",[["Une table que tu ne connais pas","gourmande"],["Un lieu que presque personne ne connaît","curieuse"],["Une balade tranquille au vert","zen"],["Un défi imprévu en ville","audacieuse"]]],["Ce qui te fait le plus envie :",[["Une nouvelle saveur","gourmande"],["Une histoire cachée","curieuse"],["Un moment de calme","zen"],["Une aventure improvisée","audacieuse"]]],["Avec des amis, ton plan idéal :",[["Goûter une cuisine d'ailleurs","gourmande"],["Explorer un quartier inconnu","curieuse"],["Un pique-nique sans stress","zen"],["Relever des missions en ville","audacieuse"]]],["Face à l'inattendu, tu…",[["Goûtes avec plaisir","gourmande"],["Fouilles pour comprendre","curieuse"],["Prends ton temps","zen"],["Fonces !","audacieuse"]]]];
  let qi=0,sc={curieuse:0,gourmande:0,zen:0,audacieuse:0};
  const d=()=>{
    const p=G("prof","curieuse"),n=Q.length;
    $("#cur").innerHTML=`<small>TON PROFIL DU JOUR</small><h2>${M[p][0]} ${M[p][2]}</h2>`;
    if(qi<n)$("#quiz").innerHTML=`<small class="cat">TEST EXPERIENCE DNA</small><div class="prog"><b style="width:${qi/n*100}%"></b></div><h3 style="margin:14px 0">${qi+1}/${n} · ${Q[qi][0]}</h3><div class="chips">${Q[qi][1].map(o=>`<button class="chip" data-a="${o[1]}">${o[0]}</button>`).join("")}</div>`;
    else $("#quiz").innerHTML=`<h3 style="margin-bottom:10px">Ton résultat ✨</h3>`+Object.entries(sc).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<p>${M[k][0]} ${M[k][2]} · ${Math.round(v/n*100)} %</p><div class="prog"><b style="width:${v/n*100}%"></b></div>`).join("")+`<p style="margin-top:16px"><button class="btn" data-q="1">↻ Refaire le test</button><a class="btn alt" href="creer.html">Créer mon aventure ✨</a></p>`;
    $("#list").innerHTML=Object.entries(M).map(([k,v])=>`<div class="panel pf ${p==k?"sel":""}" data-p="${k}"><div style="font-size:2.5rem">${v[0]}</div><h3>${v[2]}</h3><p class="sub" style="margin:6px 0 0">${v[3]}</p></div>`).join("");
    anim();
  };
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-a],[data-q],[data-p]");if(!b)return;
    if(b.dataset.a){sc[b.dataset.a]++;qi++;if(qi==Q.length){S("prof",Object.entries(sc).sort((x,y)=>y[1]-x[1])[0][0]);burst(e.clientX,e.clientY)}}
    else if(b.dataset.q){qi=0;sc={curieuse:0,gourmande:0,zen:0,audacieuse:0}}
    else S("prof",b.dataset.p);
    d();
  });
  d();
}

if(pg==="index"){
  $("#pro").innerHTML=Object.entries(M).map(([k,v])=>`<a class="pcard p-${k}" href="profil.html"><span>${v[0]}</span><h3>${v[2]}</h3><p>${v[3]}</p></a>`).join("");
  $("#feat").innerHTML=E.slice(0,4).map(card).join("");
  document.querySelectorAll("[data-c]").forEach(b=>{let n=+b.dataset.c,t=0;const id=setInterval(()=>{b.textContent=++t;if(t>=n)clearInterval(id)},70)});
}
anim();
