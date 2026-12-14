var SHOPEE="https://shopee.com.br"; // troque pelo link da sua loja ou do produto na Shopee
var P=[
{id:"davi",n:"Davi",d:"O pastor corajoso, com sua funda na mão. Ideal para contar a história de Davi e Golias.",p:79.9,i:"images/davi.webp"},
{id:"jesus",n:"Jesus",d:"Túnica branca e sorriso acolhedor. Uma peça serena para o quarto ou o altar da família.",p:79.9,i:"images/jesus.webp"},
{id:"jose",n:"José",d:"Com o manto colorido que o tornou famoso. Cheio de cor e detalhes dourados.",p:79.9,i:"images/jose.webp"},
{id:"moises",n:"Moisés",d:"Segurando as tábuas dos Dez Mandamentos, escritas em hebraico.",p:79.9,i:"images/moises.webp"},
{id:"noe",n:"Noé",d:"Abraçado à sua arca e ao cajado. Perfeito para presentear crianças.",p:79.9,i:"images/noe.webp"}];
P.forEach(function(x){x.p=12;x.u=SHOPEE});
var $=function(s){return document.getElementById(s)};
var brl=function(v){return "R$ "+v.toFixed(2).replace(".",",")};
var cart={};try{cart=JSON.parse(localStorage.getItem("ph-cart")||"{}")}catch(e){}
function save(){try{localStorage.setItem("ph-cart",JSON.stringify(cart))}catch(e){}}
function find(id){return P.filter(function(x){return x.id===id})[0]}

// carrossel (lista duplicada para loop contínuo)
var tr=$("track"),html="";
for(var k=0;k<2;k++)P.forEach(function(x){html+='<button class="item" data-id="'+x.id+'" aria-label="'+x.n+'"><img src="'+x.i+'" alt="Boneco '+x.n+'"><span class="name">'+x.n+'</span><small class="cm">10 cm</small><span class="acts"><span class="b1" role="button" data-a="buy" style="display:block;text-align:center;padding:12px;border-radius:14px;font-weight:800;box-shadow:0 6px 16px rgba(20,35,60,.3)">Comprar</span><span class="b2" role="button" data-a="view" style="display:block;text-align:center;padding:12px;border-radius:14px;font-weight:800;box-shadow:0 6px 16px rgba(20,35,60,.3)">Ver produto</span></span></button>'});
tr.innerHTML=html;
var stage=$("stage"),sel=null;
function clearSel(){stage.classList.remove("paused");if(sel)sel.classList.remove("sel");sel=null;$("hint").textContent="Toque em um boneco para escolher"}
tr.addEventListener("click",function(e){
  var it=e.target.closest(".item");if(!it)return;
  var a=e.target.closest("[data-a]");
  if(a){e.stopPropagation();var id=it.dataset.id;clearSel();a.dataset.a==="buy"?add(id,true):openProd(id);return}
  if(sel===it){clearSel();return}
  if(sel)sel.classList.remove("sel");
  sel=it;it.classList.add("sel");stage.classList.add("paused");$("hint").textContent="Toque fora para continuar";
});
document.addEventListener("click",function(e){if(sel&&!e.target.closest(".item"))clearSel()});

// vitrine
$("grid").innerHTML=P.map(function(x){return '<div class="card"><span class="tag">10 cm</span><div class="mv" data-v="'+x.id+'"><img src="'+x.i+'" alt="Boneco '+x.n+'"><video muted loop playsinline preload="none" poster="videos/'+x.id+'_poster.jpg" data-src="videos/'+x.id+'.mp4"></video><b class="pl">▶ Ver em vídeo</b></div><h3>'+x.n+'</h3><p>'+x.d+'</p><div class="price">'+brl(x.p)+'</div><button class="add" data-add="'+x.id+'">Adicionar ao carrinho</button></div>'}).join("");
$("grid").addEventListener("click",function(e){
  var a=e.target.closest("[data-add]"),v=e.target.closest("[data-v]");
  if(a)add(a.dataset.add);else if(v)openProd(v.dataset.v);
});

// produto
function openProd(id){var x=find(id);
  $("prod").innerHTML='<button class="x" data-close aria-label="Fechar">×</button><video class="pv" src="videos/'+x.id+'.mp4" poster="videos/'+x.id+'_poster.jpg" autoplay loop muted playsinline controls></video><h2 style="font-size:28px;margin:14px 0 6px">'+x.n+'</h2><p style="color:var(--mute);margin:0 0 10px">'+x.d+'</p><p class="sz">Altura: 10 cm</p><div class="price" style="font-size:22px">'+brl(x.p)+'</div><button class="wide" data-buy="'+x.id+'">Adicionar ao carrinho</button><a class="wide alt" href="'+x.u+'" target="_blank" rel="noopener">Comprar na Shopee</a>';
  $("prod").classList.add("on");$("ov").classList.add("on")}
$("prod").addEventListener("click",function(e){
  if(e.target.closest("[data-close]"))closeAll();
  var b=e.target.closest("[data-buy]");if(b){add(b.dataset.buy);closeAll()}
});

// carrinho
function toast(t){var el=$("toast");el.textContent=t;el.classList.add("on");setTimeout(function(){el.classList.remove("on")},1800)}
function add(id,open){cart[id]=(cart[id]||0)+1;bump();save();render();toast(find(id).n+" foi para o carrinho");if(open)openCart()}
function render(){
  var n=0,t=0,h="";
  Object.keys(cart).forEach(function(id){var x=find(id),q=cart[id];if(!x||q<1)return;n+=q;t+=q*x.p;
    h+='<div class="ln"><img src="'+x.i+'" alt=""><div><b>'+x.n+'</b>'+brl(x.p)+'</div><div class="q"><button data-m="'+id+'" aria-label="Diminuir">−</button><span>'+q+'</span><button data-p="'+id+'" aria-label="Aumentar">+</button></div></div>'});
  $("lines").innerHTML=h||'<div class="empty">Seu carrinho está vazio.<br>Escolha um boneco para começar.</div>';
  $("count").textContent=n;$("total").textContent=brl(t);$("checkout").disabled=!n;$("checkout").style.opacity=n?1:.5}
$("lines").addEventListener("click",function(e){
  var m=e.target.closest("[data-m]"),p=e.target.closest("[data-p]");
  if(m){cart[m.dataset.m]--;if(cart[m.dataset.m]<1)delete cart[m.dataset.m]}
  if(p)cart[p.dataset.p]++;
  save();render()});
function openCart(){$("cart").classList.add("on");$("ov").classList.add("on")}
function closeAll(){var pv=document.querySelector(".pv");if(pv)pv.pause();["cart","prod","ov"].forEach(function(i){$(i).classList.remove("on")})}
$("openCart").onclick=openCart;$("closeCart").onclick=closeAll;$("ov").onclick=closeAll;
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeAll();clearSel()}});
$("checkout").onclick=function(){
  var msg="Olá! Quero fazer este pedido:\n",t=0;
  Object.keys(cart).forEach(function(id){var x=find(id);msg+=cart[id]+"x "+x.n+" - "+brl(cart[id]*x.p)+"\n";t+=cart[id]*x.p});
  msg+="Total: "+brl(t);
  window.open(SHOPEE,"_blank")};
render();

// === novidades: video nos cards, progresso, kit, confete ===
var SOUND=$("snd");SOUND.onclick=function(){var v=$("mv");v.muted=!v.muted;SOUND.textContent=v.muted?"🔇":"🔊"};
document.querySelectorAll(".mv").forEach(function(m){var v=m.querySelector("video");
 function on(){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){});m.classList.add("pl-on")}
 function off(){v.pause();m.classList.remove("pl-on")}
 m.addEventListener("mouseenter",on);m.addEventListener("mouseleave",off);
 m.addEventListener("click",function(e){if(matchMedia("(hover:none)").matches&&!m.classList.contains("pl-on")){e.stopPropagation();on()}else openProd(m.dataset.v)},true)});
function have(){return P.filter(function(x){return cart[x.id]>0}).length}
var _r=render;render=function(){_r();var n=have();$("pf").style.width=n/5*100+"%";$("pt").textContent=n>=5?"Coleção completa! 🎉":n?"Faltam "+(5-n)+" para completar a coleção":"Monte a coleção dos 5 heróis"};
$("kit").onclick=function(){P.forEach(function(x){if(!cart[x.id])cart[x.id]=1});save();render();toast("Coleção completa no carrinho");openCart();burst(innerWidth/2,innerHeight/2)};
var cv=$("fx"),g=cv.getContext("2d"),F=[];cv.width=innerWidth;cv.height=innerHeight;
function burst(x,y){for(var i=0;i<60;i++)F.push({x:x,y:y,vx:(Math.random()-.5)*12,vy:Math.random()*-12-2,r:Math.random()*5+3,h:[45,150,200,20,330][i%5],l:90});if(F.length==60)tick()}
function tick(){g.clearRect(0,0,cv.width,cv.height);F=F.filter(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.l--;g.fillStyle="hsla("+p.h+",90%,60%,"+Math.min(1,p.l/40)+")";g.fillRect(p.x,p.y,p.r,p.r*1.6);return p.l>0});F.length&&requestAnimationFrame(tick)}
function bump(){var b=$("openCart");b.classList.remove("bump");void b.offsetWidth;b.classList.add("bump");var r=b.getBoundingClientRect();burst(r.left+r.width/2,r.bottom+10)}
// vindo da landing: #davi abre o produto, ?kit=1 monta a colecao
if(find(location.hash.slice(1)))setTimeout(function(){openProd(location.hash.slice(1))},500);
if(/kit=1/.test(location.search))setTimeout(function(){$("kit").click()},700);
// entrada suave dos cards
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.15});
document.querySelectorAll(".card,.perk").forEach(function(c,i){c.style.transitionDelay=i%5*.08+"s";c.classList.add("rv2");io.observe(c)});
