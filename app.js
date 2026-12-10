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
["culture2","HISTOIRES LOCALES","Les détails du patrimoine","Observe les façades et les traditions qui rendent un quartier unique.","culture",["zen","curieuse"],0,40,"1511818966892-d7d671e672a2","Capture un détail que personne ne regarde."]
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

if(pg==="creer"){
  const st={mood:G("prof","curieuse"),ints:["food","culture"],budget:40,dur:2,sur:50,city:"Tunis"};
  const draw=()=>{
    $("#moods").innerHTML=Object.entries(M).map(([k,v])=>`<button class="chip ${st.mood==k?"on":""}" data-m="${k}">${v[0]} ${v[1]}</button>`).join("");
    $("#ints").innerHTML=Object.entries(T).map(([k,v])=>`<button class="chip ${st.ints.includes(k)?"on":""}" data-i="${k}">${v}</button>`).join("");
    $("#durs").innerHTML=[[2,"⚡ 2 heures"],[4,"☀️ Demi-journée"],[8,"🌈 Journée"]].map(d=>`<button class="chip ${st.dur==d[0]?"on":""}" data-d="${d[0]}">${d[1]}</button>`).join("");
    $("#bv").textContent=st.budget;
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
  const a=G("cur",null),rev=new Set([0]);
  function render(){
    if(!a){$("#out").innerHTML='<div class="panel"><p class="sub">Tu n\'as pas encore d\'aventure.</p><a class="btn" href="creer.html">Créer mon aventure ✨</a></div>';anim();return}
    const my=document.body.classList.contains("mystery");
    $("#out").innerHTML=`<div class="banner"><small>${M[a.mood][2]} · ${a.dur} h · ${a.budget} DT max · surprise ${a.sur}%</small><h2>${a.title}</h2></div>`+
    a.stops.map((s,i)=>{const lk=my&&!rev.has(i);
      return `<article class="stop ${lk?"lock":""}"><div class="im"><img src="${s.img}" alt="${lk?"Étape cachée":s.t}"><span class="num">${i+1}</span>${lk?'<div class="q">🔒</div>':""}</div><div class="in"><span class="cat">${s.cat}</span><h3 class="${lk?"hid":""}">${s.t}</h3><p class="${lk?"hid":""}">${s.d}</p>${lk?`<button class="btn" data-r="${i}">✦ Révéler cette étape</button>`:`<div class="meta"><span>◷ ${s.time} min</span><span>◈ ${s.cost} DT (indicatif)</span></div><div class="mission">🎯 ${s.m}</div>`}</div></article>`}).join("")+
    `<button class="btn" id="save">♡ Enregistrer l'aventure</button><a class="btn alt" href="creer.html">↻ Autre idée</a>`;
    anim();
  }
  window.onMys=render;
  $("#out").addEventListener("click",e=>{
    const r=e.target.closest("[data-r]");if(r){rev.add(+r.dataset.r);render();return}
    if(e.target.id==="save"){const l=G("saved",[]);if(!l.some(x=>x.id==a.id)){l.unshift(a);S("saved",l)}e.target.textContent="✓ Enregistrée"}
  });
  render();
}

if(pg==="decouvrir"){
  let f="all";
  const d=()=>{
    $("#fl").innerHTML=[["all","✨ Tout"],...Object.entries(T)].map(x=>`<button class="chip ${f==x[0]?"on":""}" data-f="${x[0]}">${x[1]}</button>`).join("");
    $("#list").innerHTML=E.filter(e=>f=="all"||e.type==f).map(card).join("");anim();
  };
  document.addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(b){f=b.dataset.f;d()}});
  d();
}

if(pg==="carnet"){
  const d=()=>{
    const l=G("saved",[]);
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
  const d=()=>{
    const p=G("prof","curieuse");
    $("#cur").innerHTML=`<small>TON PROFIL DU JOUR</small><h2>${M[p][0]} ${M[p][2]}</h2>`;
    $("#list").innerHTML=Object.entries(M).map(([k,v])=>`<div class="panel pf ${p==k?"sel":""}" data-p="${k}"><div style="font-size:2.5rem">${v[0]}</div><h3>${v[2]}</h3><p class="sub" style="margin:6px 0 0">${v[3]}</p></div>`).join("");
    anim();
  };
  document.addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b){S("prof",b.dataset.p);d()}});
  d();
}
anim();
