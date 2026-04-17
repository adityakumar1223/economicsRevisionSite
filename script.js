/* ============================================
   Engineering Economics & Costing - Study Site
   script.js
   ============================================ */

// ============ SEARCH DATA ============
const searchIndex = [
  // Module 1
  { title: "Engineering Economics – Nature & Scope", module: "Module 1", page: "module1.html#nature-scope" },
  { title: "Micro vs Macro Economics", module: "Module 1", page: "module1.html#micro-macro" },
  { title: "Law of Demand", module: "Module 1", page: "module1.html#demand-supply" },
  { title: "Law of Supply", module: "Module 1", page: "module1.html#demand-supply" },
  { title: "Demand & Supply Analysis", module: "Module 1", page: "module1.html#demand-supply" },
  { title: "Price Elasticity of Demand", module: "Module 1", page: "module1.html#elasticity" },
  { title: "Income Elasticity of Demand", module: "Module 1", page: "module1.html#elasticity" },
  { title: "Price Elasticity of Supply", module: "Module 1", page: "module1.html#elasticity" },
  { title: "Production Function", module: "Module 1", page: "module1.html#production" },
  { title: "Law of Diminishing Returns", module: "Module 1", page: "module1.html#production" },
  { title: "3 Stages of Production", module: "Module 1", page: "module1.html#production" },
  { title: "TP, MP, AP Formulas", module: "Module 1", page: "module1.html#production" },
  // Module 2
  { title: "Time Value of Money (TVM)", module: "Module 2", page: "module2.html#tvm" },
  { title: "Present Value & Future Value", module: "Module 2", page: "module2.html#tvm" },
  { title: "Compounding & Discounting", module: "Module 2", page: "module2.html#tvm" },
  { title: "Net Present Value (NPV)", module: "Module 2", page: "module2.html#npv" },
  { title: "Internal Rate of Return (IRR)", module: "Module 2", page: "module2.html#irr" },
  { title: "Payback Period", module: "Module 2", page: "module2.html#payback" },
  { title: "Depreciation – SLM Method", module: "Module 2", page: "module2.html#depreciation" },
  { title: "Depreciation – DBM Method", module: "Module 2", page: "module2.html#depreciation" },
  { title: "Project Evaluation Methods", module: "Module 2", page: "module2.html#project-eval" },
  // Module 3
  { title: "Cost Concepts – Fixed, Variable, Semi-Variable", module: "Module 3", page: "module3.html#cost-concepts" },
  { title: "Total Cost, Average Cost, Marginal Cost", module: "Module 3", page: "module3.html#cost-concepts" },
  { title: "Cost Sheet Structure", module: "Module 3", page: "module3.html#cost-sheet" },
  { title: "Break-Even Analysis (BEP)", module: "Module 3", page: "module3.html#bep" },
  { title: "Contribution & P/V Ratio", module: "Module 3", page: "module3.html#bep" },
  { title: "Margin of Safety", module: "Module 3", page: "module3.html#bep" },
  { title: "Indian Banking System", module: "Module 3", page: "module3.html#banking" },
  { title: "RBI Functions", module: "Module 3", page: "module3.html#banking" },
  { title: "Commercial vs Co-operative Banks", module: "Module 3", page: "module3.html#banking" },
];

// ============ SEARCH FUNCTIONALITY ============
function initSearch() {
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');
  if (!searchInput || !searchResults) return;

  searchInput.addEventListener('input', function () {
    const query = this.value.trim().toLowerCase();
    if (query.length < 2) { searchResults.classList.remove('visible'); return; }
    const results = searchIndex.filter(item =>
      item.title.toLowerCase().includes(query) || item.module.toLowerCase().includes(query)
    );
    renderSearchResults(results, searchResults);
  });

  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.classList.remove('visible');
    }
  });
}

function renderSearchResults(results, container) {
  if (results.length === 0) {
    container.innerHTML = '<div class="search-no-results">No results found 🔍</div>';
  } else {
    container.innerHTML = results.slice(0, 8).map(item => `
      <div class="search-item" onclick="navigateTo('${item.page}')">
        <div class="search-item-title">${item.title}</div>
        <div class="search-item-module">${item.module}</div>
      </div>
    `).join('');
  }
  container.classList.add('visible');
}

function navigateTo(page) {
  window.location.href = page;
}

// ============ BOOKMARKS ============
function getBookmarks() {
  try { return JSON.parse(localStorage.getItem('eec_bookmarks') || '[]'); } catch { return []; }
}
function saveBookmarks(bm) {
  try { localStorage.setItem('eec_bookmarks', JSON.stringify(bm)); } catch {}
}

function initBookmarks() {
  updateBookmarkCount();
  const btn = document.getElementById('bookmarks-btn');
  const panel = document.getElementById('bookmarks-panel');
  const overlay = document.getElementById('overlay');
  const closeBtn = document.getElementById('close-bookmarks');

  if (btn) btn.addEventListener('click', () => {
    panel.classList.add('open');
    overlay.classList.add('show');
    renderBookmarksList();
  });
  if (closeBtn) closeBtn.addEventListener('click', closeBookmarks);
  if (overlay) overlay.addEventListener('click', closeBookmarks);

  // Init topic bookmarks
  document.querySelectorAll('.topic-bookmark').forEach(btn => {
    const id = btn.dataset.id;
    const title = btn.dataset.title;
    const module = btn.dataset.module || 'Module';
    const bm = getBookmarks();
    if (bm.find(b => b.id === id)) btn.classList.add('bookmarked');

    btn.addEventListener('click', () => {
      toggleBookmark(id, title, module, btn);
    });
  });
}

function toggleBookmark(id, title, module, btn) {
  let bm = getBookmarks();
  const idx = bm.findIndex(b => b.id === id);
  if (idx === -1) {
    bm.push({ id, title, module });
    btn.classList.add('bookmarked');
    btn.innerHTML = '🔖 Bookmarked';
    showToast('📌 Topic bookmarked!');
  } else {
    bm.splice(idx, 1);
    btn.classList.remove('bookmarked');
    btn.innerHTML = '🔖 Bookmark';
    showToast('Bookmark removed');
  }
  saveBookmarks(bm);
  updateBookmarkCount();
}

function updateBookmarkCount() {
  const bm = getBookmarks();
  const el = document.getElementById('bookmark-count');
  if (el) {
    el.textContent = bm.length;
    el.style.display = bm.length > 0 ? 'flex' : 'none';
  }
}

function renderBookmarksList() {
  const bm = getBookmarks();
  const list = document.getElementById('bookmarks-list');
  if (!list) return;
  if (bm.length === 0) {
    list.innerHTML = '<div class="bookmarks-empty">📚 No bookmarks yet.<br>Click "Bookmark" on any topic to save it here!</div>';
  } else {
    list.innerHTML = bm.map(b => `
      <div class="bookmark-item" onclick="window.location.href='#${b.id}'">
        <div class="bookmark-item-title">${b.title}</div>
        <div class="bookmark-item-module">${b.module}</div>
      </div>
    `).join('');
  }
}

function closeBookmarks() {
  document.getElementById('bookmarks-panel')?.classList.remove('open');
  document.getElementById('overlay')?.classList.remove('show');
}

// ============ QUIZ ENGINE ============
function initQuiz(quizData) {
  const container = document.getElementById('quiz-container');
  if (!container) return;

  let current = 0, score = 0, answered = false;

  function render() {
    const q = quizData[current];
    const progressPct = ((current) / quizData.length) * 100;
    container.innerHTML = `
      <div class="quiz-progress"><div class="quiz-progress-bar" style="width:${progressPct}%"></div></div>
      <div class="quiz-question">Q${current + 1}. ${q.question}</div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" data-idx="${i}" onclick="selectAnswer(${i})">
            <span class="option-letter">${['A','B','C','D'][i]}</span>
            <span>${opt}</span>
          </button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="quiz-feedback"></div>
      <div class="quiz-nav">
        <span class="quiz-counter">Question ${current + 1} of ${quizData.length} | Score: ${score}</span>
        <button class="btn btn-primary btn-sm" onclick="nextQuestion()" id="next-btn" style="display:none">
          ${current === quizData.length - 1 ? 'Show Results 🏁' : 'Next Question →'}
        </button>
      </div>
    `;
    answered = false;

    // Expose functions to global scope within quiz
    window.selectAnswer = function(idx) {
      if (answered) return;
      answered = true;
      const opts = document.querySelectorAll('.quiz-option');
      const feedback = document.getElementById('quiz-feedback');
      opts.forEach(o => o.classList.add('disabled'));
      opts[idx].classList.add(idx === q.correct ? 'correct' : 'wrong');
      if (idx !== q.correct) opts[q.correct].classList.add('correct');
      if (idx === q.correct) score++;
      feedback.className = `quiz-feedback show ${idx === q.correct ? 'correct' : 'wrong'}`;
      feedback.innerHTML = idx === q.correct
        ? `✅ Correct! ${q.explanation}`
        : `❌ Incorrect. The answer is: <strong>${q.options[q.correct]}</strong>. ${q.explanation}`;
      document.getElementById('next-btn').style.display = 'flex';
    };

    window.nextQuestion = function() {
      current++;
      if (current >= quizData.length) {
        showScore();
      } else {
        render();
      }
    };
  }

  function showScore() {
    const pct = Math.round((score / quizData.length) * 100);
    const msg = pct >= 80 ? '🎉 Excellent! Exam ready!' : pct >= 60 ? '👍 Good job! Review weak areas.' : '📚 Keep studying. You can do it!';
    container.innerHTML = `
      <div class="quiz-score" style="display:block">
        <div class="quiz-score-num">${score}/${quizData.length}</div>
        <div style="font-size:1.1rem;font-weight:700;margin:0.5rem 0;color:var(--dark)">${pct}% Score</div>
        <div class="quiz-score-msg">${msg}</div>
        <button class="btn btn-primary" style="margin-top:1.25rem" onclick="location.reload()">Try Again 🔄</button>
      </div>
    `;
  }

  render();
}

// ============ MOBILE NAV ============
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileOverlay = document.getElementById('mobile-overlay');

  if (hamburger) hamburger.addEventListener('click', () => {
    mobileNav?.classList.add('open');
    mobileOverlay?.classList.add('show');
  });
  if (mobileOverlay) mobileOverlay.addEventListener('click', () => {
    mobileNav?.classList.remove('open');
    mobileOverlay?.classList.remove('show');
  });
}

// ============ TOAST ============
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ============ ACTIVE NAV LINK ============
function setActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

// ============ SMOOTH SCROLL TO HASH ============
function handleHash() {
  const hash = window.location.hash;
  if (hash) {
    setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  }
}

// ============ SIDEBAR ACTIVE TRACKING ============
function initSidebarTracking() {
  const sections = document.querySelectorAll('.topic-section[id]');
  const navLinks = document.querySelectorAll('.sidebar-nav a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.sidebar-nav a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-80px 0px -60% 0px' });

  sections.forEach(s => observer.observe(s));
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initBookmarks();
  initMobileNav();
  setActiveNav();
  handleHash();
  initSidebarTracking();
});
