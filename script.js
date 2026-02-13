/**
 * Valentine's Day App - Modular JavaScript
 * State management, Canvas animations, Typewriter effect, YouTube API
 */

/* ============================================
   Letter Content (with line breaks)
   ============================================ */
const LETTER_TEXT = `dünyalar güzeli sevgilim Rabia'ma, bu mektubu sevgililer günü olduğu için değil de aslında düşüncelerimi sana sadece fiziksel bir mektupla değil ayrıca dijital bir mektupla da sunmak istedim. O kadar teknoloji işi vs yapıyorum diye anlatıyorum sana ama bunu bir de böyle göstereyim istedim. normalde senin bana gösterdiğin gibi bir günlüğüm olsun çok isterdim fakat ben çocukluğumdan bu yaşıma kadar çok günlük tutma alışkanlığı olan birisi değildim arada bir hikaye yazar, o hikayelerin içerisinde geçtiği dünyayı çizerdim haritasını çıkarırdım, böyle değişik hobileri olan biriydim. senin benimle paylaştığın geçmişten geleceğine yazdığın o mektup ve defterin benim için çok değerli. çünkü o cümlelerde zamanında rabianın masasında oturup kalemiyle birlikte odasında vakit geçirdiği anlar saklı. Beni o anlardaki halini resmediyor ve bunu düşünüyorum. O zamanlarda tanışıp seninle birlikte büyümeyi ve seninle birlikte hayata erkenden atılmak isterdim fakat her güzel şeyin bir zamanı var sözüne inanıyorum. Seninle tanışmamın vakti de belirliydi ve biz o vakitte tanıştık. seni hayatımın her bi anında yanımda düşlüyorum, kendimi de hayatının her bi anında yanında hayal ediyorum. sevgililer günü ismen bir gün, belki bir değeri yok bizim için manevi olarak fakat bu ve diğer tüm günlerde olduğu gibi vaktimi seninle geçirmek, senin yüzündeki gülümseme, düşlerinin bir parçası, kalbinin, ruhunun daimi bir parçası olmayı çok istiyorum ve kendimi seninle bir hikaye yazarken huzurlu hissediyorum. 

eskiden hikayeleri tanımadığım karakterler üzerine yazardım, kendim karakterler oluşturur, kendim kaderlerini tayin ederdim. Fakat bu hikayede seni her gün tanımaya, her gün hikayemizi yazmaya ve her gün seninle birlikte düşler kurup dilekler dilemeyi bir hikayeden daha fazlası olarak görüyorum. hayatımdaki en önemli ve tek olan, hep de öyle olacak öyle kalacak benim biricik sevgilimsin. sen sadece sevgililer gününde değil, önümüzdeki her gün her ay ve her sene çok sevdiğim olacaksın. seninle harika bir hayat yaşayacağız, 35 yaşımıza gelmeden dünyada gezmedik yer bırakmayalım, en az 10 ülke görmüş olalım ve ev mimarisi hakkında her gittiğimiz ülkeden hatıralar toplayalım. tek dileğim sağlıklı, huzurlu, sevgimizin evreni aştığı, her anımızda birlikte olduğumuz bir hikayeyi yaşayalım seninle. sevgililer günün kutlu ve mutlu olsun. seninle birlikte nice senelere nice sevgililer gününe nice doğum günlerine nice yıldönümlerine, sevgilim, aşkım, sevdiğim ve anlamımsın.

Uğur'un.`;

/* ============================================
   App State
   ============================================ */
const state = {
  currentStage: 1,
  cloudAnimationRunning: false,
  typewriterRunning: false,
  musicUnmuted: false,
  youtubePlayer: null
};

/* ============================================
   DOM Elements (cached)
   ============================================ */
const elements = {
  stage1: document.getElementById('stage1'),
  stage2: document.getElementById('stage2'),
  stage2b: document.getElementById('stage2b'),
  stage3: document.getElementById('stage3'),
  stage4: document.getElementById('stage4'),
  heartBtn: document.getElementById('heart-btn'),
  heartContainer: document.querySelector('.heart-container'),
  cloudCanvas: document.getElementById('cloud-canvas'),
  stage1Text: document.getElementById('stage1-text'),
  declaration: document.querySelector('.declaration'),
  continueBtn: document.getElementById('continue-btn'),
  heartChoiceBtns: document.querySelectorAll('#stage2 .heart-choice-btn'),
  heartChoiceBtns2b: document.querySelectorAll('#stage2b .heart-choice-btn'),
  fallingContainer: document.getElementById('falling-container'),
  universeText: document.getElementById('universe-text'),
  letterContent: document.getElementById('letter-content'),
  typewriterCursor: document.getElementById('typewriter-cursor'),
  youtubeContainer: document.getElementById('youtube-player')
};

/* ============================================
   Stage Management
   ============================================ */
function showStage(stageNumber) {
  document.querySelectorAll('.stage').forEach(stage => {
    stage.classList.remove('active');
  });
  
  const targetStage = document.querySelector(`[data-stage="${stageNumber}"]`);
  if (targetStage) {
    targetStage.classList.add('active');
    state.currentStage = stageNumber;
  }
}

/* ============================================
   Canvas: Cloud Animation
   ============================================ */
function initCanvas() {
  const canvas = elements.cloudCanvas;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function drawCloud(x, y, opacity, scale = 1) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';

    const size = 60 * scale;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    ctx.arc(x + size * 0.6, y, size * 0.6, 0, Math.PI * 2);
    ctx.arc(x + size * 1.2, y, size * 0.5, 0, Math.PI * 2);
    ctx.arc(x + size * 0.6, y - size * 0.4, size * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function animateCloud() {
    resizeCanvas();
    
    const cloudCount = 20;
    const clouds = [];
    
    for (let i = 0; i < cloudCount; i++) {
      clouds.push({
        x: Math.random() * (canvas.width - 200) + 50,
        startY: -150 - Math.random() * 300,
        endY: window.innerHeight * (0.3 + Math.random() * 0.5),
        delay: Math.random() * 2500,
        duration: 2500 + Math.random() * 2000,
        scale: 0.6 + Math.random() * 1
      });
    }

    function frame(currentTime) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let allDone = true;

      clouds.forEach(cloud => {
        const elapsed = currentTime - cloud.delay;
        if (elapsed < 0) {
          allDone = false;
          return;
        }
        const progress = Math.min(elapsed / cloud.duration, 1);
        if (progress < 1) allDone = false;

        const y = cloud.startY + (cloud.endY - cloud.startY) * progress;
        const opacity = 1 - progress;
        drawCloud(cloud.x, y, opacity, cloud.scale);
      });

      if (!allDone) {
        animationId = requestAnimationFrame(frame);
      } else {
        state.cloudAnimationRunning = false;
        canvas.style.pointerEvents = 'none';
      }
    }

    state.cloudAnimationRunning = true;
    animationId = requestAnimationFrame(frame);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  return animateCloud;
}

/* ============================================
   Stage 1: Heart Click Handler
   ============================================ */
function handleHeartClick() {
  if (state.cloudAnimationRunning) return;

  const animateCloud = initCanvas();
  animateCloud();

  elements.heartContainer.classList.add('fade-out');

  setTimeout(() => {
    elements.stage1Text.classList.remove('hidden');
    elements.declaration.classList.add('fade-in');
    elements.continueBtn.classList.remove('hidden');
  }, 1500);
}

/* ============================================
   Stage 2 & 2b: Choice Buttons
   ============================================ */
function initChoiceButtons(buttons, onEvrenKadar) {
  buttons.forEach(btn => {
    if (btn.classList.contains('disabled')) {
      btn.style.cursor = 'not-allowed';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        btn.style.opacity = '0.5';
        setTimeout(() => { btn.style.opacity = '0.7'; }, 200);
      });
    } else {
      btn.addEventListener('click', onEvrenKadar);
    }
  });
}

function initStage2() {
  initChoiceButtons(elements.heartChoiceBtns, () => {
    showStage('2b');
  });
  
  initChoiceButtons(elements.heartChoiceBtns2b, () => {
    showStage(3);
    initFallingAnimation();
  });
}

/* ============================================
   Stage 3: Falling Animation
   ============================================ */
function initFallingAnimation() {
  const container = elements.fallingContainer;
  if (!container) return;

  container.innerHTML = '';
  const items = ['🧸', '❤️'];
  const itemCount = 200;

  for (let i = 0; i < itemCount; i++) {
    const item = document.createElement('span');
    item.className = 'falling-item';
    item.textContent = items[Math.floor(Math.random() * items.length)];
    item.style.left = Math.random() * 100 + '%';
    item.style.animationDuration = (2 + Math.random() * 3) + 's';
    item.style.animationDelay = Math.random() * 4 + 's';
    container.appendChild(item);
  }

  let letterStageShown = false;
  const goToLetter = () => {
    if (letterStageShown) return;
    letterStageShown = true;
    goToLetterStage();
  };
  elements.stage3.addEventListener('click', goToLetter, { once: true });
  elements.stage3.addEventListener('touchend', goToLetter, { once: true, passive: true });
}

function goToLetterStage() {
  showStage(4);
  handleMusic();
  startTypewriter(LETTER_TEXT, elements.letterContent, elements.typewriterCursor, 25);
}


/* ============================================
   Stage 4: Typewriter Effect
   ============================================ */
function startTypewriter(text, element, cursorElement, speed = 30) {
  if (state.typewriterRunning) return;
  state.typewriterRunning = true;

  let index = 0;
  element.textContent = '';

  function typeChar() {
    if (index < text.length) {
      const char = text[index];
      element.textContent += char;
      index++;
      setTimeout(typeChar, speed);
    } else {
      state.typewriterRunning = false;
      if (cursorElement) {
        cursorElement.style.display = 'none';
      }
    }
  }

  typeChar();
}

/* ============================================
   YouTube IFrame API
   ============================================ */
let youtubeApiLoaded = false;

function handleMusic() {
  if (youtubeApiLoaded) return;
  youtubeApiLoaded = true;

  const tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

  window.onYouTubeIframeAPIReady = function () {
    state.youtubePlayer = new YT.Player('youtube-player', {
      height: '1',
      width: '1',
      videoId: 'imb7I9AzRZk',
      playerVars: {
        autoplay: 1,
        mute: 0,
        loop: 1,
        playlist: 'imb7I9AzRZk',
        controls: 0,
        showinfo: 0,
        modestbranding: 1,
        playsinline: 1
      },
      events: {
        onReady: onPlayerReady
      }
    });
  };
}

function onPlayerReady(event) {
  event.target.playVideo();
  event.target.unMute();
}

/* ============================================
   Event Listeners
   ============================================ */
function initEventListeners() {
  elements.heartBtn?.addEventListener('click', handleHeartClick);

  elements.continueBtn?.addEventListener('click', () => {
    showStage(2);
  });
}

/* ============================================
   Initialize App
   ============================================ */
function init() {
  initEventListeners();
  initStage2();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
