/* ============================================================
   for Lucks — script.js
   All content lives in the DATA block below. Edit freely.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     DATA — edit this block to personalize further
     --------------------------------------------------------- */
  const FOOD_LINES = {
    'pani puri': 'the eternal favourite.',
    'pav bhaji': 'instant good mood.',
    'chole bhature': 'a full personality shift.',
    'Maggi': 'the answer to everything, any hour.',
    'pizza': 'always yes. no debate.',
    'white sauce pasta': 'the fancy-mood order.',
    'aloo bhujia': 'technically a snack. spiritually a meal.',
    'kaju katli': 'festival mode: on.',
    'soan papdi': 'somehow never actually finished by anyone — except you.'
  };

  const LAYERS = [
    ['The Strong One', 'Acts strong even when she\u2019s quietly overwhelmed. Doesn\u2019t always show the cracks.'],
    ['The Kid', 'Gets ridiculously excited over the smallest things. Never lost that.'],
    ['The Writer', 'Keeps a diary. Writes poetry that not everyone gets to read.'],
    ['The Book Girl', 'Started sharing the books she reads — slowly. Still a big deal.'],
    ['The Foodie', 'Will pick food over almost anything. Except lauki. Never lauki.'],
    ['The Music Girl', 'Wants to learn flute, drums, guitar, harmonium. Maybe all four.'],
    ['The Animal Lover', 'Any cute animal and she\u2019s instantly, completely gone.'],
    ['The Rain Girl', 'Rain, and that smell right after it — genuinely makes her happy.'],
    ['The Mystery Girl', 'Loves a good mystery or thriller. More than a little Wednesday-coded.'],
    ['The Family Girl', 'Family matters to her more than she says out loud.'],
    ['Trusts Slowly', 'Takes her time. But once she opens up, it\u2019s the real version of her.']
  ];

  const WEATHER_LINES_DELAY = 550;

  const DIARY_PAGES = [
    { title: 'Things I Notice', locked:false, html: `<ul>
        <li>You laugh with your whole face, not just your mouth.</li>
        <li>You order too much and somehow finish all of it.</li>
        <li>You get quiet right before you get honest.</li>
        <li>You still write things down by hand, in an actual diary.</li>
      </ul>` },
    { title: 'Things That Make You You', locked:false, html: `<ul>
        <li>Strong and soft, depending on the day and who\u2019s asking.</li>
        <li>Loyal to the people you actually let in.</li>
        <li>Curious about things most people scroll past.</li>
        <li>Playful in a way that sneaks up on people.</li>
      </ul>` },
    { title: 'Things You Don\u2019t Realize Are Cute', locked:true, html: `<ul>
        <li>How personally offended you get at lauki.</li>
        <li>The face you make when you\u2019re pretending not to be excited.</li>
        <li>How seriously you take a good mystery show.</li>
        <li>The way you say "Oye, yaha!" like it\u2019s the most normal thing in the world.</li>
      </ul>` },
    { title: 'Things I Learned From You', locked:true, html: `<p>Patience that doesn\u2019t rush anyone. Listening instead of waiting to talk. Letting small gestures matter as much as big ones. None of this was automatic for me — you\u2019re part of why it isn\u2019t anymore.</p>` },
    { title: 'Things I Hope You Never Forget', locked:true, html: `<ul>
        <li>You don\u2019t have to earn rest.</li>
        <li>Slow trust isn\u2019t a flaw. It\u2019s just how you\u2019re built.</li>
        <li>Being excited over small things is not "too much."</li>
        <li>You are allowed to take up space.</li>
      </ul>` },
    { title: 'A Letter', locked:false, html: `<p>There\u2019s a longer one waiting for you a little further down. This page is just the promise that it\u2019s coming.</p>` },
    { title: 'One Last Page', locked:true, html: `<p>Some pages you only get to open once a year. This is one of them. Happy birthday, quietly, again, here.</p>` }
  ];

  const QUIZ = [
    { q:'What is Lakshita\u2019s natural fuel?', opts:['Coffee','Motivation','Food','World peace'], correct:2 },
    { q:'What is the sworn enemy?', opts:['Monday','Lauki','Homework','Everything, some days'], correct:1 },
    { q:'Ideal weather?', opts:['Scorching summer','Rain','Dust storm','45\u00b0C, apparently some people like this'], correct:1 },
    { q:'Which flowers make her happy?', opts:['Only roses','Tulips, lotuses, white roses, lilies \u2014 basically all of them','Cacti','Flowers are overrated'], correct:1 },
    { q:'What does she want to learn?', opts:['Just guitar','Flute, drums, guitar, harmonium \u2014 maybe all four','Nothing, she\u2019s good','Cooking'], correct:1 }
  ];

  const HUNDRED_THINGS = [
    'You getting excited over little things.',
    'Your diary.',
    'Your random book discussions that finally started happening.',
    'Your obsession with food.',
    'Your complete opposition to lauki.',
    'The way you get excited around animals.',
    'The fact that rain makes you happy.',
    'Your churiya.',
    'Your jhumkas.',
    'Your "I don\u2019t need anyone" energy.',
    'And then secretly needing your people anyway.',
    'How seriously you take Wednesday \u2014 the show, not the day.',
    'The way you talk about horses, especially the black ones.',
    'That you want to learn four instruments at once.',
    'Your Harry Potter opinions.',
    'How long it takes you to trust someone \u2014 and how real it is once you do.',
    'The way you dance like no one\u2019s watching, then catch someone watching.',
    'Your handwriting, in an actual diary, in 2026.',
    'The specific face you make at a pani puri stall.',
    'How you defend chole bhature like it\u2019s a personality trait.',
    'Your quiet "I\u2019m fine" that means the opposite.',
    'The way old songs get you more than new ones ever do.',
    'Your white-roses-and-lilies kind of taste.',
    'The BMW thing. We all know about the BMW thing.',
    'How a good mystery show can cancel your entire evening plan.',
    'Your eye for anything old-school and vintage.',
    'The way you get loud about small wins.',
    'How you soften around anything with fur.',
    'Your poetry, which you pretend isn\u2019t that serious.',
    'How you remember tiny details about people you care about.',
    'Your stubbornness. All of it.',
    'The way rain-smell gets an actual reaction out of you.',
    'That you\u2019d pick a lotus over almost any other flower.',
    'Your family group chat energy.',
    'How excited you get for festivals.',
    'The way you hum without noticing you\u2019re doing it.',
    'How you always finish the soan papdi even when you said you were full.',
    'Your jhumkas catching the light.',
    'How much you notice, even when you don\u2019t say anything.',
    'Your slow, careful way of opening up \u2014 and how much it means when you do.'
  ];

  const TIMELINE = [
    ['Nursery', 'First friend: Soumya.', 'Sanchi'],
    ['KG1', 'A friend whose name might have started with N \u2014 maybe Nimisha. Honestly not sure enough to say for certain.', 'Sanchi'],
    ['Around 5th', 'Priyanshi became a close friend.', 'Sanchi'],
    ['Nursery \u2013 5th', 'Growing up in Sanchi.', 'home'],
    ['Somewhere after', 'The move to Vidisha.', 'move'],
    ['6th \u2013 10th', 'Vatsalya, Vidisha.', 'school'],
    ['11th \u2013 12th', 'Different schools \u2014 Agrawal Academy comes up here too. And a name, Vatsal, from around this stretch.', 'school'],
    ['And then', 'At some point in this whole timeline \u2014 I show up. A small, late addition to a much longer story.', 'now']
  ];

  const LOVES = [
    ['\uD83C\uDF27', 'Rain', 'The smell right after it, especially.'],
    ['\uD83C\uDF38', 'Flowers', 'Tulips, lotuses, white roses, lilies \u2014 basically all of them.'],
    ['\uD83D\uDCD6', 'Books', 'The discussions are still fairly new, and very welcome.'],
    ['\uD83C\uDFB5', 'Old Music', 'Always over anything new.'],
    ['\uD83D\uDC83', 'Dancing', 'Unfiltered, when it\u2019s real.'],
    ['\uD83C\uDFB8', 'Music', 'Wants to learn flute, drums, guitar, harmonium \u2014 maybe all four.'],
    ['\uD83D\uDC0E', 'Horses', 'Especially the black ones.'],
    ['\uD83E\uDE84', 'Harry Potter', 'No explanation needed.'],
    ['\uD83D\uDDA4', 'Wednesday', 'Mystery-coded, always.'],
    ['\uD83D\uDE97', 'BMW', 'You know exactly why this is on here.'],
    ['\uD83E\uDD58', 'Food', 'Basically a whole personality.'],
    ['\uD83D\uDCD3', 'Diary', 'Handwritten, private, real.'],
    ['\uD83D\uDC3E', 'Animals', 'Cute ones. Instant, total surrender.'],
    ['\uD83E\uDEB7', 'Krishna', 'Quiet devotion, part of who you are.'],
    ['\uD83D\uDC8D', 'Accessories', 'Jhumkas, churiya \u2014 small details, always noticed.'],
    ['\uD83D\uDC57', 'Old-school Dresses', 'Vintage, always.']
  ];

  const TRACKS = [
    { title:'Ishq Vala Love', src:'' },
    { title:'Dooron Dooron', src:'' },
    { title:'(add your own)', src:'' }
  ];

  const WHYLOVE = ['pure-hearted','kind','helpful','emotionally deep','playful','calm','curious','family-oriented','loyal','thoughtful','creative','poetic','excited by small things','loves animals','slowly learning to trust','values meaningful gestures','has real ambitions','has a strong sense of self'];

  const NONEED = [
    'You don\u2019t have to be strong every day.',
    'You don\u2019t have to explain everything immediately.',
    'You don\u2019t have to trust everyone.',
    'You don\u2019t have to pretend you\u2019re okay.',
    'You don\u2019t have to become someone else to be loved.',
    'You can take your time.'
  ];

  const NIGHTSKY_LINES = [
    'a memory: the zoo.',
    'a quality: your loyalty.',
    'a dream: learning the guitar, finally.',
    'a funny moment: "Oye, yaha!"',
    'something you love: lotuses.',
    'something I learned: patience looks different on everyone.',
    'a memory: black dress, black heels, that whole evening.',
    'a quality: how slowly and honestly you trust.',
    'a dream: whatever you\u2019re writing in that diary.',
    'something you love: horses, especially the black ones.',
    'a funny moment: the zoo, again, because it deserves it.',
    'something I learned: quiet isn\u2019t the same as fine.',
    'a quality: your stubborn, total rejection of lauki.',
    'a dream: for you, this whole year, actually.'
  ];

  const LEARNED = [
    'Patience \u2014 the kind that doesn\u2019t rush someone into trusting you.',
    'That listening is different from waiting for your turn to talk.',
    'How to actually respect boundaries instead of just saying I do.',
    'That small gestures can matter more than big ones.',
    'Calm, even when it would be easier not to be.',
    'Not letting ego win an argument that doesn\u2019t need winning.',
    'Knowing you made me notice all of this about myself, too.'
  ];

  const SECRETS = [
    'Yes, I remembered you hate lauki. Multiple times, actually.',
    'This site went through more redesigns than I\u2019m willing to admit.',
    'The diary chapter used to have way too many locked pages. Fixed that.',
    'I stared at the rain animation longer than strictly necessary.',
    'The music room works even with zero songs loaded, which felt important.',
    'There was a section that got way too much. I cut it before you got here.',
    'This whole thing exists because you\u2019re worth the effort.'
  ];

  /* ---------------------------------------------------------
     RAIN CANVAS
     --------------------------------------------------------- */
  const canvas = document.getElementById('rain-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, drops = [];
  let mouseX = -1000, mouseY = -1000;

  function sizeCanvas(){
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    const count = Math.min(140, Math.floor(W / 12));
    drops = Array.from({length:count}, () => makeDrop());
  }
  function makeDrop(){
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      len: 10 + Math.random() * 18,
      speed: 4 + Math.random() * 6,
      drift: 0.6 + Math.random() * 0.6,
      opacity: 0.08 + Math.random() * 0.18
    };
  }
  function drawRain(){
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle = 'rgba(147,168,126,0.55)';
    ctx.lineWidth = 1;
    for(const d of drops){
      let dx = d.drift;
      const distX = d.x - mouseX, distY = d.y - mouseY;
      const dist = Math.sqrt(distX*distX + distY*distY);
      if(dist < 90){ dx += (distX/dist) * (1 - dist/90) * 2.2; }
      ctx.globalAlpha = d.opacity;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x + dx*1.5, d.y + d.len);
      ctx.stroke();
      d.x += dx;
      d.y += d.speed;
      if(d.y > H){ d.y = -20; d.x = Math.random() * W; }
      if(d.x > W + 20) d.x = -20;
      if(d.x < -20) d.x = W + 20;
    }
    ctx.globalAlpha = 1;
    if(!reduceMotion) requestAnimationFrame(drawRain);
  }
  sizeCanvas();
  window.addEventListener('resize', sizeCanvas);
  window.addEventListener('mousemove', e => { mouseX = e.clientX; mouseY = e.clientY; });
  if(!reduceMotion){ requestAnimationFrame(drawRain); }
  else { drawRain(); }

  /* ---------------------------------------------------------
     GATE
     --------------------------------------------------------- */
  const gate = document.getElementById('gate');
  const gateForm = document.getElementById('gate-form');
  const gateInput = document.getElementById('gate-input');
  const gateSkip = document.getElementById('gate-skip');
  const ACCEPTED = ['lucks','luck','luckyy','lucky'];

  function dismissGate(){
    gate.classList.add('dismissed');
    document.body.style.overflow = 'auto';
  }
  gateForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = gateInput.value.trim().toLowerCase();
    if(ACCEPTED.includes(val)){ dismissGate(); }
    else {
      gate.querySelector('.gate-inner').classList.add('gate-shake');
      setTimeout(()=> gate.querySelector('.gate-inner').classList.remove('gate-shake'), 400);
    }
  });
  gateSkip.addEventListener('click', dismissGate);

  /* ---------------------------------------------------------
     THREAD NAV
     --------------------------------------------------------- */
  const chapters = Array.from(document.querySelectorAll('.scene[data-chapter]'));
  const dotsList = document.getElementById('thread-dots');
  chapters.forEach(sec => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.setAttribute('aria-label', sec.dataset.label || sec.id);
    btn.addEventListener('click', () => sec.scrollIntoView({behavior:'smooth'}));
    const label = document.createElement('span');
    label.className = 'dot-label';
    label.textContent = sec.dataset.label || sec.id;
    li.appendChild(btn); li.appendChild(label);
    dotsList.appendChild(li);
  });
  const dotButtons = dotsList.querySelectorAll('button');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const idx = chapters.indexOf(entry.target);
        dotButtons.forEach(b => b.classList.remove('active'));
        if(dotButtons[idx]) dotButtons[idx].classList.add('active');
      }
    });
  }, { threshold:0.5 });
  chapters.forEach(sec => navObserver.observe(sec));

  /* ---------------------------------------------------------
     GENERIC REVEAL ON SCROLL
     --------------------------------------------------------- */
  const revealTargets = document.querySelectorAll('.chapter-title, .chapter-intro, .memory-note, .polaroid, .quality-pill, .tl-item, .learned-list li');
  revealTargets.forEach(el => el.classList.add('reveal-on-scroll'));
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold:0.15 });
  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------------------------------------------------------
     HERO
     --------------------------------------------------------- */
  const heroInner = document.getElementById('hero-inner');
  const heroReveal = document.getElementById('hero-reveal');
  document.getElementById('open-btn').addEventListener('click', () => {
    heroInner.classList.add('fading');
    setTimeout(() => heroReveal.classList.add('shown'), 350);
  });

  /* ---------------------------------------------------------
     FOOD PLATE
     --------------------------------------------------------- */
  const plateCaption = document.getElementById('plate-caption');
  document.querySelectorAll('.food-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const food = btn.dataset.food;
      if(food === 'lauki'){
        btn.classList.add('denied');
        plateCaption.textContent = 'ACCESS DENIED.';
        setTimeout(() => btn.classList.remove('denied'), 450);
      } else {
        plateCaption.textContent = FOOD_LINES[food] || 'correct choice.';
      }
    });
  });

  /* ---------------------------------------------------------
     LAYERS
     --------------------------------------------------------- */
  const layersGrid = document.getElementById('layers-grid');
  LAYERS.forEach(([title, desc]) => {
    const card = document.createElement('div');
    card.className = 'layer-card';
    card.innerHTML = `<div class="layer-card-inner">
        <div class="layer-face layer-front"><h3>${title}</h3><span>tap</span></div>
        <div class="layer-face layer-back"><p>${desc}</p></div>
      </div>`;
    card.addEventListener('click', () => card.classList.toggle('flipped'));
    layersGrid.appendChild(card);
  });

  /* ---------------------------------------------------------
     WEATHER SCENE
     --------------------------------------------------------- */
  const weatherScene = document.getElementById('weather');
  const weatherLines = weatherScene.querySelectorAll('.weather-line');
  let weatherPlayed = false;
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting && !weatherPlayed){
        weatherPlayed = true;
        weatherLines.forEach((line, i) => setTimeout(() => line.classList.add('shown'), i * WEATHER_LINES_DELAY));
      }
    });
  }, { threshold:0.4 }).observe(weatherScene);

  /* ---------------------------------------------------------
     MUSEUM ROOMS
     --------------------------------------------------------- */
  document.querySelectorAll('.room-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.room-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.room-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.querySelector(`.room-panel[data-room="${btn.dataset.room}"]`).classList.add('active');
    });
  });

  /* ---------------------------------------------------------
     EYES SCENE
     --------------------------------------------------------- */
  const eyesParticles = document.getElementById('eyes-particles');
  for(let i=0;i<40;i++){
    const dot = document.createElement('span');
    dot.className = 'eye-dot';
    dot.style.left = Math.random()*100 + '%';
    dot.style.top = Math.random()*100 + '%';
    dot.style.animationDelay = (Math.random()*3) + 's';
    eyesParticles.appendChild(dot);
  }
  const eyesTexts = document.querySelectorAll('.eyes-text');
  new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting){ eyesTexts.forEach((t,i)=> setTimeout(()=>t.classList.add('shown'), i*500)); } });
  }, { threshold:0.5 }).observe(document.getElementById('eyes'));

  /* ---------------------------------------------------------
     DIARY
     --------------------------------------------------------- */
  const diaryTabs = document.getElementById('diary-tabs');
  const pageContent = document.getElementById('page-content');
  const pageIndicator = document.getElementById('page-indicator');
  let diaryPage = 0;
  const unlocked = new Set();

  function renderDiaryTabs(){
    diaryTabs.innerHTML = '';
    DIARY_PAGES.forEach((p, i) => {
      const tab = document.createElement('button');
      tab.className = 'diary-tab' + (i===diaryPage ? ' active':'') + (p.locked && !unlocked.has(i) ? ' locked':'');
      tab.textContent = (p.locked && !unlocked.has(i)) ? '\uD83D\uDD12' : (i+1);
      tab.addEventListener('click', () => { diaryPage = i; renderDiary(); });
      diaryTabs.appendChild(tab);
    });
  }
  function renderDiary(){
    const p = DIARY_PAGES[diaryPage];
    pageIndicator.textContent = `${diaryPage+1} / ${DIARY_PAGES.length}`;
    if(p.locked && !unlocked.has(diaryPage)){
      pageContent.innerHTML = `<div class="page-locked"><p>this page is locked.</p><button id="unlock-btn">turn it anyway</button></div>`;
      document.getElementById('unlock-btn').addEventListener('click', () => { unlocked.add(diaryPage); renderDiary(); });
    } else {
      pageContent.innerHTML = `<h4>${p.title}</h4>${p.html}`;
    }
    renderDiaryTabs();
  }
  document.getElementById('page-prev').addEventListener('click', () => { diaryPage = (diaryPage - 1 + DIARY_PAGES.length) % DIARY_PAGES.length; renderDiary(); });
  document.getElementById('page-next').addEventListener('click', () => { diaryPage = (diaryPage + 1) % DIARY_PAGES.length; renderDiary(); });
  renderDiary();

  /* ---------------------------------------------------------
     STARS METAPHOR
     --------------------------------------------------------- */
  const metaphorSky = document.getElementById('metaphor-sky');
  for(let i=0;i<60;i++){
    const s = document.createElement('span');
    s.style.position='absolute';
    s.style.width='2px'; s.style.height='2px'; s.style.borderRadius='50%';
    s.style.background='#fff';
    s.style.left = Math.random()*100+'%';
    s.style.top = Math.random()*100+'%';
    s.style.opacity = 0;
    s.style.transition = `opacity 1s ease ${Math.random()*2}s`;
    metaphorSky.appendChild(s);
  }
  const metaphorTexts = document.querySelectorAll('.metaphor-text');
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        metaphorSky.querySelectorAll('span').forEach(s => s.style.opacity = 0.4 + Math.random()*0.5);
        metaphorTexts.forEach((t,i)=> setTimeout(()=>t.classList.add('shown'), i*700));
      }
    });
  }, { threshold:0.4 }).observe(document.getElementById('darkstars'));

  /* ---------------------------------------------------------
     QUIZ
     --------------------------------------------------------- */
  const quizBox = document.getElementById('quiz-box');
  let qIndex = 0, qScore = 0;
  function renderQuiz(){
    if(qIndex >= QUIZ.length){
      quizBox.innerHTML = `<div class="quiz-done"><h3>Congratulations.</h3><p>You are officially still Lakshita.</p></div>`;
      return;
    }
    const q = QUIZ[qIndex];
    quizBox.innerHTML = `<p class="quiz-progress">QUESTION ${qIndex+1} / ${QUIZ.length}</p>
      <p class="quiz-q">${q.q}</p>
      <div class="quiz-opts">${q.opts.map((o,i)=>`<button class="quiz-opt" data-i="${i}">${o}</button>`).join('')}</div>`;
    quizBox.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = parseInt(btn.dataset.i);
        quizBox.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
        if(i === q.correct){ btn.classList.add('correct'); qScore++; }
        else {
          btn.classList.add('wrong');
          quizBox.querySelector(`.quiz-opt[data-i="${q.correct}"]`).classList.add('correct');
        }
        setTimeout(() => { qIndex++; renderQuiz(); }, 900);
      });
    });
  }
  renderQuiz();

  /* ---------------------------------------------------------
     100 THINGS DECK
     --------------------------------------------------------- */
  const deckText = document.getElementById('deck-text');
  const deckCount = document.getElementById('deck-count');
  let deckOrder = HUNDRED_THINGS.map((_,i)=>i);
  let deckIdx = 0;
  function renderDeck(){
    deckText.textContent = HUNDRED_THINGS[deckOrder[deckIdx]];
    deckCount.textContent = `${deckIdx+1} / ${HUNDRED_THINGS.length}`;
  }
  document.getElementById('deck-card').addEventListener('click', () => { deckIdx = (deckIdx+1) % HUNDRED_THINGS.length; renderDeck(); });
  document.getElementById('deck-next').addEventListener('click', (e) => { e.stopPropagation(); deckIdx = (deckIdx+1) % HUNDRED_THINGS.length; renderDeck(); });
  document.getElementById('deck-prev').addEventListener('click', (e) => { e.stopPropagation(); deckIdx = (deckIdx-1+HUNDRED_THINGS.length) % HUNDRED_THINGS.length; renderDeck(); });
  document.getElementById('deck-shuffle').addEventListener('click', (e) => {
    e.stopPropagation();
    for(let i=deckOrder.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [deckOrder[i],deckOrder[j]]=[deckOrder[j],deckOrder[i]]; }
    deckIdx = 0; renderDeck();
  });
  renderDeck();

  /* ---------------------------------------------------------
     TIMELINE
     --------------------------------------------------------- */
  const timelineTrack = document.getElementById('timeline-track');
  TIMELINE.forEach(([when, text, tag]) => {
    const item = document.createElement('div');
    item.className = 'tl-item';
    item.innerHTML = `<span class="tl-tag">${tag}</span><h4>${when}</h4><p>${text}</p>`;
    timelineTrack.appendChild(item);
  });

  /* ---------------------------------------------------------
     CONSTELLATION OF LOVES
     --------------------------------------------------------- */
  const constellation = document.getElementById('constellation');
  const lovesNote = document.getElementById('loves-note');
  const cols = 4;
  LOVES.forEach(([icon, label, note], i) => {
    const col = i % cols, row = Math.floor(i / cols);
    const jitterX = (Math.random()-0.5)*8, jitterY = (Math.random()-0.5)*10;
    const left = 8 + col * (84/(cols-1)) + jitterX;
    const top = 10 + row * 28 + jitterY;
    const node = document.createElement('button');
    node.className = 'star-node';
    node.style.left = left + '%';
    node.style.top = top + '%';
    node.textContent = icon;
    node.setAttribute('aria-label', label);
    node.addEventListener('click', () => { lovesNote.textContent = `${label} \u2014 ${note}`; });
    constellation.appendChild(node);
  });

  /* ---------------------------------------------------------
     MUSIC ROOM
     --------------------------------------------------------- */
  const vinyl = document.getElementById('vinyl');
  const audioEl = document.getElementById('audio-el');
  const trackTitle = document.getElementById('track-title');
  const playBtn = document.getElementById('track-play');
  const volume = document.getElementById('volume');
  let trackIdx = 0, playing = false;

  function loadTrack(){
    const t = TRACKS[trackIdx];
    trackTitle.textContent = t.title;
    audioEl.src = t.src || '';
    playing = false;
    vinyl.classList.remove('spinning');
    playBtn.textContent = '\u25B6';
  }
  playBtn.addEventListener('click', () => {
    if(!TRACKS[trackIdx].src){
      trackTitle.textContent = TRACKS[trackIdx].title + ' \u2014 add an audio file to play';
      return;
    }
    if(playing){ audioEl.pause(); vinyl.classList.remove('spinning'); playBtn.textContent = '\u25B6'; }
    else { audioEl.play().catch(()=>{}); vinyl.classList.add('spinning'); playBtn.textContent = '\u23F8'; }
    playing = !playing;
  });
  document.getElementById('track-next').addEventListener('click', () => { trackIdx = (trackIdx+1)%TRACKS.length; loadTrack(); });
  document.getElementById('track-prev').addEventListener('click', () => { trackIdx = (trackIdx-1+TRACKS.length)%TRACKS.length; loadTrack(); });
  volume.addEventListener('input', () => { audioEl.volume = parseFloat(volume.value); });
  audioEl.volume = parseFloat(volume.value);
  loadTrack();

  /* ---------------------------------------------------------
     WHY LOVE
     --------------------------------------------------------- */
  const qualitiesEl = document.getElementById('qualities');
  WHYLOVE.forEach(q => {
    const pill = document.createElement('span');
    pill.className = 'quality-pill';
    pill.textContent = q;
    qualitiesEl.appendChild(pill);
  });

  /* ---------------------------------------------------------
     NO NEED TO PROVE
     --------------------------------------------------------- */
  const noneedList = document.getElementById('noneed-list');
  NONEED.forEach(line => {
    const p = document.createElement('p');
    p.textContent = line;
    noneedList.appendChild(p);
  });
  const noneedPs = noneedList.querySelectorAll('p');
  new IntersectionObserver((entries) => {
    entries.forEach(entry => { if(entry.isIntersecting){ noneedPs.forEach((p,i)=> setTimeout(()=>p.classList.add('shown'), i*400)); } });
  }, { threshold:0.4 }).observe(document.getElementById('noneed'));

  /* ---------------------------------------------------------
     NIGHT SKY
     --------------------------------------------------------- */
  const starField = document.getElementById('star-field');
  const nightMsg = document.getElementById('nightsky-msg');
  let litCount = 0;
  NIGHTSKY_LINES.forEach((line, i) => {
    const star = document.createElement('button');
    star.className = 'sky-star';
    star.style.left = (Math.random()*90) + '%';
    star.style.top = (Math.random()*85) + '%';
    star.setAttribute('aria-label', 'star');
    star.addEventListener('click', () => {
      if(!star.classList.contains('lit')){ star.classList.add('lit'); litCount++; }
      nightMsg.textContent = line;
      if(litCount === NIGHTSKY_LINES.length){
        setTimeout(() => {
          nightMsg.textContent = 'Some stars are only visible when the sky gets dark. I hope you never forget there are good things around you, even on the days you can\u2019t see them.';
        }, 900);
      }
    });
    starField.appendChild(star);
  });

  /* ---------------------------------------------------------
     LEARNED LIST
     --------------------------------------------------------- */
  const learnedList = document.getElementById('learned-list');
  LEARNED.forEach(l => {
    const li = document.createElement('li');
    li.textContent = l;
    learnedList.appendChild(li);
  });

  /* ---------------------------------------------------------
     LETTER
     --------------------------------------------------------- */
  const envelope = document.getElementById('envelope');
  const letterPaper = document.getElementById('letter-paper');
  envelope.addEventListener('click', () => {
    envelope.classList.add('opened');
    letterPaper.classList.add('shown');
  });

  /* ---------------------------------------------------------
     SECRET
     --------------------------------------------------------- */
  const secretList = document.getElementById('secret-list');
  SECRETS.forEach(s => {
    const li = document.createElement('li');
    li.textContent = s;
    secretList.appendChild(li);
  });
  document.getElementById('secret-open').addEventListener('click', () => {
    document.getElementById('secret-locked').style.display = 'none';
    document.getElementById('secret-open-panel').classList.remove('hidden');
  });

});
