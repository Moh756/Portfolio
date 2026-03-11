// ---- CURSOR ----
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursor.style.left=(mx-5)+'px';cursor.style.top=(my-5)+'px'});
function animRing(){rx+=(mx-rx-18)*0.12;ry+=(my-ry-18)*0.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(animRing)}animRing();
document.querySelectorAll('a,button,.skill-card,.project-card,.cert-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cursor.style.transform='scale(2)';ring.style.transform='scale(1.5)';ring.style.opacity='0.3'});
  el.addEventListener('mouseleave',()=>{cursor.style.transform='scale(1)';ring.style.transform='scale(1)';ring.style.opacity='0.6'});
});

// ---- NAVBAR ----
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').classList.toggle('scrolled',window.scrollY>50);
  const sections=document.querySelectorAll('section[id]');
  let cur='';
  sections.forEach(s=>{if(window.scrollY>=s.offsetTop-100)cur=s.id});
  document.querySelectorAll('.nav-link-custom').forEach(l=>{
    l.classList.toggle('active',l.getAttribute('href')==='#'+cur);
  });
});

// ---- THEME ----
function toggleTheme(){
  const h=document.documentElement;
  const dark=h.getAttribute('data-theme')==='dark';
  h.setAttribute('data-theme',dark?'light':'dark');
  document.getElementById('themeIcon').className=dark?'fas fa-sun':'fas fa-moon';
}

// ---- TYPING ----
const roles=['Network Security Engineer','Fortinet Specialist','CCNA Engineer','IT Infrastructure Pro','NSE4 Certified'];
let ri=0,ci=0,del=false;
const el=document.getElementById('typeText');
function type(){
  const r=roles[ri];
  if(!del){el.textContent=r.slice(0,++ci);if(ci===r.length){del=true;setTimeout(type,2000);return}}
  else{el.textContent=r.slice(0,--ci);if(ci===0){del=false;ri=(ri+1)%roles.length}}
  setTimeout(type,del?60:100);
}
setTimeout(type,1000);

// ---- PARTICLES ----
const pc=document.getElementById('particles');
for(let i=0;i<40;i++){
  const p=document.createElement('div');p.className='particle';
  p.style.cssText=`left:${Math.random()*100}%;animation-duration:${6+Math.random()*12}s;animation-delay:${Math.random()*10}s;width:${1+Math.random()*2}px;height:${1+Math.random()*2}px;opacity:${0.2+Math.random()*0.4}`;
  pc.appendChild(p);
}

// ---- SCROLL REVEAL ----
const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible')}});
},{threshold:0.1});
document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.tl-item').forEach(el=>obs.observe(el));

// ---- COUNTERS ----
const cobs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting&&!e.target.dataset.done){
      e.target.dataset.done=1;
      const target=+e.target.dataset.target;
      let n=0;
      const step=()=>{n=Math.min(n+1,target);e.target.textContent=n+(n===target?'+':'');if(n<target)setTimeout(step,80)};
      step();
    }
  });
},{threshold:0.5});
document.querySelectorAll('.counter').forEach(el=>cobs.observe(el));

// ---- SKILL BARS ----
const sobs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.skill-bar').forEach(b=>{b.style.width=b.dataset.level+'%'});
    }
  });
},{threshold:0.2});
document.querySelectorAll('#skillsGrid').forEach(el=>sobs.observe(el));

// ---- SKILLS FILTER ----
document.querySelectorAll('.filter-btn').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
    const f=this.dataset.filter;
    document.querySelectorAll('.skill-item').forEach(item=>{
      const show=f==='all'||item.dataset.cat===f;
      item.style.display=show?'':'none';
      if(show)setTimeout(()=>item.querySelectorAll('.skill-bar').forEach(b=>b.style.width=b.dataset.level+'%'),50);
    });
  });
});

// ---- PROJECTS FILTER ----
document.querySelectorAll('[data-pfilter]').forEach(btn=>{
  btn.addEventListener('click',function(){
    document.querySelectorAll('[data-pfilter]').forEach(b=>b.classList.remove('active'));
    this.classList.add('active');
    const f=this.dataset.pfilter;
    document.querySelectorAll('.proj-item').forEach(item=>{
      item.style.display=(f==='all'||item.dataset.ptag.includes(f))?'':'none';
    });
  });
});

// ---- PROJECT MODALS ----
const modals=[
  {title:'Enterprise Firewall Deployment',body:'<p>Full deployment of Fortinet FortiGate firewall across multi-site enterprise environments. Configured security policies, VLAN segmentation, IPSec VPN tunnels, and UTM profiles.</p><p><strong>Technologies:</strong> Fortinet FortiGate, VLAN, IPSec, UTM, SD-WAN</p><p><strong>Outcome:</strong> Improved security posture and reduced attack surface across all sites.</p>'},
  {title:'Campus Network Fabric',body:'<p>Designed and deployed Extreme Networks Fabric Connect for a large campus environment. Implemented zero-touch provisioning and automated network segmentation.</p><p><strong>Technologies:</strong> Extreme Networks, Fabric Connect, VLAN, Campus Fabric</p><p><strong>Outcome:</strong> 40% reduction in configuration time and improved network resilience.</p>'},
  {title:'Network Security Hardening',body:'<p>Comprehensive security assessment and hardening of enterprise infrastructure using Fortinet UTM, IPS, web filtering, and threat intelligence integrations.</p><p><strong>Technologies:</strong> Fortinet NSE4, UTM, IPS, SSL Inspection, Threat Feeds</p><p><strong>Outcome:</strong> Achieved NSE4-level security compliance across infrastructure.</p>'},
  {title:'IT Management Web App',body:'<p>Developed a full-stack IT asset tracking and help desk application using ASP.NET Core MVC with Microsoft SQL Server backend and a clean HTML/CSS/JS frontend.</p><p><strong>Technologies:</strong> ASP.NET Core MVC, C#, Microsoft SQL Server, HTML/CSS/JS</p><p><strong>Outcome:</strong> Streamlined IT ticketing workflow and asset tracking processes.</p>'},
  {title:'Huawei DataCom Infrastructure',body:'<p>Deployed Huawei enterprise networking equipment using HCIA-Datacom knowledge. Configured layer 2/3 switching, redundancy protocols, and QoS policies.</p><p><strong>Technologies:</strong> Huawei HCIA-Datacom, OSPF, STP, LACP, QoS</p><p><strong>Outcome:</strong> High-availability data communication infrastructure with sub-second failover.</p>'},
  {title:'UI/UX System Dashboard',body:'<p>Designed a network operations center (NOC) dashboard in Figma, then implemented as a responsive HTML/CSS/JS interface. Features real-time status indicators and alert management.</p><p><strong>Technologies:</strong> Figma, HTML5, CSS3, JavaScript, Bootstrap</p><p><strong>Outcome:</strong> Improved NOC operator productivity with clear visual hierarchy and actionable data.</p>'}
];
function openModal(i){
  document.getElementById('modalTitle').textContent=modals[i].title;
  document.getElementById('modalBody').innerHTML=modals[i].body;
  new bootstrap.Modal(document.getElementById('projModal')).show();
}

// ---- FORM VALIDATION ----
function submitForm(){
  let ok=true;
  const fields=[['cName','cNameErr'],['cEmail','cEmailErr'],['cSubject','cSubjectErr'],['cMessage','cMessageErr']];
  fields.forEach(([id,err])=>{
    const val=document.getElementById(id).value.trim();
    const e=document.getElementById(err);
    let invalid=!val;
    if(id==='cEmail'&&val&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val))invalid=true;
    e.classList.toggle('show',invalid);
    if(invalid)ok=false;
  });
  if(ok){
    fields.forEach(([id])=>document.getElementById(id).value='');
    const msg=document.getElementById('successMsg');
    msg.classList.add('show');
    setTimeout(()=>msg.classList.remove('show'),4000);
  }
}

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t=document.querySelector(a.getAttribute('href'));
    if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}
  });
});