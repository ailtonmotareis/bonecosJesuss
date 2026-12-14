var $=function(s){return document.querySelector(s)},H=[
{id:"davi",n:"Davi",v:"A coragem do menor",t:"Um jovem pastor enfrentou o gigante Golias com uma funda e uma pedra. Davi lembra que coragem não depende de tamanho.",c:"#dfe8cc"},
{id:"jesus",n:"Jesus",v:"O amor ao próximo",t:"Ensinou a amar, perdoar e cuidar de quem precisa. Uma peça serena, que combina com qualquer cantinho da casa.",c:"#e3e9f2"},
{id:"jose",n:"José",v:"Do manto colorido ao perdão",t:"Vendido pelos irmãos, chegou ao Egito e depois os perdoou. Uma história sobre recomeçar e não guardar mágoa.",c:"#d9e1f6"},
{id:"moises",n:"Moisés",v:"Os Dez Mandamentos",t:"Guiou um povo pelo deserto e recebeu as tábuas da lei. O boneco traz os mandamentos escritos em hebraico.",c:"#ead9c8"},
{id:"noe",n:"Noé",v:"Esperança depois da tempestade",t:"Construiu a arca e confiou. Um presente querido para as crianças, com a arca nos braços.",c:"#dde6d9"}],cur=0,hv=$("#hv");
$("#tabs").innerHTML=H.map(function(h,i){return '<button data-i="'+i+'"><img src="images/'+h.id+'.webp" alt=""><span>'+h.n+'</span></button>'}).join("");
$("#mini").innerHTML=H.map(function(h){return '<img src="images/'+h.id+'.webp" alt="">'}).join("");
function go(i,user){cur=i;var h=H[i];hv.src="videos/"+h.id+".mp4";hv.poster="videos/"+h.id+"_poster.jpg";hv.play().catch(function(){});
 document.querySelectorAll("#tabs button").forEach(function(b,k){b.classList.toggle("on",k==i)});
 $("#pick").style.setProperty("--t",h.c);
 $("#info").innerHTML='<h3>'+h.n+'</h3><p class="v">'+h.v+'</p><p>'+h.t+'</p><span class="chip">10 cm · R$ 12,00</span><a class="btn" href="loja.html#'+h.id+'">Quero o '+h.n+'</a>';
 $("#info").classList.remove("pop");void $("#info").offsetWidth;$("#info").classList.add("pop")}
$("#tabs").onclick=function(e){var b=e.target.closest("button");if(b)go(+b.dataset.i)};
hv.onended=function(){go((cur+1)%5)};
hv.ontimeupdate=function(){$("#prog").style.width=(hv.currentTime/hv.duration*100||0)+"%"};
go(0);
// som e tela cheia do video principal
var mv=$("#main");
$("#snd").onclick=function(e){e.stopPropagation();mv.muted=!mv.muted;this.textContent=mv.muted?"🔇":"🔊"};
$("#play").onclick=function(){mv.pause();$("#modal").classList.add("on");$("#mv").currentTime=0;$("#mv").play().catch(function(){})};
function shut(){$("#modal").classList.remove("on");$("#mv").pause();mv.play().catch(function(){})}
$("#xx").onclick=shut;document.addEventListener("keydown",function(e){if(e.key==="Escape")shut()});
// aparecer ao rolar + contadores
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;t.classList.add("in");io.unobserve(t);
 var b=t.querySelector("[data-n]");if(b){var n=+b.dataset.n,k=0,iv=setInterval(function(){b.textContent=++k;if(k>=n)clearInterval(iv)},90)}})},{threshold:.3});
document.querySelectorAll(".rv").forEach(function(s){io.observe(s)});
// barra fixa de compra
addEventListener("scroll",function(){$("#sticky").classList.toggle("on",scrollY>innerHeight*.9&&scrollY<document.body.scrollHeight-innerHeight*1.6)},{passive:true});
// inclinação 3D do celular e parallax
var ph=$("#phone");addEventListener("pointermove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;ph.style.transform="perspective(900px) rotateY("+x*10+"deg) rotateX("+-y*8+"deg)"});
// carrinho
try{var c=JSON.parse(localStorage.getItem("ph-cart")||"{}"),q=0;for(var k in c)q+=c[k];if(q)$("#cc").textContent="("+q+")"}catch(e){}
// brilhos e confete
var cv=$("#fx"),g=cv.getContext("2d"),P=[],mot=!matchMedia("(prefers-reduced-motion:reduce)").matches;
function fit(){cv.width=innerWidth;cv.height=innerHeight}fit();addEventListener("resize",fit);
function burst(x,y){for(var i=0;i<46;i++)P.push({x:x,y:y,vx:(Math.random()-.5)*10,vy:Math.random()*-10-2,r:Math.random()*5+3,h:[45,150,200,20,330][i%5],l:90})}
document.addEventListener("click",function(e){if(mot&&e.target.closest(".btn,.tabs button"))burst(e.clientX,e.clientY)});
for(var i=0;i<26;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:0,vy:-.2-Math.random()*.3,r:Math.random()*2.2+.8,h:45,l:1e9,s:1});
(function loop(){g.clearRect(0,0,cv.width,cv.height);P=P.filter(function(p){p.x+=p.vx;p.y+=p.vy;if(!p.s){p.vy+=.35;p.l--}else if(p.y<-5)p.y=cv.height+5;g.fillStyle="hsla("+p.h+",90%,"+(p.s?75:60)+"%,"+(p.s?.55:Math.min(1,p.l/40))+")";g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();return p.l>0});mot&&requestAnimationFrame(loop)})();
