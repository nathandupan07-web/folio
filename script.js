(function(){
document.documentElement.classList.add("js");
var IMG="assets/img/";
/* g = groupe : j (joueurs, 1080x1920) ou c (clubs, 1512x2016) */
var P=[
 {f:"n-derby-bleu.jpg",t:"Derby",s:"ISL · CB – FC Goa · 13 décembre",g:"j"},
 {f:"n-match-bordeaux.jpg",t:"Sebastian Gutierrez",s:"Chennaiyin – Churchill Brothers",g:"j"},
 {f:"n-chennaiyin-ciel.jpg",t:"Chennaiyin – Churchill Brothers",s:"Indian Super League · autre direction",g:"j"},
 {f:"n-derby-gris.jpg",t:"Derby",s:"ISL · Churchill Brothers – FC Goa",g:"j"},
 {f:"md-chelsea-astonvilla.jpg",t:"Chelsea – Aston Villa",s:"Premier League · Stamford Bridge",g:"j"},
 {f:"md-famalicao-porto.jpg",t:"Famalicão – FC Porto",s:"Liga Portugal · 15e journée",g:"j"},
 {f:"md-dembele-havre-cerfa.jpg",t:"Malyk Dembélé",s:"Le Havre – Cerfa FC · Gambardella U19 · 32e de finale",g:"j"},
 {f:"n-gunet-coupe-cher.jpg",t:"Théo Gunet",s:"Coupe du Cher · 1/16 de finale",g:"j"},
 {f:"n-gunet-amboise.jpg",t:"Théo Gunet",s:"Saint-Doulchard – AC Amboise · Régional 2",g:"j"},
 {f:"n-gutierrez-v3.jpg",t:"Sebastian Gutierrez",s:"Kerala Blasters – Churchill Brothers",g:"j"},
 {f:"md-julie-dufour.jpg",t:"Julie Dufour",s:"Portland Thorns – NC Courage · NWSL",g:"j"},
 {f:"md-bouygue-feyenoord.jpg",t:"Charles Bouygue",s:"PSG – Feyenoord",g:"j"},
 {f:"md-doku-belgique.jpg",t:"Doku",s:"Turquie – Belgique · Ligue des nations",g:"j"},
 {f:"md-balma-parisfc.jpg",t:"Balma",s:"Paris FC",g:"j"},
 {f:"hero-ilan-balma.jpg",t:"Ilan Balma",s:"Jour de match",g:"j"},
 {f:"md-bournemouth.jpg",t:"Bournemouth – Brentford",s:"Premier League",g:"j"},
 {f:"md-aliassime.jpg",t:"Auger-Aliassime",s:"Tennis · Chili – Canada",g:"j"},
 {f:"md-coventry-dore.jpg",t:"Doré",s:"Coventry – Wigan",g:"j"},
 {f:"md-leeds.jpg",t:"Leeds – Manchester United",s:"FA Cup",g:"j"},
 {f:"md-elanga.jpg",t:"Elanga",s:"Newcastle – Manchester City · demi-finale",g:"j"},
 {f:"md-schalke.jpg",t:"Darmstadt – Schalke",s:"2. Bundesliga",g:"j"},
 {f:"md-cherki-derby.jpg",t:"Derby lyonnais",s:"Lyon – Saint-Priest",g:"j"},
 {f:"md-robinio-vaz.jpg",t:"Robinio Vaz",s:"Jour de match",g:"j"},
 {f:"md-mantsounga-nantes.jpg",t:"Nantes – Nice",s:"Mantsounga · Ligue 1",g:"j"},
 {f:"md-mantsounga-brest.jpg",t:"Nice – Brest",s:"Mantsounga · Ligue 1",g:"j"},
 {f:"md-mantsounga-cdf.jpg",t:"Nice – Montpellier",s:"Mantsounga · Coupe de France",g:"j"},
 {f:"md-mantsounga-europa.jpg",t:"Ludogorets – Nice",s:"Mantsounga · Europa League",g:"j"},
 {f:"md-bouygue-havre.jpg",t:"Paris – Le Havre",s:"Jour de match",g:"j"},
 {f:"md-cannes-escoffier.jpg",t:"Malpasse – AS Cannes",s:"Escoffier · Régional U15",g:"j"},
 {f:"md-burundi-quart.jpg",t:"Tournament of Talents",s:"Impact Academy · quart de finale",g:"j"},
 {f:"md-gunet-stdoulchard.jpg",t:"Saint-Doulchard",s:"Gunet · Avoine – Chinon",g:"j"},
 {f:"hero-gunet-leblanc.jpg",t:"Saint-Doulchard",s:"Gunet · Le Blanc",g:"j"},
 {f:"hero-gunet-foecy.jpg",t:"Game Day",s:"Gunet · Foëcy",g:"j"},
 {f:"md-stdoulchard-amily.jpg",t:"Saint-Doulchard",s:"Amily · univers Hunter x Hunter",g:"j"},
 {f:"md-stdoulchard-chartres.jpg",t:"Saint-Doulchard – Chartres",s:"Jour de match",g:"j"},
 {f:"md-gameday.jpg",t:"Game Day",s:"Fleury · Le Puy-Foot",g:"j"},
 {f:"hero-kembo-dieppe.jpg",t:"Kembo",s:"Coupe de France · Dieppe",g:"j"},
 {f:"club-luneraysienne.jpg",t:"Lunéraysienne",s:"Régional · univers montagne",g:"j"},
 {f:"md-france-paysbas.jpg",t:"Pays-Bas – France",s:"Équipe de France féminine",g:"j"},
 {f:"n-parisfc-rouge.jpg",t:"Paris FC – Le Mans",s:"Mafouta · Gueye · version rouge",g:"c"},
 {f:"n-fff-bordeaux.jpg",t:"France – Turquie",s:"Place de la Bourse, Bordeaux",g:"c"},
 {f:"club-fff-belgique.jpg",t:"France – Belgique",s:"Équipe de France",g:"c"},
 {f:"club-fff-italie.jpg",t:"France – Italie",s:"Équipe de France",g:"c"},
 {f:"hero-fff-italie-pluie.jpg",t:"France – Italie",s:"Mise en situation, abribus",g:"c"},
 {f:"club-lemans-monaco.jpg",t:"Le Mans – Monaco",s:"Ligue 2",g:"c"},
 {f:"club-lemans-troyes.jpg",t:"Le Mans – Troyes",s:"Jour de match",g:"c"},
 {f:"hero-lemans-lens.jpg",t:"Le Mans – Lens",s:"Compte fan Le Mans FC",g:"c"},
 {f:"hero-lemans-lorient.jpg",t:"Le Mans – Lorient",s:"Compte fan Le Mans FC",g:"c"},
 {f:"md-psg-ucl.jpg",t:"PSG – Bayern",s:"Ligue des champions",g:"c"},
 {f:"md-ivory-coast.jpg",t:"France – Côte d'Ivoire",s:"Concept",g:"c"}
];
var ALL=P.map(function(p){p.src=IMG+p.f;return p});
function idx(f){for(var i=0;i<ALL.length;i++)if(ALL[i].f===f)return i}

/* ---- mur du hero ---- */
var wall=document.getElementById("wall");
var pool=ALL.filter(function(p){return !/lemans-lorient|fff-italie-pluie/.test(p.f)});
for(var c=0;c<6;c++){
  var col=document.createElement("div");col.className="col";
  var list=[];for(var i=0;i<8;i++)list.push(pool[(c*7+i*3)%pool.length]);
  list=list.concat(list);
  list.forEach(function(p){var im=new Image();im.src=p.src;im.alt="";im.decoding="async";col.appendChild(im)});
  wall.appendChild(col);
}

/* ---- bandeau ---- */
var words=["Affiches de match","Jour de match","Design sportif","Direction artistique","Motion","Interfaces","U15 → Pro","Photoshop","Figma","After Effects","Blender"];
var tk=document.getElementById("ticker"),h="";
for(var r=0;r<2;r++)words.forEach(function(w,i){h+='<span>'+w+'</span><span class="s">'+(i%2?"✦":"✺")+'</span>'});
tk.innerHTML=h+h;

/* ---- récent ---- */
var recent=[
 {f:"md-chelsea-astonvilla.jpg",d:"Décembre 2026",tx:"Premier League : un portrait géant en haut, la planète en fond et un titre chromé pour Chelsea – Aston Villa.",nw:1},
 {f:"md-famalicao-porto.jpg",d:"Décembre 2026",tx:"Liga Portugal : un joueur du FC Porto qui court dans des ruines sous l'orage, obélisques, éclair et corbeaux.",nw:1},
 {f:"md-dembele-havre-cerfa.jpg",d:"Décembre 2026",tx:"Gambardella U19 : le joueur dans une grotte face à la mer, la coupe en trophée, des reflets arc-en-ciel et un grand nom flou derrière lui.",nw:1},
 {f:"n-derby-bleu.jpg",d:"Décembre 2026",tx:"Un derby de l'Indian Super League sous la pluie, avec la manette de jeu en bas de l'affiche et le score en direct en haut.",nw:1},
 {f:"n-match-bordeaux.jpg",d:"Décembre 2026",tx:"Un échiquier géant devant un palais indien : le match comme une partie, en bordeaux et blanc.",nw:1},
 {f:"n-parisfc-rouge.jpg",d:"Décembre 2026",tx:"Un enfant sur les épaules de son père dans le stade. Décliné en rouge, en vert et en vert flouté.",nw:1},
 {f:"n-gunet-coupe-cher.jpg",d:"Décembre 2026",tx:"Coupe du Cher : lumière de stade, typographie dorée, maillot jaune et bleu de Saint-Doulchard."},
 {f:"n-gutierrez-v3.jpg",d:"Décembre 2026",tx:"Carte de score repositionnée entre la première et la troisième version, pour dégager le joueur."},
 {f:"md-julie-dufour.jpg",d:"Décembre 2026",tx:"Portland Thorns – NC Courage : deux joueuses, une composition en miroir rouge et noir."}
];
var rail=document.getElementById("rail");
recent.forEach(function(r){
  var i=idx(r.f),p=ALL[i],a=document.createElement("article");a.className="card rv"+(p.g==="c"?" wide":"");
  a.innerHTML='<div class="im" data-i="'+i+'"><span class="tag'+(r.nw?' new':'')+'">'+(r.nw?'Nouveau':r.d)+'</span><img src="'+p.src+'" alt="Affiche '+p.t+'"></div><div class="tx"><small>'+r.d+'</small><b>'+p.t+'</b><p>'+r.tx+'</p></div>';
  rail.appendChild(a);
});

/* ---- archive : deux grilles décalées ---- */
var gj=document.getElementById("grid-j"),gc=document.getElementById("grid-c");
var tiles={j:[],c:[]};
ALL.forEach(function(p,i){
  var b=document.createElement("button");b.className="tile";b.dataset.i=i;
  b.innerHTML='<img src="'+p.src+'" alt="Affiche '+p.t+'"><span class="cap"><b>'+p.t+'</b><span>'+p.s+'</span></span>';
  tiles[p.g].push(b);
});
document.getElementById("count-j").textContent="("+tiles.j.length+")";
document.getElementById("count-c").textContent="("+tiles.c.length+")";
var OFF=[0,64,22,88,40,70];
function layout(){
  var w=window.innerWidth,n=w>1200?6:w>900?5:w>620?3:2;
  [[gj,tiles.j],[gc,tiles.c]].forEach(function(x){
    if(x[0].dataset.n==n)return;x[0].dataset.n=n;x[0].innerHTML="";
    var cols=[];for(var c=0;c<n;c++){var d=document.createElement("div");d.className="mcol";d.style.paddingTop=OFF[c%OFF.length]+"px";x[0].appendChild(d);cols.push(d)}
    x[1].forEach(function(t,i){cols[i%n].appendChild(t)});
  });
}
layout();window.addEventListener("resize",layout);

/* ---- clients ---- */
var CL=[
 ["Joueurs professionnels",[["Gignac","Joueur professionnel"],["Robinio Vaz","Joueur professionnel"],["Julie Dufour","Joueuse professionnelle"],["Mantsounga","OGC Nice · Ligue 1, Coupe de France, Europa League"],["Joueurs pros en Inde","Indian Super League"],["Joueurs pros au Burundi","Championnat burundais"]]],
 ["Jeunes joueurs",[["Malyk Dembélé","Le Havre U19"],["Charles Bouygue","PSG U19"],["Théo Gunet","Saint-Doulchard · Régional 2"],["Agence de jeunes joueurs","Championnat d'Angleterre"]]],
 ["Clubs, comptes et agences",[["USRL","Club de football"],["@leptitmanceau","Compte Instagram"],["Agence de joueurs","Joueurs de National"]]]
];
var cl=document.getElementById("clients-list");
CL.forEach(function(g){
  var d=document.createElement("div");d.className="cl-g rv";
  d.innerHTML="<h3>"+g[0]+'</h3><div class="cl-row">'+g[1].map(function(c){return '<div class="cl"><b>'+c[0]+'</b><span>'+c[1]+'</span></div>'}).join("")+"</div>";
  cl.appendChild(d);
});

/* ---- compteur ---- */
var cnt=document.querySelector("[data-count]");
if(cnt){var io2=new IntersectionObserver(function(en){if(en[0].isIntersecting){io2.disconnect();var s=performance.now(),to=+cnt.dataset.count;(function a(n){var k=Math.min(1,(n-s)/1600);cnt.textContent=Math.round(to*(1-Math.pow(1-k,3)))+cnt.dataset.suffix;if(k<1)requestAnimationFrame(a)})(s)}});io2.observe(cnt)}

/* ---- comparateurs ---- */
document.querySelectorAll(".cmp").forEach(function(f){if(f.classList.contains("wide"))f.querySelector(".cmp-stage").style.aspectRatio="3/4";
  var st=f.querySelector(".cmp-stage"),kn=f.querySelector(".knob");
  st.querySelector(".a").src=f.dataset.a;st.querySelector(".b").src=f.dataset.b;
  function set(p){p=Math.max(0,Math.min(100,p));st.style.setProperty("--p",p+"%");kn.setAttribute("aria-valuenow",Math.round(p))}
  function mv(x){var r=st.getBoundingClientRect();set((x-r.left)/r.width*100)}
  var dn=false;
  st.addEventListener("pointerdown",function(e){dn=true;st.setPointerCapture(e.pointerId);mv(e.clientX)});
  st.addEventListener("pointermove",function(e){if(dn)mv(e.clientX)});
  st.addEventListener("pointerup",function(){dn=false});
  kn.addEventListener("keydown",function(e){var v=+kn.getAttribute("aria-valuenow");if(e.key==="ArrowLeft")set(v-5);if(e.key==="ArrowRight")set(v+5)});
  var t=0;(function demo(){ // petite démo au premier affichage
    var io=new IntersectionObserver(function(en){if(en[0].isIntersecting){io.disconnect();var s=performance.now();(function a(n){var k=(n-s)/1400;if(k<1){set(50+30*Math.sin(k*Math.PI*2)*(1-k));requestAnimationFrame(a)}else set(50)})(s)}},{threshold:.6});io.observe(st);
  })();
});

/* ---- parcours ---- */
var tl=[
 ["Aujourd'hui","BUT MMI 2e année · IUT Nancy-Charlemagne. Design sportif pour des joueurs, des clubs et des pages de supporters.",1],
 ["Mars 2026","Stage UX/UI Design chez Socotec.io : design system, maquettes Figma, intégration Vuetify."],
 ["2025","Baccalauréat général (mention assez bien) et entrée en BUT MMI. Collaborations avec des joueurs professionnels, des clubs et des comptes sportifs."],
 ["Octobre 2024","Je me spécialise dans le design sportif."],
 ["2023","Stage de seconde chez Socotec.io, à Lyon, auprès d'un infographiste."],
 ["2021","Stage de troisième au musée des Confluences : première expérience en infographie."]
];
var t=document.getElementById("timeline");
tl.forEach(function(x){var d=document.createElement("div");if(x[2])d.className="now";d.innerHTML="<b>"+x[0]+"</b><span>"+x[1]+"</span>";t.appendChild(d)});
["Photoshop","Illustrator","After Effects","Figma","Blender","Photopea","Canva","Instagram","IA générative"].forEach(function(n){var l=document.createElement("li");l.textContent=n;document.getElementById("tools").appendChild(l)});
["Direction artistique","Typographie","Retouche photo","Montage vidéo","Motion design","UX/UI","WordPress","Bases de SEO","Gestion de projet","Anglais B1","Espagnol B1"].forEach(function(n){var l=document.createElement("li");l.textContent=n;document.getElementById("skills").appendChild(l)});

/* ---- lightbox ---- */
var lb=document.getElementById("lb"),lbI=lb.querySelector("img"),lbV=lb.querySelector("video"),lbC=lb.querySelector("figcaption"),cur=-1,mode="img";
function nav(v){lb.querySelectorAll(".lb-n").forEach(function(b){b.style.visibility=v?"visible":"hidden"})}
function open(i){
  nav(1);mode="img";cur=i;var p=ALL[i];lbV.pause();lbV.hidden=true;lbI.hidden=false;lbI.src=p.src;lbI.alt=p.t;
  lbC.innerHTML="<b>"+p.t+"</b> · "+p.s;lb.hidden=false;document.body.style.overflow="hidden";
}
function openSrc(src,cap){nav(0);mode="one";lbV.hidden=true;lbI.hidden=false;lbI.src=src;lbC.textContent=cap;lb.hidden=false;document.body.style.overflow="hidden"}
function openVid(src,cap){nav(0);mode="one";lbI.hidden=true;lbV.hidden=false;lbV.src=src;lbV.play().catch(function(){});lbC.textContent=cap;lb.hidden=false;document.body.style.overflow="hidden"}
function close(){lb.hidden=true;lbV.pause();lbV.removeAttribute("src");document.body.style.overflow=""}
function step(d){if(mode!=="img")return;var g=ALL[cur].g,v=ALL.map(function(p,i){return p.g===g?i:-1}).filter(function(i){return i>=0});var k=v.indexOf(cur);open(v[(k+d+v.length)%v.length])}
document.addEventListener("click",function(e){
  var t=e.target.closest(".tile,.card .im");if(t){open(+t.dataset.i);return}
  var s=e.target.closest(".shot");if(s){openSrc(s.dataset.lb,s.dataset.cap);return}
  var v=e.target.closest(".vid");if(v){openVid(v.dataset.video,v.dataset.cap);return}
  if(e.target.closest(".lb-x")||e.target===lb)close();
  if(e.target.closest(".prev"))step(-1);if(e.target.closest(".next"))step(1);
});
document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")close();if(e.key==="ArrowLeft")step(-1);if(e.key==="ArrowRight")step(1)});

/* ---- apparition + menu actif ---- */
var rv=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");rv.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll(".rv,.sec-head,.cmp,.panel,.ia,.tl div").forEach(function(el){el.classList.add("rv");rv.observe(el)});
var links=[].slice.call(document.querySelectorAll(".menu a"));
var so=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting)links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+x.target.id)})})},{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("section.sec").forEach(function(s){so.observe(s)});
document.getElementById("year").textContent=new Date().getFullYear();
})();
