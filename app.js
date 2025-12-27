
const startBtn = document.getElementById('startBtn');
const startScreen = document.getElementById('startScreen');
const gameEl = document.getElementById('game');
const deckEl = document.getElementById('deck');
const doneCountEl = document.getElementById('doneCount');
const shotsCountEl = document.getElementById('shotsCount');
const btnSkip = document.getElementById('btnSkip');

let doneCount = 0, shotsCount = 0;

const tasks = [
  {text:'Dej pusu hráči po tvé levici', shots:1},
  {text:'Polib někoho na tvář', shots:2},
  {text:'Udělej 5 kliků', shots:0},
  {text:'Zazpívej refrén písničky', shots:0},
  {text:'Napiš vtip do chatu', shots:0},
  {text:'Odpověz na 3 rychlé otázky', shots:0},
  {text:'Vypij půl panáka', shots:1},
  {text:'Předveď taneční pohyb 10 s', shots:0},
  {text:'Dej high-five všem na místě', shots:0},
  {text:'Napodobí celebritu 15 s', shots:0},
  {text:'Zatancuj jako robot 10 s', shots:0},
  {text:'Řekni tajemství ze školy', shots:0},
  {text:'Udělej 10 dřepů', shots:0},
  {text:'Zavolej někomu a řekni "Mám tě rád"', shots:2},
  {text:'Vypij 1 panáka', shots:1},
  {text:'Kdo prohraje, vypije 2 panáky', shots:2},
  {text:'Vypij 2 panáky', shots:2},
  {text:'Výzva: udělej 20 kliků do dvou osob', shots:3},
  {text:'Dej pusu kamarádovi na líc', shots:1},
  {text:'Polib ruku někomu naproti', shots:1},
  {text:'Vypij extra panáka na ex', shots:2},
  {text:'Udělej 5 kliků jednou rukou', shots:0},
  {text:'Obejmi hráče naproti 5 s', shots:0},
  {text:'Udělej 10 dřepů na jedné noze', shots:0},
  {text:'Řekni největší trapas', shots:0},
  {text:'Zatanči s očima zavřenýma', shots:0},
  {text:'Předveď improvizovaný standup 30 s', shots:0},
  {text:'Zpívej 20 s bez dechu', shots:0},
  {text:'Udělej 3 kotrmelce', shots:0},
  {text:'Vymysli 3 pravdy o sobě', shots:0},
  {text:'Vyfoť se a pošli do skupiny', shots:0},
  {text:'Řekni svoje tajné přezdívky', shots:0},
  {text:'Předveď zvíře podle hlasu', shots:0},
  {text:'Napiš vzkaz na papír a přečti', shots:0},
  {text:'Ukaž taneční krok 15 s', shots:0},
  {text:'Zazpívej náhodné slovo do melodie', shots:0},
  {text:'Udělej 20 sekund plank', shots:0},
  {text:'Řekni oblíbenou historku z dětství', shots:0},
  {text:'Předveď trik s rukama 10 s', shots:0},
  {text:'Dej 3 komplimenty lidem kolem', shots:0},
  {text:'Řekni první slovo z poslední písně', shots:0},
  {text:'Udělej 8 kliků v tempu', shots:0},
  {text:'Udělej 5 dřepů s výskokem', shots:0},
  {text:'Přines něco modrého z místnosti', shots:0},
  {text:'Zavolej rodičům a pozdrav', shots:0},
  {text:'Zahraj scénku 30 s', shots:0},
  {text:'Udělej 10 dřepů rychle', shots:0},
  {text:'Vypij shot vybraný hráčem', shots:2},
  {text:'Vypij 3 panáky, pokud zvolíš', shots:3},
  {text:'Předveď falešný hlas 20 s', shots:0},
  {text:'Zpívej nápojový toast', shots:0},
  {text:'Udělej 10 kliků se změnou rukou', shots:0},
  {text:'Pošli vzkaz na skupinu', shots:0},
  {text:'Skoč na jedné noze 10×', shots:0},
  {text:'Dej pusu na čelo někomu', shots:1},
  {text:'Ukaž, jak vypadá hvězda', shots:0},
  {text:'Řekni 3 věci, které máš rád', shots:0},
  {text:'Udělej 15 sedů-lehů', shots:0},
  {text:'Dej 5 objímání během minuty', shots:0},
  {text:'Vypij na ex vybraný nápoj', shots:2},
  {text:'Vyzvi někoho na tanec 30 s', shots:0},
  {text:'Udělej 10 dřepů s nataženýma rukama', shots:0},
  {text:'Dej kompliment neznámému', shots:0},
  {text:'Vypij 4 panáky', shots:4},
  {text:'Zazpívej refrén vtipně', shots:0},
  {text:'Předveď pantomimu 30 s', shots:0},
  {text:'Udělej 5 kliků na kolenou', shots:0},
  {text:'Vypij 1 panáka a udělej něco směšného', shots:1},
  {text:'Přines dezert pro někoho', shots:0},
  {text:'Řekni něco hezkého o sobě', shots:0},
  {text:'Vypij panáka za každého hráče', shots:1}
];

// shuffle and deck management
let deck = [];
function shuffle(a){
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
}
function refillDeck(){
  deck = tasks.slice();
  shuffle(deck);
}

// create card element
function createCard(item){
  const el = document.createElement('div');
  el.className = 'card';
  // hide shots badge when zero to avoid showing 0x everywhere
  el.innerHTML = `
    <div class="task">${item.text}</div>
    <div class="meta">
      ${item.shots>0? `<div class="shot"><div class="shots-ico">🥃</div>${item.shots}x</div>` : ''}
    </div>
    <div class="overlay" aria-hidden></div>
  `;
  el.item = item;
  addPointerHandlers(el);
  return el;
}

function nextCard(){
  if(deck.length===0) refillDeck();
  const item = deck.pop();
  const card = createCard(item);
  deckEl.prepend(card);
}

// pointer swipe handling
function addPointerHandlers(card){
  let startX=0,startY=0,dx=0,dy=0,pressed=false;
  const overlay = card.querySelector('.overlay');
  function updateOverlay(){
    const t = Math.min(1, Math.abs(dx)/120);
    if(dx>0){overlay.className='overlay show right';overlay.textContent='Splněno'}
    else if(dx<0){overlay.className='overlay show left';overlay.textContent='Odmítnuto'}
    else overlay.className='overlay';
    overlay.style.opacity = t;
    // apply tint to card for clearer feedback while dragging
    if(dx>8) { card.classList.add('right-tint'); card.classList.remove('left-tint'); }
    else if(dx<-8) { card.classList.add('left-tint'); card.classList.remove('right-tint'); }
    else { card.classList.remove('left-tint'); card.classList.remove('right-tint'); }
  }

  card.addEventListener('pointerdown',e=>{
    card.setPointerCapture(e.pointerId);
    pressed=true;startX=e.clientX;startY=e.clientY;card.style.transition='none';
  });
  card.addEventListener('pointermove',e=>{
    if(!pressed) return;dx=e.clientX-startX;dy=e.clientY-startY;
    card.style.transform = `translate(${dx}px, ${dy}px) rotate(${dx/12}deg)`;
    updateOverlay();
  });
  card.addEventListener('pointerup',e=>{
    pressed=false;card.releasePointerCapture(e.pointerId);card.style.transition='transform 300ms cubic-bezier(.2,.9,.3,1)';
    const thr = 120; // px
    if(dx>thr){acceptCard(card)}
    else if(dx<-thr){rejectCard(card)}
    else if(dy<-thr){skipCard(card)}
    else{card.style.transform='translate(0,0) rotate(0)'; overlay.className='overlay';}
  });
}

function acceptCard(card){
  card.classList.add('throw-right');
  spawnConfetti(card, 'green', {count:80,spread:140});
  doneCount++;
  updateCounts();
  setTimeout(()=>{card.remove(); nextCard();},350);
}

function rejectCard(card){
  card.classList.add('throw-left');
  spawnConfetti(card, 'red', {count:100,spread:160});
  shotsCount += (card.item.shots || 0);
  updateCounts();
  setTimeout(()=>{card.remove(); nextCard();},350);
}

function skipCard(card){
  card.classList.add('throw-up');
  setTimeout(()=>{card.remove(); nextCard();},300);
}

function updateCounts(){
  doneCountEl.textContent = doneCount;
  shotsCountEl.textContent = shotsCount;
}

// confetti simple impl
function spawnConfetti(card, color, opts={}){
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  resizeCanvas();
  const pieces = [];
  const rect = card.getBoundingClientRect();
  const count = opts.count || 60;
  const spread = opts.spread || 120;
  for(let i=0;i<count;i++){
    const angle = (Math.random()-0.5)*spread*(Math.PI/180);
    const speed = 4 + Math.random()*8;
    pieces.push({
      x:rect.left + rect.width/2 + (Math.random()-0.5)*60,
      y:rect.top + rect.height/2 + (Math.random()-0.5)*40,
      vx:Math.cos(angle)*speed + (Math.random()-0.5)*2,
      vy:Math.sin(angle)*speed - 4 + (Math.random()-0.5)*2,
      size:6+Math.random()*12,
      rot:Math.random()*360,
      velR:(Math.random()-0.5)*10,
      color:randomColor()
    });
  }
  let life=0; const maxLife = 140;
  (function frame(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(const p of pieces){
      p.vy += 0.18; p.x += p.vx; p.y += p.vy; p.vx *= 0.995; p.rot += p.velR;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot*Math.PI/180);
      ctx.fillStyle = p.color; ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.6);
      ctx.restore();
    }
    life++; if(life<maxLife) requestAnimationFrame(frame); else ctx.clearRect(0,0,canvas.width,canvas.height);
  })();
}
function resizeCanvas(){
  const c = document.getElementById('confettiCanvas'); c.width = innerWidth; c.height = innerHeight;
}
window.addEventListener('resize', resizeCanvas);

function randomColor(){
  const cols = ['#ff5252','#ffb74d','#ffd54f','#81c784','#64b5f6','#ba68c8'];
  return cols[Math.floor(Math.random()*cols.length)];
}

// start game
startBtn.addEventListener('click', ()=>{
  // remove start screen so button and hint are gone
  if(startScreen && startScreen.parentNode) startScreen.parentNode.removeChild(startScreen);
  gameEl.hidden=false; refillDeck(); for(let i=0;i<3;i++) nextCard(); resizeCanvas();
});
btnSkip.addEventListener('click', ()=>{ if(deckEl.firstChild) skipCard(deckEl.firstChild); });

// allow keyboard for testing
document.addEventListener('keydown',e=>{
  const top = deckEl.firstChild; if(!top) return;
  if(e.key==='ArrowRight') acceptCard(top);
  if(e.key==='ArrowLeft') rejectCard(top);
  if(e.key==='ArrowUp') skipCard(top);
});
