/* =========================================================
   C++ Интерактивті Курсы — Main Application Logic
   ========================================================= */

(function () {
  const LECTURES = [
    ...(window.COURSE_LECTURES_PART1 || []),
    ...(window.COURSE_LECTURES_PART2 || [])
  ].map(lec => ({
    ...lec,
    practice: (window.COURSE_TASKS && window.COURSE_TASKS[lec.id]) ? window.COURSE_TASKS[lec.id] : (lec.practice || [])
  }));

  const STORAGE_KEY = 'cpp_kz_course_state_v1';
  let state = loadState();
  let currentView = 'home'; // 'home' | 'lecture' | 'exam'
  let currentLectureId = null;
  let currentTab = 'theory';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed.solvedTasks)) parsed.solvedTasks = [];
        return parsed;
      }
    } catch (_) {}
    return { completed: [], theme: 'light', quizScores: {}, solvedTasks: [] };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // Escape HTML
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Lightweight C++ Syntax Highlighter
  function highlightCpp(code) {
    const tokens = [];
    const placeholder = (cls, text) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `@@TOK${idx}@@`;
    };

    let s = esc(code);
    // Comments
    s = s.replace(/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)/g, m => placeholder('tok-cmt', m));
    // Strings & chars
    s = s.replace(/(&quot;[^&\n]*?&quot;|"[^"\n]*"|'[^'\n]*')/g, m => placeholder('tok-str', m));
    // Preprocessor
    s = s.replace(/(#include\s+&lt;[^&]+&gt;|#\w+)/g, m => placeholder('tok-pp', m));
    // Keywords
    s = s.replace(/\b(return|if|else|switch|case|default|break|continue|for|while|do|using|namespace|const|new|delete|nullptr|true|false|static_cast)\b/g, m => placeholder('tok-kw', m));
    // Types & std
    s = s.replace(/\b(int|double|float|char|bool|void|long|size_t|string|vector|std|cout|cin|endl|getline|swap)\b/g, m => placeholder('tok-type', m));
    // Numbers
    s = s.replace(/\b(\d+(\.\d+)?)\b/g, m => placeholder('tok-num', m));

    return s.replace(/@@TOK(\d+)@@/g, (_, idx) => tokens[Number(idx)]);
  }

  function renderCodeBlock(code, label = 'C++', output = '') {
    const id = 'code_' + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-block">
        <div class="code-block-header">
          <span>${esc(label)}</span>
          <button class="copy-btn" data-copy-target="${id}">Көшіру</button>
        </div>
        <pre><code id="${id}">${highlightCpp(code)}</code></pre>
        ${output ? `<div class="code-output"><span class="code-output-label">Нәтиже</span>${esc(output).replace(/\n/g, '<br/>')}</div>` : ''}
      </div>
    `;
  }

  // Theme management
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.getElementById('theme-icon-sun').classList.toggle('hidden', theme !== 'dark');
    document.getElementById('theme-icon-moon').classList.toggle('hidden', theme === 'dark');
  }

  // Sidebar & Progress rendering
  function renderSidebar() {
    const nav = document.getElementById('lecture-nav');
    nav.innerHTML = LECTURES.map(lec => {
      const done = state.completed.includes(lec.id);
      const active = currentView === 'lecture' && currentLectureId === lec.id;
      return `
        <button class="nav-item ${active ? 'active' : ''} ${done ? 'completed' : ''}" data-lec="${lec.id}">
          <span class="nav-num">${done ? '✓' : lec.number}</span>
          <span class="nav-label">${lec.number}-дәріс. ${esc(lec.shortTitle)}</span>
        </button>
      `;
    }).join('');

    nav.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => {
        openLecture(btn.dataset.lec);
        closeMobileSidebar();
      });
    });

    const pct = Math.round((state.completed.length / LECTURES.length) * 100);
    document.getElementById('overall-progress-pct').textContent = pct + '%';
    document.getElementById('overall-progress-fill').style.width = pct + '%';
    document.getElementById('completed-count').textContent = `${state.completed.length} / ${LECTURES.length} дәріс аяқталды`;
  }

  function updateTopbar() {
    const crumb = document.getElementById('topbar-breadcrumb');
    const completeBtn = document.getElementById('mark-complete-btn');

    if (currentView === 'home') {
      crumb.textContent = 'Басты бет — Курс бағдарламасы';
      completeBtn.classList.add('hidden');
    } else if (currentView === 'exam') {
      crumb.textContent = 'Қорытынды тест (Барлық дәрістер)';
      completeBtn.classList.add('hidden');
    } else {
      const lec = LECTURES.find(l => l.id === currentLectureId);
      crumb.textContent = `${lec.number}-дәріс: ${lec.shortTitle}`;
      completeBtn.classList.remove('hidden');
      const isDone = state.completed.includes(lec.id);
      completeBtn.classList.toggle('is-done', isDone);
      completeBtn.querySelector('span').textContent = isDone ? 'Аяқталды ✓' : 'Аяқталды деп белгілеу';
    }
  }

  // =========================================================
  // Home Dashboard
  // =========================================================
  function renderHome() {
    currentView = 'home';
    currentLectureId = null;
    renderSidebar();
    updateTopbar();

    const totalQuizzes = LECTURES.reduce((s, l) => s + l.quiz.length, 0);
    const totalTasks = LECTURES.reduce((s, l) => s + l.practice.length, 0);
    const nextLec = LECTURES.find(l => !state.completed.includes(l.id)) || LECTURES[0];

    const main = document.getElementById('main-content');
    main.innerHTML = `
      <section class="hero-banner">
        <div class="hero-pill">C++ Бағдарламалау • 2–11 дәрістер</div>
        <h1>C++ Интерактивті Оқу Курсы</h1>
        <p>Айнымалылардан бастап рекурсия, көрсеткіштер және динамикалық жадқа дейінгі 10 толық дәріс: интерактивті визуализаторлар, код мысалдары, практикалық тапсырмалар және авто-тексеру тесттері.</p>
        <div class="hero-stats">
          <div class="hero-stat"><strong>${LECTURES.length}</strong><span>Толық дәріс</span></div>
          <div class="hero-stat"><strong>10</strong><span>Интерактивті зертхана</span></div>
          <div class="hero-stat"><strong>${totalTasks}</strong><span>Практикалық есеп</span></div>
          <div class="hero-stat"><strong>${totalQuizzes}</strong><span>Тест сұрағы</span></div>
        </div>
        <div class="hero-actions">
          <button class="btn btn-white" id="hero-start-btn">
            ${state.completed.length ? `${nextLec.number}-дәрісті жалғастыру →` : 'Оқуды бастау (2-дәріс) →'}
          </button>
          <button class="btn btn-outline-white" id="hero-exam-btn">Қорытынды тест тапсыру</button>
        </div>
      </section>

      <h2 class="section-heading">Курс дәрістері</h2>
      <div class="course-grid">
        ${LECTURES.map(lec => {
          const done = state.completed.includes(lec.id);
          return `
            <article class="lecture-card" data-open-lec="${lec.id}">
              <div class="lecture-card-top">
                <span class="lecture-badge">${lec.number}-дәріс</span>
                <span class="status-pill ${done ? 'done' : 'todo'}">${done ? 'Аяқталды ✓' : 'Оқылмаған'}</span>
              </div>
              <h3>${esc(lec.title)}</h3>
              <p>${esc(lec.summary)}</p>
              <div class="lecture-card-tags">
                ${lec.tags.map(t => `<span class="tag-chip">${esc(t)}</span>`).join('')}
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById('hero-start-btn').addEventListener('click', () => openLecture(nextLec.id));
    document.getElementById('hero-exam-btn').addEventListener('click', openFinalExam);
    main.querySelectorAll('[data-open-lec]').forEach(card => {
      card.addEventListener('click', () => openLecture(card.dataset.openLec));
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // =========================================================
  // Lecture View
  // =========================================================
  function openLecture(lecId, tab = 'theory') {
    currentView = 'lecture';
    currentLectureId = lecId;
    currentTab = tab;
    renderSidebar();
    updateTopbar();
    renderLectureContent();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderLectureContent() {
    const idx = LECTURES.findIndex(l => l.id === currentLectureId);
    const lec = LECTURES[idx];
    const prevLec = LECTURES[idx - 1];
    const nextLec = LECTURES[idx + 1];

    const main = document.getElementById('main-content');
    main.innerHTML = `
      <div class="lecture-header">
        <div class="lecture-eyebrow">ДӘРІС ${lec.number} / 11</div>
        <h1>${esc(lec.title)}</h1>
        <p class="lecture-summary">${esc(lec.summary)}</p>
      </div>

      <div class="tabs-bar" role="tablist">
        <button class="tab-btn ${currentTab === 'theory' ? 'active' : ''}" data-tab="theory">Теория</button>
        <button class="tab-btn ${currentTab === 'lab' ? 'active' : ''}" data-tab="lab">Интерактивті зертхана</button>
        <button class="tab-btn ${currentTab === 'examples' ? 'active' : ''}" data-tab="examples">Мысалдар <span class="tab-count">${lec.examples.length}</span></button>
        <button class="tab-btn ${currentTab === 'practice' ? 'active' : ''}" data-tab="practice">Практика <span class="tab-count">${lec.practice.length}</span></button>
        <button class="tab-btn ${currentTab === 'quiz' ? 'active' : ''}" data-tab="quiz">Тест &amp; Сұрақтар <span class="tab-count">${lec.quiz.length}</span></button>
      </div>

      <div id="tab-panel"></div>

      <div class="lecture-footer-nav">
        <div>
          ${prevLec ? `<button class="btn btn-secondary" id="prev-lec-btn">← ${prevLec.number}-дәріс: ${esc(prevLec.shortTitle)}</button>` : '<button class="btn btn-secondary" id="back-home-btn">← Басты бет</button>'}
        </div>
        <div>
          ${nextLec ? `<button class="btn btn-primary" id="next-lec-btn">${nextLec.number}-дәріс: ${esc(nextLec.shortTitle)} →</button>` : '<button class="btn btn-primary" id="go-exam-btn">Қорытынды тест →</button>'}
        </div>
      </div>
    `;

    main.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTab = btn.dataset.tab;
        renderLectureContent();
      });
    });

    const panel = document.getElementById('tab-panel');
    if (currentTab === 'theory') renderTheoryTab(panel, lec);
    else if (currentTab === 'lab') window.COURSE_LABS[lec.labId](panel);
    else if (currentTab === 'examples') renderExamplesTab(panel, lec);
    else if (currentTab === 'practice') renderPracticeTab(panel, lec);
    else if (currentTab === 'quiz') renderQuizTab(panel, lec);

    bindCopyButtons(panel);

    if (prevLec) document.getElementById('prev-lec-btn').addEventListener('click', () => openLecture(prevLec.id));
    else document.getElementById('back-home-btn').addEventListener('click', renderHome);

    if (nextLec) document.getElementById('next-lec-btn').addEventListener('click', () => openLecture(nextLec.id));
    else document.getElementById('go-exam-btn').addEventListener('click', openFinalExam);
  }

  function renderTheoryTab(panel, lec) {
    panel.innerHTML = lec.theory.map(sec => `
      <section class="theory-section">
        <h2>${esc(sec.title)}</h2>
        ${(sec.paragraphs || []).map(p => `<p>${esc(p)}</p>`).join('')}
        ${sec.list ? `<ul>${sec.list.map(li => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}
        ${sec.table ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>
                ${sec.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
        ${sec.code ? renderCodeBlock(sec.code) : ''}
        ${sec.callout ? `
          <div class="callout callout-${sec.callout.type}">
            <span class="callout-title">${esc(sec.callout.title)}</span>
            ${esc(sec.callout.text)}
          </div>
        ` : ''}
      </section>
    `).join('');
  }

  function renderExamplesTab(panel, lec) {
    panel.innerHTML = lec.examples.map(ex => `
      <section class="theory-section">
        <h2>${esc(ex.title)}</h2>
        <p><strong>Мақсаты:</strong> ${esc(ex.goal)}</p>
        ${renderCodeBlock(ex.code, 'C++ мысал', ex.output)}
        <div class="callout callout-tip" style="margin-bottom:0">
          <span class="callout-title">Түсіндірме</span>
          ${esc(ex.explanation)}
        </div>
      </section>
    `).join('');
  }

  function renderPracticeTab(panel, lec, filterLevel = 'ALL') {
    const tasks = lec.practice || [];
    const solvedInLec = tasks.filter(t => state.solvedTasks.includes(t.id)).length;
    const visible = filterLevel === 'ALL' ? tasks : tasks.filter(t => t.level === filterLevel);

    panel.innerHTML = `
      <div class="practice-toolbar">
        <div class="filter-pills">
          ${['ALL', 'A', 'B', 'C'].map(lvl => `
            <button class="filter-pill ${filterLevel === lvl ? 'active' : ''}" data-filter-lvl="${lvl}">
              ${lvl === 'ALL' ? `Барлығы (${tasks.length})` : `${lvl} деңгейі (${tasks.filter(t => t.level === lvl).length})`}
            </button>
          `).join('')}
        </div>
        <div style="font-size:13px;font-weight:600;color:var(--text-secondary)">
          Орындалды: <strong style="color:var(--success)">${solvedInLec} / ${tasks.length}</strong>
        </div>
      </div>

      ${visible.map((t, i) => {
        const isSolved = state.solvedTasks.includes(t.id);
        const key = `${t.id || i}`;
        return `
          <div class="task-card ${isSolved ? 'is-solved' : ''}">
            <div class="task-card-header">
              <div>
                <span class="level-badge level-${t.level}" style="margin-bottom:6px">${t.level} деңгейі</span>
                <h3 class="task-title">${esc(t.title)}</h3>
                <p class="task-desc">${esc(t.desc)}</p>
              </div>
            </div>
            ${(t.sampleIn || t.sampleOut) ? `
              <div class="task-io-grid">
                <div class="task-io-box">
                  <div class="task-io-label">Кіріс (Input)</div>
                  <pre>${esc(t.sampleIn || '—')}</pre>
                </div>
                <div class="task-io-box">
                  <div class="task-io-label">Шығыс (Output)</div>
                  <pre>${esc(t.sampleOut || '—')}</pre>
                </div>
              </div>
            ` : ''}
            <div class="task-actions">
              ${t.hint ? `<button class="btn btn-secondary btn-sm" data-toggle-hint="${key}">Көмек</button>` : ''}
              <button class="btn btn-secondary btn-sm" data-toggle-sol="${key}">Шешімін көру</button>
              <button class="btn btn-secondary btn-sm solve-btn ${isSolved ? 'solved' : ''}" data-toggle-done="${key}">
                ${isSolved ? 'Орындалды ✓' : 'Орындадым'}
              </button>
            </div>
            ${t.hint ? `<div class="hint-box hidden" id="hint_${key}"><strong>Кеңес:</strong> ${esc(t.hint)}</div>` : ''}
            <div class="solution-drawer hidden" id="sol_${key}">
              ${renderCodeBlock(t.solution, 'Толық C++ шешімі')}
            </div>
          </div>
        `;
      }).join('')}
    `;

    bindCopyButtons(panel);

    panel.querySelectorAll('[data-filter-lvl]').forEach(btn => {
      btn.addEventListener('click', () => renderPracticeTab(panel, lec, btn.dataset.filterLvl));
    });

    panel.querySelectorAll('[data-toggle-hint]').forEach(btn => {
      btn.addEventListener('click', () => {
        const box = document.getElementById('hint_' + btn.dataset.toggleHint);
        const hidden = box.classList.toggle('hidden');
        btn.textContent = hidden ? 'Көмек' : 'Көмекті жасыру';
      });
    });

    panel.querySelectorAll('[data-toggle-sol]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById('sol_' + btn.dataset.toggleSol);
        const hidden = target.classList.toggle('hidden');
        btn.textContent = hidden ? 'Шешімін көру' : 'Шешімін жасыру';
      });
    });

    panel.querySelectorAll('[data-toggle-done]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleDone;
        const idx = state.solvedTasks.indexOf(id);
        if (idx === -1) {
          state.solvedTasks.push(id);
          showToast('Тапсырма орындалды деп белгіленді!');
        } else {
          state.solvedTasks.splice(idx, 1);
        }
        saveState();
        renderPracticeTab(panel, lec, filterLevel);
      });
    });
  }

  function renderQuizTab(panel, lec) {
    let answered = 0;
    let correct = 0;

    panel.innerHTML = `
      <div class="quiz-score-bar">
        <div>
          <strong>Тест нәтижесі:</strong> <span id="quiz-score-text">0 / ${lec.quiz.length} дұрыс</span>
        </div>
        <button class="btn btn-secondary btn-sm" id="quiz-retry-btn">Қайта тапсыру</button>
      </div>

      <div id="quiz-list">
        ${lec.quiz.map((q, qi) => `
          <div class="quiz-card" data-qi="${qi}">
            <p class="quiz-q">${qi + 1}. ${esc(q.q)}</p>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => `
                <button class="quiz-option" data-oi="${oi}">${String.fromCharCode(65 + oi)}) ${esc(opt)}</button>
              `).join('')}
            </div>
            <div class="quiz-feedback hidden"></div>
          </div>
        `).join('')}
      </div>

      <h2 class="section-heading" style="margin-top:32px">Бақылау сұрақтары (Өзін-өзі тексеру)</h2>
      <div>
        ${lec.controlQuestions.map((qa, i) => `
          <div class="qa-item">
            <button class="qa-trigger" data-qa="${i}">
              <span>${i + 1}. ${esc(qa.q)}</span>
              <span>▾</span>
            </button>
            <div class="qa-answer hidden" id="qa_ans_${i}">${esc(qa.a)}</div>
          </div>
        `).join('')}
      </div>
    `;

    panel.querySelectorAll('.quiz-card').forEach(card => {
      const qi = Number(card.dataset.qi);
      const qData = lec.quiz[qi];
      const opts = card.querySelectorAll('.quiz-option');
      const fb = card.querySelector('.quiz-feedback');

      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          if (card.dataset.locked) return;
          card.dataset.locked = '1';
          answered++;
          const chosen = Number(btn.dataset.oi);
          opts.forEach(b => (b.disabled = true));

          if (chosen === qData.correct) {
            correct++;
            btn.classList.add('correct');
            fb.className = 'quiz-feedback ok';
            fb.textContent = 'Дұрыс! ' + qData.explanation;
          } else {
            btn.classList.add('wrong');
            opts[qData.correct].classList.add('correct');
            fb.className = 'quiz-feedback err';
            fb.textContent = 'Қате. ' + qData.explanation;
          }

          document.getElementById('quiz-score-text').textContent = `${correct} / ${lec.quiz.length} дұрыс (${answered} жауап берілді)`;
          if (answered === lec.quiz.length) {
            state.quizScores[lec.id] = { correct, total: lec.quiz.length };
            saveState();
            if (correct / lec.quiz.length >= 0.7 && !state.completed.includes(lec.id)) {
              state.completed.push(lec.id);
              saveState();
              renderSidebar();
              updateTopbar();
              showToast(`${lec.number}-дәріс сәтті аяқталды!`);
            }
          }
        });
      });
    });

    document.getElementById('quiz-retry-btn').addEventListener('click', () => renderQuizTab(panel, lec));

    panel.querySelectorAll('.qa-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const ans = document.getElementById('qa_ans_' + btn.dataset.qa);
        ans.classList.toggle('hidden');
      });
    });
  }

  // =========================================================
  // Final Exam View (All Lectures Combined)
  // =========================================================
  function openFinalExam() {
    currentView = 'exam';
    currentLectureId = null;
    renderSidebar();
    updateTopbar();
    closeMobileSidebar();

    // Pick 15 diverse questions across all lectures
    const pool = [];
    LECTURES.forEach(l => {
      l.quiz.slice(0, 2).forEach(q => pool.push({ ...q, lecNum: l.number, lecName: l.shortTitle }));
    });
    const examQuestions = pool.slice(0, 15);
    let answered = 0;
    let correct = 0;

    const main = document.getElementById('main-content');
    main.innerHTML = `
      <div class="lecture-header">
        <div class="lecture-eyebrow">ҚОРЫТЫНДЫ БАҚЫЛАУ</div>
        <h1>Барлық курс бойынша қорытынды тест</h1>
        <p class="lecture-summary">2–11 дәрістерді қамтитын ${examQuestions.length} сұрақ. Әр жауаптан кейін лезде түсіндірме беріледі.</p>
      </div>
      <div class="quiz-score-bar">
        <div><strong>Нәтиже:</strong> <span id="exam-score">0 / ${examQuestions.length}</span></div>
        <button class="btn btn-secondary btn-sm" id="exam-restart">Қайта бастау</button>
      </div>
      <div>
        ${examQuestions.map((q, qi) => `
          <div class="quiz-card" data-eqi="${qi}">
            <div style="font-size:11.5px;font-weight:600;color:var(--primary);margin-bottom:4px">${q.lecNum}-дәріс • ${esc(q.lecName)}</div>
            <p class="quiz-q">${qi + 1}. ${esc(q.q)}</p>
            <div class="quiz-options">
              ${q.options.map((opt, oi) => `<button class="quiz-option" data-oi="${oi}">${String.fromCharCode(65 + oi)}) ${esc(opt)}</button>`).join('')}
            </div>
            <div class="quiz-feedback hidden"></div>
          </div>
        `).join('')}
      </div>
    `;

    main.querySelectorAll('.quiz-card').forEach(card => {
      const qi = Number(card.dataset.eqi);
      const qData = examQuestions[qi];
      const opts = card.querySelectorAll('.quiz-option');
      const fb = card.querySelector('.quiz-feedback');
      opts.forEach(btn => {
        btn.addEventListener('click', () => {
          if (card.dataset.locked) return;
          card.dataset.locked = '1';
          answered++;
          const chosen = Number(btn.dataset.oi);
          opts.forEach(b => (b.disabled = true));
          if (chosen === qData.correct) {
            correct++;
            btn.classList.add('correct');
            fb.className = 'quiz-feedback ok';
            fb.textContent = 'Дұрыс! ' + qData.explanation;
          } else {
            btn.classList.add('wrong');
            opts[qData.correct].classList.add('correct');
            fb.className = 'quiz-feedback err';
            fb.textContent = 'Қате. ' + qData.explanation;
          }
          const pct = Math.round((correct / examQuestions.length) * 100);
          document.getElementById('exam-score').textContent = `${correct} / ${examQuestions.length} (${pct}%)`;
        });
      });
    });

    document.getElementById('exam-restart').addEventListener('click', openFinalExam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Copy code helper
  function bindCopyButtons(scope) {
    scope.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(btn.dataset.copyTarget);
        if (!el) return;
        navigator.clipboard.writeText(el.textContent).then(() => {
          showToast('Код көшірілді!');
        }).catch(() => {
          showToast('Көшіру мүмкін болмады');
        });
      });
    });
  }

  // Search across all lectures
  function setupSearch() {
    const input = document.getElementById('search-input');
    const clearBtn = document.getElementById('search-clear');
    const resultsBox = document.getElementById('search-results');

    const runSearch = () => {
      const q = input.value.trim().toLowerCase();
      clearBtn.classList.toggle('hidden', !q);
      if (!q) {
        resultsBox.classList.add('hidden');
        return;
      }
      const matches = [];
      LECTURES.forEach(lec => {
        if (lec.title.toLowerCase().includes(q) || lec.summary.toLowerCase().includes(q) || lec.tags.some(t => t.toLowerCase().includes(q))) {
          matches.push({ lecId: lec.id, lecNum: lec.number, title: lec.title });
        } else {
          lec.theory.forEach(sec => {
            if (sec.title.toLowerCase().includes(q) || (sec.paragraphs || []).some(p => p.toLowerCase().includes(q))) {
              matches.push({ lecId: lec.id, lecNum: lec.number, title: sec.title });
            }
          });
        }
      });

      if (!matches.length) {
        resultsBox.innerHTML = `<div class="search-result-item">Ештеңе табылмады</div>`;
      } else {
        resultsBox.innerHTML = matches.slice(0, 8).map(m => `
          <div class="search-result-item" data-goto="${m.lecId}">
            <div class="search-result-lecture">${m.lecNum}-дәріс</div>
            <div class="search-result-title">${esc(m.title)}</div>
          </div>
        `).join('');
        resultsBox.querySelectorAll('[data-goto]').forEach(item => {
          item.addEventListener('click', () => {
            openLecture(item.dataset.goto);
            input.value = '';
            resultsBox.classList.add('hidden');
            clearBtn.classList.add('hidden');
            closeMobileSidebar();
          });
        });
      }
      resultsBox.classList.remove('hidden');
    };

    input.addEventListener('input', runSearch);
    clearBtn.addEventListener('click', () => {
      input.value = '';
      resultsBox.classList.add('hidden');
      clearBtn.classList.add('hidden');
    });
  }

  // Mobile sidebar controls
  function openMobileSidebar() {
    document.getElementById('sidebar').classList.add('open');
    document.getElementById('sidebar-overlay').classList.add('open');
  }
  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebar-overlay').classList.remove('open');
  }

  // Init
  function init() {
    applyTheme(state.theme || 'light');
    setupSearch();

    document.getElementById('brand-home').addEventListener('click', () => {
      renderHome();
      closeMobileSidebar();
    });
    document.getElementById('final-exam-btn').addEventListener('click', openFinalExam);

    document.getElementById('theme-toggle-btn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme(state.theme);
    });

    document.getElementById('mark-complete-btn').addEventListener('click', () => {
      if (!currentLectureId) return;
      const idx = state.completed.indexOf(currentLectureId);
      if (idx === -1) {
        state.completed.push(currentLectureId);
        showToast('Дәріс аяқталды деп белгіленді!');
      } else {
        state.completed.splice(idx, 1);
        showToast('Белгі алынып тасталды');
      }
      saveState();
      renderSidebar();
      updateTopbar();
    });

    document.getElementById('reset-progress-btn').addEventListener('click', () => {
      state.completed = [];
      state.quizScores = {};
      state.solvedTasks = [];
      saveState();
      renderSidebar();
      if (currentView === 'home') renderHome();
      else updateTopbar();
      showToast('Прогресс тазаланды');
    });

    document.getElementById('open-sidebar-btn').addEventListener('click', openMobileSidebar);
    document.getElementById('close-sidebar-btn').addEventListener('click', closeMobileSidebar);
    document.getElementById('sidebar-overlay').addEventListener('click', closeMobileSidebar);

    renderHome();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
