/* ==========================================================================
   FUNNY MEMORIES - THE HALL OF LEGENDARY MOMENTS!
   Interactive JavaScript Core
   ========================================================================== */

// --- AUDIO SYNTHESIZER (Pure Web Audio API - Zero External Dependencies) ---
class ComedySoundEngine {
  constructor() {
    this.audioCtx = null;
    this.soundEnabled = false; // muted by default until user toggles or interacts
  }

  init() {
    if (!this.audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  playPop() {
    if (!this.soundEnabled) return;
    this.init();
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.audioCtx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.13);
    } catch(e) {}
  }

  playBoing() {
    if (!this.soundEnabled) return;
    this.init();
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(200, this.audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(500, this.audioCtx.currentTime + 0.08);
      osc.frequency.linearRampToValueAtTime(300, this.audioCtx.currentTime + 0.18);
      osc.frequency.linearRampToValueAtTime(600, this.audioCtx.currentTime + 0.28);
      gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.32);
    } catch(e) {}
  }

  playFanfare() {
    if (!this.soundEnabled) return;
    this.init();
    try {
      const notes = [261.63, 329.63, 392.00, 523.25];
      notes.forEach((freq, i) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime + i * 0.08);
        gain.gain.setValueAtTime(0.2, this.audioCtx.currentTime + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + i * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(this.audioCtx.currentTime + i * 0.08);
        osc.stop(this.audioCtx.currentTime + i * 0.08 + 0.22);
      });
    } catch(e) {}
  }
}

const soundEngine = new ComedySoundEngine();

// --- CONFETTI CANNON (Canvas based) ---
class ConfettiCannon {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.animationFrame = null;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(count = 70) {
    if (!this.canvas) return;
    this.resize();
    const colors = ['#ff477e', '#ffb703', '#06d6a0', '#118ab2', '#7209b7', '#ffbe0b'];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        w: Math.random() * 12 + 6,
        h: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 22,
        vy: (Math.random() - 0.5) * 22 - 6,
        rot: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        life: 1,
        decay: Math.random() * 0.02 + 0.015
      });
    }
    if (!this.animationFrame) {
      this.render();
    }
  }

  render() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles = this.particles.filter(p => p.life > 0);

    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.45; // gravity
      p.rot += p.vRot;
      p.life -= p.decay;

      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rot * Math.PI) / 180);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      this.ctx.restore();
    });

    if (this.particles.length > 0) {
      this.animationFrame = requestAnimationFrame(() => this.render());
    } else {
      this.animationFrame = null;
    }
  }
}

// --- STATE MANAGEMENT ---
let confetti;
let currentFilter = 'all';
let displayedItems = [...MEMORIES_DATA];
let activeLightboxIndex = 0;
let userCommentsStorageKey = 'funny_memories_comments_v1';
let userLikesStorageKey = 'funny_memories_reactions_v1';
let laughCounterStorageKey = 'funny_memories_laughs_v1';

// Load stored comments and likes
function getStoredComments() {
  try {
    return JSON.parse(localStorage.getItem(userCommentsStorageKey)) || {};
  } catch (e) {
    return {};
  }
}

function saveComment(itemId, commentObj) {
  const store = getStoredComments();
  if (!store[itemId]) store[itemId] = [];
  store[itemId].unshift(commentObj);
  localStorage.setItem(userCommentsStorageKey, JSON.stringify(store));
}

function getStoredReactions() {
  try {
    return JSON.parse(localStorage.getItem(userLikesStorageKey)) || {};
  } catch (e) {
    return {};
  }
}

function toggleReaction(itemId, type) {
  const store = getStoredReactions();
  const key = `${itemId}_${type}`;
  store[key] = !store[key];
  localStorage.setItem(userLikesStorageKey, JSON.stringify(store));
  return store[key];
}

function isReacted(itemId, type) {
  const store = getStoredReactions();
  return !!store[`${itemId}_${type}`];
}

// --- DOM READY INIT ---
document.addEventListener('DOMContentLoaded', () => {
  confetti = new ConfettiCannon('confetti-canvas');
  initTheme();
  initSoundToggle();
  initLaughCounter();
  initNavigation();
  initQuotes();
  initQuiz();
  renderGallery();
  initSurpriseMe();
  initShuffle();
});

// --- THEME TOGGLE (Dark / Light) ---
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('funny_theme') || 'light';
  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeButton(storedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      soundEngine.playPop();
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('funny_theme', next);
      updateThemeButton(next);
    });
  }
}

function updateThemeButton(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  if (theme === 'dark') {
    themeToggle.innerHTML = '☀️ লাইট মোড';
    themeToggle.title = 'লাইট মোড অন করুন';
  } else {
    themeToggle.innerHTML = '🌙 ডার্ক মোড';
    themeToggle.title = 'ডার্ক মোড অন করুন';
  }
}

// --- SOUND TOGGLE ---
function initSoundToggle() {
  const soundToggle = document.getElementById('sound-toggle');
  if (!soundToggle) return;
  soundToggle.addEventListener('click', () => {
    soundEngine.soundEnabled = !soundEngine.soundEnabled;
    if (soundEngine.soundEnabled) {
      soundEngine.playBoing();
      soundToggle.innerHTML = '🔊 সাউন্ড অন';
      soundToggle.classList.add('btn-primary');
    } else {
      soundToggle.innerHTML = '🔇 মিউট';
      soundToggle.classList.remove('btn-primary');
    }
  });
}

// --- LAUGH COUNTER ---
function initLaughCounter() {
  const laughBox = document.getElementById('laugh-counter-btn');
  const laughCountEl = document.getElementById('laugh-counter-num');
  let count = parseInt(localStorage.getItem(laughCounterStorageKey)) || 12480;

  if (laughCountEl) {
    laughCountEl.textContent = count.toLocaleString('bn-BD');
  }

  if (laughBox) {
    laughBox.addEventListener('click', (e) => {
      count++;
      localStorage.setItem(laughCounterStorageKey, count);
      if (laughCountEl) {
        laughCountEl.textContent = count.toLocaleString('bn-BD');
      }
      soundEngine.playBoing();
      triggerFloatingEmoji(e.clientX, e.clientY);
    });
  }
}

function triggerFloatingEmoji(x, y) {
  const emojis = ['😂', '🤣', '😆', '🪑', '🔥', '💀', '🐟'];
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  const el = document.createElement('div');
  el.className = 'floating-click-emoji';
  el.textContent = `+১ ${emoji}`;
  el.style.left = `${x || window.innerWidth / 2}px`;
  el.style.top = `${y || window.innerHeight / 2}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

// --- NAVIGATION & SCROLL ---
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      soundEngine.playPop();
      navLinks.classList.toggle('show');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
      });
    });
  }
}

// --- GALLERY RENDERING & FILTERS ---
function renderGallery() {
  const galleryGrid = document.getElementById('gallery-grid');
  if (!galleryGrid) return;

  const storedComments = getStoredComments();

  galleryGrid.innerHTML = '';

  displayedItems.forEach((item, index) => {
    const isChat = item.type === 'chat';
    const card = document.createElement('article');
    card.className = `memory-card ${isChat ? 'chat-type-card' : 'photo-type-card'}`;
    card.setAttribute('data-id', item.id);

    // Get combined comments count
    const localComms = storedComments[item.id] || [];
    const totalCommentsCount = (item.comments ? item.comments.length : 0) + localComms.length;

    // First sample comment for preview
    const sampleComment = localComms[0] || (item.comments && item.comments[0]);

    card.innerHTML = `
      <div class="card-media ${isChat ? 'chat-media' : ''}" onclick="openLightboxById('${item.id}')">
        <span class="card-badge badge-${item.badgeColor || 'gold'}">${item.badge}</span>
        <span class="card-type-tag">${isChat ? '💬 চ্যাট স্ক্রিনশট' : '📷 ক্লাস মোমেন্ট'}</span>
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="media-overlay">
          <button class="overlay-btn" type="button">
            🔍 ফুলস্ক্রিন ও বিস্তারিত দেখুন
          </button>
        </div>
      </div>

      <div class="speech-bubble">
        ${item.speechBubble || item.caption}
      </div>

      <div class="card-content">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-caption">"${item.caption}"</p>
        <p class="card-desc">${item.description}</p>

        <div class="card-reactions">
          <div class="reaction-buttons">
            <button class="reaction-btn ${isReacted(item.id, 'laugh') ? 'reacted' : ''}" onclick="handleReactionClick('${item.id}', 'laugh', this)">
              😂 <span class="react-count">${item.reactions.laughing + (isReacted(item.id, 'laugh') ? 1 : 0)}</span>
            </button>
            <button class="reaction-btn ${isReacted(item.id, 'rofl') ? 'reacted' : ''}" onclick="handleReactionClick('${item.id}', 'rofl', this)">
              🤣 <span class="react-count">${item.reactions.rofl + (isReacted(item.id, 'rofl') ? 1 : 0)}</span>
            </button>
            <button class="reaction-btn ${isReacted(item.id, 'mindblown') ? 'reacted' : ''}" onclick="handleReactionClick('${item.id}', 'mindblown', this)">
              ${isChat ? '🪑' : '🤯'} <span class="react-count">${item.reactions.mindblown + (isReacted(item.id, 'mindblown') ? 1 : 0)}</span>
            </button>
          </div>
          <button class="view-more-btn" onclick="openLightboxById('${item.id}')">
            💬 ${totalCommentsCount} কমেন্ট
          </button>
        </div>
      </div>

      ${sampleComment ? `
        <div class="card-comments-preview" onclick="openLightboxById('${item.id}')" style="cursor:pointer;">
          <div class="preview-comment-item">
            <span class="comment-user-badge">${sampleComment.avatar || '💬'} ${sampleComment.user}:</span>
            <span class="comment-text-snippet">${sampleComment.text}</span>
          </div>
        </div>
      ` : ''}
    `;

    galleryGrid.appendChild(card);
  });

  // Filter Buttons Event Listener
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.onclick = () => {
      soundEngine.playPop();
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      currentFilter = filter;

      if (filter === 'all') {
        displayedItems = [...MEMORIES_DATA];
      } else if (filter === 'photo') {
        displayedItems = MEMORIES_DATA.filter(m => m.type === 'photo');
      } else if (filter === 'chat') {
        displayedItems = MEMORIES_DATA.filter(m => m.type === 'chat');
      } else if (filter === 'exam') {
        displayedItems = MEMORIES_DATA.filter(m => m.examMoment || m.category === 'exam');
      } else if (filter === 'legendary') {
        displayedItems = MEMORIES_DATA.filter(m => m.legendary);
      }
      renderGallery();
    };
  });
}

function handleReactionClick(itemId, type, btnEl) {
  const nowReacted = toggleReaction(itemId, type);
  soundEngine.playPop();
  btnEl.classList.toggle('reacted', nowReacted);
  const countEl = btnEl.querySelector('.react-count');
  if (countEl) {
    let current = parseInt(countEl.textContent) || 0;
    countEl.textContent = nowReacted ? current + 1 : Math.max(0, current - 1);
  }
}

// --- SHUFFLE GALLERY ---
function initShuffle() {
  const shuffleBtn = document.getElementById('shuffle-gallery-btn');
  if (!shuffleBtn) return;
  shuffleBtn.addEventListener('click', () => {
    soundEngine.playBoing();
    // Fisher-Yates shuffle on displayedItems
    for (let i = displayedItems.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [displayedItems[i], displayedItems[j]] = [displayedItems[j], displayedItems[i]];
    }
    renderGallery();
    confetti.burst(25);
  });
}

// --- FULLSCREEN LIGHTBOX ---
function openLightboxById(id) {
  const index = displayedItems.findIndex(item => item.id === id);
  if (index !== -1) {
    openLightboxByIndex(index);
  } else {
    // If not in current filtered list, find in all items
    const allIndex = MEMORIES_DATA.findIndex(item => item.id === id);
    if (allIndex !== -1) {
      displayedItems = [...MEMORIES_DATA];
      renderGallery();
      openLightboxByIndex(allIndex);
    }
  }
}

function openLightboxByIndex(index) {
  activeLightboxIndex = index;
  const modal = document.getElementById('lightbox-modal');
  if (!modal) return;
  soundEngine.playPop();
  renderLightboxContent();
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) {
    soundEngine.playPop();
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function nextLightboxItem() {
  if (displayedItems.length === 0) return;
  activeLightboxIndex = (activeLightboxIndex + 1) % displayedItems.length;
  soundEngine.playPop();
  renderLightboxContent();
}

function prevLightboxItem() {
  if (displayedItems.length === 0) return;
  activeLightboxIndex = (activeLightboxIndex - 1 + displayedItems.length) % displayedItems.length;
  soundEngine.playPop();
  renderLightboxContent();
}

// Keyboard shortcuts for Lightbox
window.addEventListener('keydown', (e) => {
  const modal = document.getElementById('lightbox-modal');
  if (modal && modal.classList.contains('active')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightboxItem();
    if (e.key === 'ArrowLeft') prevLightboxItem();
  }
});

function renderLightboxContent() {
  const item = displayedItems[activeLightboxIndex];
  if (!item) return;

  const imgEl = document.getElementById('lb-img');
  const titleEl = document.getElementById('lb-title');
  const badgeEl = document.getElementById('lb-badge');
  const captionEl = document.getElementById('lb-caption');
  const descEl = document.getElementById('lb-desc');
  const bubbleEl = document.getElementById('lb-speech-bubble');
  const commentsListEl = document.getElementById('lb-comments-list');
  const commentItemIdInput = document.getElementById('comment-item-id');

  if (imgEl) imgEl.src = item.image;
  if (titleEl) titleEl.textContent = item.title;
  if (badgeEl) {
    badgeEl.textContent = item.badge;
    badgeEl.className = `card-badge badge-${item.badgeColor || 'gold'}`;
  }
  if (captionEl) captionEl.textContent = `"${item.caption}"`;
  if (descEl) descEl.textContent = item.description;
  if (bubbleEl) bubbleEl.textContent = item.speechBubble || item.caption;
  if (commentItemIdInput) commentItemIdInput.value = item.id;

  // Render comments
  renderItemComments(item.id, commentsListEl);
}

function renderItemComments(itemId, container) {
  if (!container) return;
  container.innerHTML = '';

  const item = MEMORIES_DATA.find(m => m.id === itemId);
  const sampleComments = (item && item.comments) || [];
  const stored = getStoredComments()[itemId] || [];

  // Show visitor comments first, then sample comments
  const allComments = [
    ...stored.map(c => ({ ...c, isLocalVisitor: true })),
    ...sampleComments.map(c => ({ ...c, isLocalVisitor: false }))
  ];

  if (allComments.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;">এখনও কোনো মন্তব্য নেই। প্রথম হাসির মন্তব্যটি আপনিই করুন!</p>';
    return;
  }

  allComments.forEach(c => {
    const div = document.createElement('div');
    div.className = 'comment-item';
    div.innerHTML = `
      <div class="comment-avatar">${c.avatar || '💬'}</div>
      <div class="comment-content">
        <div class="comment-header">
          <span class="comment-author">${c.user}</span>
          <div>
            ${c.isLocalVisitor ? 
              '<span class="comment-badge-local">আপনার মন্তব্য ✨</span>' : 
              '<span class="comment-badge-sample">ব্যাচ স্মৃতি</span>'
            }
            <span class="comment-time">${c.time || 'কিছুক্ষণ আগে'}</span>
          </div>
        </div>
        <p style="margin-top:0.25rem;">${c.text} ${c.reaction || ''}</p>
      </div>
    `;
    container.appendChild(div);
  });
}

// Add user comment form handler
function handleAddComment(e) {
  e.preventDefault();
  const nameInput = document.getElementById('comment-name');
  const textInput = document.getElementById('comment-text');
  const itemIdInput = document.getElementById('comment-item-id');
  const selectedEmojiInput = document.getElementById('comment-emoji');

  const name = nameInput.value.trim() || 'হাস্যরসপ্রিয় অতিথি';
  const text = textInput.value.trim();
  const itemId = itemIdInput.value;
  const emoji = selectedEmojiInput.value || '😂';

  if (!text) return;

  const newComment = {
    id: 'user_' + Date.now(),
    user: name,
    avatar: '😎',
    text: text,
    reaction: emoji,
    time: 'এইমাত্র'
  };

  saveComment(itemId, newComment);
  soundEngine.playBoing();
  confetti.burst(20);

  textInput.value = '';

  const commentsListEl = document.getElementById('lb-comments-list');
  renderItemComments(itemId, commentsListEl);

  // Update gallery cards
  renderGallery();
}

function selectEmoji(emoji) {
  const emojiInput = document.getElementById('comment-emoji');
  if (emojiInput) emojiInput.value = emoji;
  soundEngine.playPop();
  triggerFloatingEmoji();
}

// --- SURPRISE ME FEATURE ---
function initSurpriseMe() {
  const surpriseBtn = document.getElementById('surprise-me-btn');
  const surpriseModal = document.getElementById('surprise-modal');
  const randomChatBtn = document.getElementById('random-chat-btn');
  const heroSurpriseBtn = document.getElementById('hero-surprise-btn');

  if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => triggerSurprise('any'));
  }
  if (heroSurpriseBtn) {
    heroSurpriseBtn.addEventListener('click', () => triggerSurprise('any'));
  }
  if (randomChatBtn) {
    randomChatBtn.addEventListener('click', () => triggerSurprise('chat'));
  }
}

function triggerSurprise(type = 'any') {
  let pool = MEMORIES_DATA;
  if (type === 'chat') {
    pool = MEMORIES_DATA.filter(m => m.type === 'chat');
  }

  const randomItem = pool[Math.floor(Math.random() * pool.length)];
  soundEngine.playFanfare();
  confetti.burst(60);

  const modal = document.getElementById('surprise-modal');
  if (!modal) return;

  const imgEl = document.getElementById('surprise-img');
  const titleEl = document.getElementById('surprise-title');
  const captionEl = document.getElementById('surprise-caption');
  const descEl = document.getElementById('surprise-desc');
  const viewDetailBtn = document.getElementById('surprise-view-detail');

  if (imgEl) imgEl.src = randomItem.image;
  if (titleEl) titleEl.textContent = randomItem.title;
  if (captionEl) captionEl.textContent = `"${randomItem.caption}"`;
  if (descEl) descEl.textContent = randomItem.description;
  if (viewDetailBtn) {
    viewDetailBtn.onclick = () => {
      closeSurpriseModal();
      openLightboxById(randomItem.id);
    };
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSurpriseModal() {
  const modal = document.getElementById('surprise-modal');
  if (modal) {
    soundEngine.playPop();
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// --- FUNNY QUOTES ROTATOR ---
function initQuotes() {
  const quoteText = document.getElementById('quote-text');
  const quoteAuthor = document.getElementById('quote-author');
  const nextQuoteBtn = document.getElementById('next-quote-btn');

  function showRandomQuote() {
    const q = FUNNY_QUOTES[Math.floor(Math.random() * FUNNY_QUOTES.length)];
    if (quoteText) quoteText.textContent = `"${q.quote}"`;
    if (quoteAuthor) quoteAuthor.textContent = `— ${q.author}`;
  }

  showRandomQuote();

  if (nextQuoteBtn) {
    nextQuoteBtn.addEventListener('click', () => {
      soundEngine.playPop();
      showRandomQuote();
    });
  }
}

// --- INTERACTIVE EXAM PERSONALITY QUIZ ---
let currentQuizStep = 0;
let quizScores = { philosopher: 0, satellite: 0, singer: 0, selfieking: 0 };

function initQuiz() {
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const qContainer = document.getElementById('quiz-question-box');
  const resultBox = document.getElementById('quiz-result-box');
  if (!qContainer) return;

  if (currentQuizStep >= QUIZ_QUESTIONS.length) {
    // Show results
    qContainer.style.display = 'none';
    if (resultBox) {
      resultBox.style.display = 'block';
      let highestType = 'philosopher';
      let maxScore = -1;
      for (const t in quizScores) {
        if (quizScores[t] > maxScore) {
          maxScore = quizScores[t];
          highestType = t;
        }
      }
      const res = QUIZ_RESULTS[highestType];
      resultBox.innerHTML = `
        <h3 style="font-size:1.8rem;color:var(--primary);margin-bottom:0.75rem;">${res.title}</h3>
        <p style="font-size:1.15rem;max-width:650px;margin:0 auto 1.5rem;line-height:1.6;">${res.desc}</p>
        <button class="btn btn-secondary" onclick="restartQuiz()">
          🔄 আবার কুইজ খেলুন
        </button>
      `;
      soundEngine.playFanfare();
      confetti.burst(50);
    }
    return;
  }

  const qData = QUIZ_QUESTIONS[currentQuizStep];
  qContainer.style.display = 'block';
  if (resultBox) resultBox.style.display = 'none';

  qContainer.innerHTML = `
    <div style="font-weight:700;color:var(--primary);margin-bottom:0.5rem;">প্রশ্ন ${currentQuizStep + 1} / ${QUIZ_QUESTIONS.length}</div>
    <h3 style="font-size:1.4rem;margin-bottom:1.5rem;">${qData.q}</h3>
    <div class="quiz-options">
      ${qData.options.map(opt => `
        <button class="quiz-opt-btn" onclick="chooseQuizOption('${opt.type}')">
          ${opt.text}
        </button>
      `).join('')}
    </div>
  `;
}

function chooseQuizOption(type) {
  quizScores[type] = (quizScores[type] || 0) + 1;
  currentQuizStep++;
  soundEngine.playPop();
  renderQuizQuestion();
}

function restartQuiz() {
  currentQuizStep = 0;
  quizScores = { philosopher: 0, satellite: 0, singer: 0, selfieking: 0 };
  soundEngine.playBoing();
  renderQuizQuestion();
}
