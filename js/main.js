// Edit services here; add real project titles, clients and images in makeProjects.
const S=[["Brand Identity","Logos, visual systems and brand applications."],["Campaign & Promotional Design","Flyers, promotional materials and campaign visuals."],["Entertainment & Key Art","Movie posters, key art and entertainment graphics."],["Publication Design","Book covers and editorial layouts."],["Digital & Social Media Design","Social graphics and digital campaign assets."],["Creative Direction & Visual Concepts","Concept-led work and creative explorations."],["Real Estate & Interior Design","Marketing visuals for property and interior brands."]];
const $=s=>document.querySelector(s),hd=$("header"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;

const IMG=["assets/images/brand-identity.webp","assets/images/campaign-design.webp","assets/images/key-art.webp","assets/images/publication-design.webp","assets/images/digital-social.webp","assets/images/creative-direction.webp","assets/images/real-estate-interiors.webp"],ALT=["stationery set", "three framed posters", "figure before a glowing doorway", "open book and hardcover", "phone with social tiles", "drapery, stone and mirror", "warm living room"];
(function makeProjects(){S.forEach((s,i)=>{const b=document.createElement("button");b.className="pj";b.innerHTML=`<div class="wrap"><div class="ph"><img src="${IMG[i]}" alt="Sample image: ${ALT[i]}" loading="lazy"></div></div><h3>Project title</h3><p>${s[0]} · Client / brand</p>`;
b.onclick=()=>location.hash="project-"+(i+1);$("#pj").append(b)})})();
const V=document.createElement("div");$("main").after(V);
$("#sv").innerHTML=S.map((s,i)=>`<a class="row sv" href="#service-${i+1}"><span class="num">0${i+1}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div><img src="${IMG[i]}" alt=""><span class="btn">View service →</span></a>`).join("");
// Add more image links to any list to grow that service’s gallery
const W=IMG.map(x=>[x]);
const D=["Logo design|Colour and type system|Brand guidelines|Stationery","Flyers|Posters|Banners|Campaign visuals","Movie posters|Key art|Title treatments|Promotional graphics","Book covers|Editorial layouts|Magazines|Brochures","Social posts|Carousels|Digital ads|Profile banners","Concept development|Mood boards|Art direction|Visual explorations","Property flyers|Listing graphics|Interior brand visuals|Brochures"];
const Z=document.createElement("dialog");Z.className="zoom";document.body.append(Z);Z.onclick=()=>Z.close();
const IC={"Email":"fa-solid fa-envelope","Phone / WhatsApp":"fa-brands fa-whatsapp","Instagram":"fa-brands fa-instagram","Pinterest":"fa-brands fa-pinterest-p","X":"fa-brands fa-x-twitter","LinkedIn":"fa-brands fa-linkedin-in","Facebook":"fa-brands fa-facebook-f"};
document.querySelectorAll(".soc").forEach(e=>e.innerHTML=Object.entries(IC).map(([n,c])=>`<span class="ic" role="img" aria-label="${n}" title="${n} (link to be added)"><i class="${c}"></i></span>`).join(""));
const card=i=>`<a class="pj" href="#project-${i+1}"><div class="wrap"><div class="ph"><img src="${IMG[i]}" alt="Sample image: ${ALT[i]}"></div></div><h3>Project title</h3><p>${S[i][0]} · Client / brand</p></a>`;
const page=(h,body)=>`<section class="view"><h2>${h}</h2>${body}</section>`;
function route(){
const h=location.hash.slice(1),m=h.match(/^project-([1-7])$/);let o="";
if(h==="about-me")o=page("The designer behind <em>the visuals.</em>",`<div class="two"><div class="ph ab"><img src="${$("#about img").src}" alt="Sample image: designer’s desk"></div><div><p class="lede">I’m Adegboyega Ridwan, a graphic designer and creative professional.</p><p>Through Illustrasuite, I create visual identities, promotional design, entertainment graphics, publications and campaigns. I aim for visuals that are polished, communicate ideas and tell stories.</p><p style="margin-top:24px"><a class="btn f" href="#portfolio">View my work</a> <a class="btn" href="#contact-us">Start a project</a></p></div></div>
<div class="stats"><div><b>6+</b>Years of experience</div><div><b>4</b>Countries worked with</div><div><b>7</b>Design services</div></div>
<h3 class="sub">How I work</h3><div class="cards"><div><h3>Precision</h3><p>Careful alignment, spacing and detail in every file.</p></div><div><h3>Structure</h3><p>Clear layouts and systems that stay consistent.</p></div><div><h3>Problem-solving</h3><p>Design choices that answer the brief.</p></div></div>
<h3 class="sub">Experience</h3><p>Brands and teams across Nigeria, Ghana, the United States and France, including AfroAnimation, Cani Studio, Negos HUB Academy, Premium Designs and Spaces, and Aberdeen Commercial Ltd.</p>
<h3 class="sub">Education</h3><p>B.Tech in Surveying and Geoinformatics, Federal University of Technology, Minna.</p>
<div class="cta"><h3>Have an idea in mind?</h3><a class="btn f" href="#contact-us">Let’s talk</a> <a class="btn" href="#services">Explore services</a></div>`);
if(h==="portfolio")o=page("All <em>work.</em>",`<p style="margin-bottom:20px">Sample images for testing, not client work.</p><div style="margin-bottom:32px">${["All",...S.map(s=>s[0])].map((n,i)=>`<button class="btn" data-f="${i-1}" aria-pressed="${!i}">${n}</button>`).join("")}</div><div class="gal" id="all">${S.map((s,i)=>card(i)).join("")}</div>`);
if(h==="contact-us")o=page("Let’s <em>talk.</em>",`<p>Have a project, campaign or idea? Reach me for design work and creative collaborations.</p>${["Email","Phone / WhatsApp","Instagram","Pinterest","X","LinkedIn","Facebook"].map(n=>`<div class="row"><span class="ic"><i class="${IC[n]}"></i></span><div><h3>${n}</h3><p>To be added</p></div></div>`).join("")}<p style="margin-top:20px">Location: Nigeria</p>`);
if(m){const i=m[1]-1;o=page("Project <em>title.</em>",`<p>${S[i][0]} · Client / brand · Sample image</p><img src="${IMG[i]}" alt="Sample image: ${ALT[i]}" style="display:block;max-width:100%;max-height:80vh;margin:28px 0">${["Overview","Creative brief","My role","Concept development","Design execution","Selected visuals","Final deliverables","Outcome"].map(t=>`<div class="row"><span></span><div><h3>${t}</h3><p>To be added</p></div></div>`).join("")}<p style="margin:28px 0 60px"><a class="btn" href="#project-${(i+6)%7+1}">← Previous</a> <a class="btn" href="#project-${(i+1)%7+1}">Next →</a></p><h3 style="margin-bottom:24px">Related projects</h3><div class="gal">${card((i+1)%7)}${card((i+2)%7)}</div>`)}
const q=h.match(/^service-([1-7])$/);
if(q){const i=q[1]-1,n=Math.max(6,W[i].length);o=page(S[i][0],`<p class="lede">${S[i][1]}</p><div class="chip">${D[i].split("|").map(t=>`<span>${t}</span>`).join("")}</div><h3 style="margin:48px 0 8px">Gallery</h3><p class="mute" style="margin-bottom:20px">Sample image and empty spaces for testing. Tap an image to enlarge.</p><div class="gl">${Array.from({length:n},(_,k)=>W[i][k]?`<button><img src="${W[i][k]}" alt="Sample work: ${S[i][0]}"></button>`:`<div>Work image ${k+1}</div>`).join("")}</div><p style="margin:48px 0 20px"><a class="btn f" href="#contact-us">Start a project</a> <a class="btn" href="#about-me">About the designer</a></p><p><a class="btn" href="#service-${(i+6)%7+1}">← Previous service</a> <a class="btn" href="#service-${(i+1)%7+1}">Next service →</a></p>`)}
$("main").hidden=!!o;V.innerHTML=o;
if(o)scrollTo(0,0);else if(h)document.getElementById(h)?.scrollIntoView();
setTimeout(()=>window.ScrollTrigger&&ScrollTrigger.refresh(),50)}
V.onclick=e=>{const f=e.target.dataset.f;if(f===undefined)return;V.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b===e.target));[...$("#all").children].forEach((c,i)=>c.hidden=f>=0&&i!=f)};
V.addEventListener("click",e=>{const m=e.target.closest(".gl button");if(m){Z.innerHTML=m.innerHTML;Z.showModal()}});
addEventListener("hashchange",route);route();
function menu(o){hd.classList.toggle("open",o);$("#menu").setAttribute("aria-expanded",o)}
$("#menu").onclick=()=>menu(!hd.classList.contains("open"));
$("nav").onclick=e=>{if(e.target.tagName==="A")menu(false)};
addEventListener("scroll",()=>hd.classList.toggle("on",scrollY>30),{passive:true});
(function hero(){const H=$("#hero"),L=H.querySelectorAll(".hs"),B=H.querySelectorAll("#hbar button");let n=0,x=0,stop=calm;
H.querySelectorAll("img[data-i]").forEach(m=>m.src=IMG[m.dataset.i]);
function go(k){n=(k+L.length)%L.length;L.forEach((e,i)=>e.classList.toggle("on",i===n));B.forEach((e,i)=>{e.classList.remove("on");void e.offsetWidth;e.classList.toggle("on",i===n)})}
function pause(v){stop=v;H.classList.toggle("stop",v);if(!v)go(n)}
B.forEach((b,i)=>b.onclick=()=>go(i));$("#hprev").onclick=()=>go(n-1);$("#hnext").onclick=()=>go(n+1);
H.addEventListener("animationend",e=>{if(e.animationName==="fill"&&!stop)go(n+1)});
H.addEventListener("touchstart",e=>x=e.touches[0].clientX,{passive:true});
H.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(n+(d<0?1:-1))});
pause(stop);if(stop)go(0)})();
let seen;try{seen=localStorage.getItem("seen");localStorage.setItem("seen",1)}catch(e){}
if(seen)$("#load").remove();else setTimeout(()=>$("#load").classList.add("x"),1100);
if(window.Swiper)new Swiper(".swiper",{pagination:{el:".pg",clickable:true}});
if(window.gsap&&!calm){
gsap.registerPlugin(ScrollTrigger);
if(window.Lenis){const l=new Lenis({anchors:{offset:-70}});l.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const d=seen?0:1.1;
gsap.utils.toArray("h2:not(dialog h2),.row,.pj,footer.rv").forEach(e=>gsap.from(e,{y:30,opacity:0,duration:.7,scrollTrigger:{trigger:e,start:"top 95%"}}));
gsap.from("#about .ph",{clipPath:"inset(100% 0 0 0)",duration:1,scrollTrigger:{trigger:"#about",start:"top 75%"}});
}
