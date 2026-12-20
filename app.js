'use strict';
const videos = [
  {
    "key": "milano",
    "cat": "Evento",
    "title": "È il momento, Forbes Italia.",
    "text": "Otto secondi dal Duomo Space di Milano per annunciare l’inizio della serata con Forbes Italia.",
    "length": "0:08",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7534294360994107393",
    "poster": "post2.jpg",
    "id": "7534294323798945793",
    "portrait": true
  },
  {
    "key": "teaser",
    "cat": "Teaser",
    "title": "L’1% dell’1%",
    "text": "Il video d’invito all’incontro del 3 dicembre sul credito al consumo, organizzato da ONE Tech in media partnership con Forbes Italia.",
    "length": "0:35",
    "url": "https://lnkd.in/p/eQjecxeU",
    "poster": "post0.jpg",
    "id": "7531741752416989188",
    "portrait": true
  },
  {
    "key": "diretta",
    "cat": "Diretta integrale",
    "title": "L’AI applicata al credito al consumo",
    "text": "La registrazione integrale dell’incontro del 3 dicembre 2026 al Duomo Space di Milano, con ONE Tech e Forbes Italia.",
    "length": "1:07:37",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7534207844573851651",
    "poster": "post3.jpg",
    "id": "7534197142349975552",
    "live": true
  },
  {
    "key": "lavoro",
    "cat": "Lancio",
    "title": "L’AI ci ruberà il lavoro?",
    "text": "Quanto tempo perdiamo a ricopiare dati o a rincorrere un documento? ONE Tech racconta da dove nasce KORE, partendo da una richiesta di prestito.",
    "length": "1:24",
    "url": "https://www.linkedin.com/feed/update/urn:li:activity:7537170506450391041",
    "poster": "post1.jpg",
    "id": "7537170322090029058"
  },
  {
    "key": "backstage",
    "cat": "Vlog",
    "title": "Dietro le quinte del lancio di KORE",
    "text": "Il primo vlog di ONE Tech segue il team durante i preparativi e la serata del lancio a Milano.",
    "length": "10:01",
    "url": "https://youtu.be/CtIb4Sar314?si=strO3mT77mfkDPBb",
    "poster": "vlog.jpg",
    "id": "CtIb4Sar314",
    "yt": true
  }
];

function source(v){
  if(v.yt)return 'https://www.youtube-nocookie.com/embed/'+v.id+'?rel=0&playsinline=1&autoplay=1'
  if(v.live)return 'https://www.linkedin.com/video/embed/live/urn:li:ugcPost:'+v.id
  return 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:'+v.id+'?compact=1'
}

const viewer = document.getElementById('viewer');
const screenBox = document.getElementById('screen');
const platform = document.getElementById('platform');
const original = document.getElementById('original');
let opener = null;

function show(v) {
  const name = v.yt ? 'YouTube' : 'LinkedIn';
  const network = name.toLowerCase();
  viewer.classList.toggle('portrait', !!v.portrait);
  platform.innerHTML = '<svg aria-hidden="true" class="'+network+'"><use href="#'+network+'"/></svg>'+name;
  platform.href = original.href = v.url;
  platform.setAttribute('aria-label', 'Apri '+v.title+' su '+name);
  original.textContent = 'Apri su '+name;
  document.getElementById('category').textContent = v.cat;
  document.getElementById('videoTitle').textContent = v.title;
  document.getElementById('description').textContent = v.text;
  const frame = document.createElement('iframe');
  frame.title = v.title+' · '+name;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; web-share';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.src = source(v);
  screenBox.replaceChildren(frame);
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop = 0;
}

function hide() {
  screenBox.replaceChildren();
  if (viewer.open) viewer.close();
  opener?.focus({preventScroll:true});
  opener = null;
}

function closeViewer() {
  hide();
  if (history.state?.watch) history.back();
  else if (location.hash) history.replaceState(null, '', location.pathname+location.search);
}

function showLocation() {
  const v = videos.find(v=>'#'+v.key===location.hash);
  if (v && typeof viewer.showModal === 'function') show(v);
  else if (viewer.open) hide();
}

for (const button of document.querySelectorAll('[data-video]')) {
  button.addEventListener('click', () => {
    const v = videos.find(x=>x.key===button.dataset.video);
    if (!v) return;
    if (typeof viewer.showModal !== 'function') {
      location.assign(v.url);
      return;
    }
    opener = button;
    history.pushState({watch:v.key}, '', '#'+v.key);
    show(v);
  });
}

viewer.querySelector('.close').addEventListener('click',closeViewer);
viewer.addEventListener('cancel',e=>{ e.preventDefault(); closeViewer(); });
viewer.addEventListener('click',e=>{
  if (e.target !== viewer) return;
  const r = viewer.getBoundingClientRect();
  if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) closeViewer();
});
window.addEventListener('popstate',showLocation);

showLocation();
