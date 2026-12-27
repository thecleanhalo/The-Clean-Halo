// ===================== THE CLEAN HALO — shared site behavior =====================

// footer year
document.querySelectorAll('[data-year]').forEach(function(el){ el.textContent = new Date().getFullYear(); });

// header shadow on scroll
var header = document.querySelector('.site-header');
if (header){
  addEventListener('scroll', function(){ header.classList.toggle('scrolled', scrollY > 12); });
}

// mobile menu
var tgl = document.getElementById('menuToggle');
var mob = document.getElementById('mobileMenu');
if (tgl && mob){
  tgl.addEventListener('click', function(){
    var open = mob.classList.toggle('open');
    tgl.setAttribute('aria-expanded', open);
  });
  mob.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){ mob.classList.remove('open'); });
  });
}

// scroll reveal
var io = new IntersectionObserver(function(entries){
  entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
}, { threshold:.12 });
document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

// service sidebar
var svcToggle = document.getElementById('svcToggle');
var svcSidebar = document.getElementById('svcSidebar');
var svcOverlay = document.getElementById('svcOverlay');
var svcClose = document.getElementById('svcClose');
function openSvc(){ svcSidebar.classList.add('open'); svcOverlay.classList.add('open'); svcToggle.setAttribute('aria-expanded','true'); }
function closeSvc(){ svcSidebar.classList.remove('open'); svcOverlay.classList.remove('open'); svcToggle.setAttribute('aria-expanded','false'); }
if (svcToggle && svcSidebar && svcOverlay && svcClose){
  svcToggle.addEventListener('click', openSvc);
  svcClose.addEventListener('click', closeSvc);
  svcOverlay.addEventListener('click', closeSvc);
  addEventListener('keydown', function(e){ if(e.key==='Escape') closeSvc(); });
}
