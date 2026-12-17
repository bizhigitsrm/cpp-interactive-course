/* =========================================================
   Интерактивті зертханалар (2–11 дәрістер)
   ========================================================= */

window.COURSE_LABS = {
  // 2-дәріс: Бүтін vs Бөлшек бөлу және % операторы
  lab2(container) {
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: int / double бөлу және % қалдық</h2>
            <p>a және b мәндерін өзгертіп, C++ тіліндегі бүтін бөлу, бөлшек бөлу және минут конвертерін тікелей бақылаңыз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <div class="lab-field">
            <label>int a =</label>
            <input type="number" id="lab2-a" value="7" style="width:90px" />
          </div>
          <div class="lab-field">
            <label>int b =</label>
            <input type="number" id="lab2-b" value="2" style="width:90px" />
          </div>
          <div class="lab-field">
            <label>totalMinutes =</label>
            <input type="number" id="lab2-min" value="135" min="0" style="width:110px" />
          </div>
        </div>
        <div id="lab2-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      const a = parseInt(document.getElementById('lab2-a').value, 10) || 0;
      const b = parseInt(document.getElementById('lab2-b').value, 10) || 0;
      const mins = Math.max(0, parseInt(document.getElementById('lab2-min').value, 10) || 0);
      const stage = document.getElementById('lab2-stage');

      if (b === 0) {
        stage.innerHTML = `<div class="callout callout-danger"><span class="callout-title">Орындалу қатесі!</span>b = 0 болғанда нөлге бөлуге болмайды (Division by zero).</div>`;
        return;
      }
      const intDiv = Math.trunc(a / b);
      const dblDiv = (a / b).toFixed(2);
      const modRes = a % b;
      const h = Math.floor(mins / 60);
      const m = mins % 60;

      stage.innerHTML = `
        <div class="mem-boxes" style="margin-bottom:18px">
          <div class="mem-box highlight">
            <div class="mem-name">a / b (int / int)</div>
            <div class="mem-val">${intDiv}</div>
            <div class="mem-addr">Бөлшек бөлігі тасталады</div>
          </div>
          <div class="mem-box success">
            <div class="mem-name">a / (double)b</div>
            <div class="mem-val">${dblDiv}</div>
            <div class="mem-addr">Нақты бөлшек нәтиже</div>
          </div>
          <div class="mem-box">
            <div class="mem-name">a % b (қалдық)</div>
            <div class="mem-val">${modRes}</div>
            <div class="mem-addr">${a} = ${intDiv} × ${b} + (${modRes})</div>
          </div>
        </div>
        <div class="callout callout-info" style="margin:0">
          <span class="callout-title">Минут конвертері (${mins} минут):</span>
          <code>totalMinutes / 60</code> = <strong>${h} сағат</strong>, <code>totalMinutes % 60</code> = <strong>${m} минут</strong>.
        </div>
      `;
    };

    ['lab2-a', 'lab2-b', 'lab2-min'].forEach(id => {
      document.getElementById(id).addEventListener('input', render);
    });
    render();
  },

  // 3-дәріс: if / else if және switch (fall-through) трассировщигі
  lab3(container) {
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: if / else if және switch трассировкасы</h2>
            <p>Балды жылжытып қай тармақ орындалатынын көріңіз және switch ішінде break өшірілгенде fall-through қалай жұмыс істейтінін тексеріңіз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <div class="lab-field">
            <label>score (0–100): <strong id="lab3-score-val">82</strong></label>
            <input type="range" id="lab3-score" min="0" max="100" value="82" style="width:180px" />
          </div>
          <div class="lab-field">
            <label>switch(n) мәні:</label>
            <select id="lab3-sw">
              <option value="1">1</option>
              <option value="2" selected>2</option>
              <option value="3">3</option>
              <option value="9">9 (default)</option>
            </select>
          </div>
          <div class="lab-field">
            <label>break операторы:</label>
            <select id="lab3-brk">
              <option value="yes" selected>Бар (қалыпты)</option>
              <option value="no">Жоқ (fall-through!)</option>
            </select>
          </div>
        </div>
        <div id="lab3-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      const score = parseInt(document.getElementById('lab3-score').value, 10);
      document.getElementById('lab3-score-val').textContent = score;
      const sw = parseInt(document.getElementById('lab3-sw').value, 10);
      const hasBreak = document.getElementById('lab3-brk').value === 'yes';

      const activeIf = score >= 90 ? 0 : score >= 75 ? 1 : score >= 50 ? 2 : 3;
      const ifBranches = [
        'if (score >= 90) { cout << "A"; }',
        'else if (score >= 75) { cout << "B"; }',
        'else if (score >= 50) { cout << "C"; }',
        'else { cout << "F"; }'
      ];

      const swLabels = [
        { k: 1, txt: 'case 1: cout << "Бір ";' },
        { k: 2, txt: 'case 2: cout << "Екі ";' },
        { k: 3, txt: 'case 3: cout << "Үш ";' },
        { k: 0, txt: 'default: cout << "Басқа";' }
      ];

      let swOut = [];
      let matchedIdx = sw >= 1 && sw <= 3 ? sw - 1 : 3;
      let hitIndices = [];
      if (hasBreak) {
        hitIndices = [matchedIdx];
      } else {
        for (let i = matchedIdx; i < swLabels.length; i++) hitIndices.push(i);
      }
      const words = ['Бір ', 'Екі ', 'Үш ', 'Басқа'];
      swOut = hitIndices.map(i => words[i]).join('');

      document.getElementById('lab3-stage').innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:18px">
          <div>
            <h3 style="margin-top:0">else if тізбегі (score = ${score})</h3>
            ${ifBranches.map((b, i) => `<div class="branch-line ${i === activeIf ? 'active-branch' : ''}">${b}</div>`).join('')}
          </div>
          <div>
            <h3 style="margin-top:0">switch(${sw}) ${hasBreak ? '(break бар)' : '(break ЖОҚ!)'}</h3>
            ${swLabels.map((item, i) => {
              const cls = i === matchedIdx ? 'active-branch' : (hitIndices.includes(i) ? 'fallthrough-branch' : '');
              return `<div class="branch-line ${cls}">${item.txt}${hasBreak && i < 3 ? ' break;' : ''}</div>`;
            }).join('')}
            <div class="callout ${hasBreak ? 'callout-tip' : 'callout-warn'}" style="margin-top:10px;margin-bottom:0">
              <strong>Экрандағы нәтиже:</strong> <code>${swOut}</code>
            </div>
          </div>
        </div>
      `;
    };

    ['lab3-score', 'lab3-sw', 'lab3-brk'].forEach(id => {
      document.getElementById(id).addEventListener('input', render);
    });
    render();
  },

  // 4-дәріс: Цикл қадамдық визуализаторы
  lab4(container) {
    let stepIdx = 0;
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: for циклі және break / continue</h2>
            <p>Циклдің әр итерациясын қадаммен орындап, i санауышы мен sum жинақтаушысының өзгеруін көріңіз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <div class="lab-field">
            <label>n мәні (3–8):</label>
            <input type="number" id="lab4-n" value="6" min="3" max="8" style="width:80px" />
          </div>
          <div class="lab-field">
            <label>Режим:</label>
            <select id="lab4-mode">
              <option value="normal">Қалыпты қосынды (sum += i)</option>
              <option value="continue">continue (тақ сандарды өткізу)</option>
              <option value="break">break (i == 4 болғанда тоқтау)</option>
            </select>
          </div>
          <button class="btn btn-primary btn-sm" id="lab4-next">Келесі қадам →</button>
          <button class="btn btn-secondary btn-sm" id="lab4-reset">Басынан</button>
        </div>
        <div id="lab4-stage" class="lab-stage"></div>
      </div>
    `;

    const buildSteps = () => {
      const n = Math.min(8, Math.max(3, parseInt(document.getElementById('lab4-n').value, 10) || 6));
      const mode = document.getElementById('lab4-mode').value;
      const steps = [{ i: 1, sum: 0, note: 'Бастапқы күй: sum = 0, i = 1', status: 'init' }];
      let sum = 0;
      for (let i = 1; i <= n; i++) {
        if (mode === 'continue' && i % 2 !== 0) {
          steps.push({ i, sum, note: `i = ${i} (тақ) → continue: итерация өткізілді!`, status: 'skip' });
          continue;
        }
        if (mode === 'break' && i === 4) {
          steps.push({ i, sum, note: `i = ${i} → break: цикл толық тоқтады!`, status: 'stop' });
          break;
        }
        sum += i;
        steps.push({ i, sum, note: `i = ${i}: sum = sum + ${i} → ${sum}`, status: 'add' });
      }
      return steps;
    };

    const render = () => {
      const steps = buildSteps();
      if (stepIdx >= steps.length) stepIdx = steps.length - 1;
      const cur = steps[stepIdx];
      document.getElementById('lab4-stage').innerHTML = `
        <div class="mem-boxes" style="margin-bottom:16px">
          <div class="mem-box highlight"><div class="mem-name">Қадам</div><div class="mem-val">${stepIdx} / ${steps.length - 1}</div></div>
          <div class="mem-box"><div class="mem-name">int i</div><div class="mem-val">${cur.i}</div></div>
          <div class="mem-box success"><div class="mem-name">int sum</div><div class="mem-val">${cur.sum}</div></div>
        </div>
        <div class="callout ${cur.status === 'stop' ? 'callout-danger' : cur.status === 'skip' ? 'callout-warn' : 'callout-info'}" style="margin:0">
          <strong>Орындалған әрекет:</strong> ${cur.note}
        </div>
      `;
    };

    document.getElementById('lab4-next').addEventListener('click', () => {
      const steps = buildSteps();
      if (stepIdx < steps.length - 1) stepIdx++;
      render();
    });
    document.getElementById('lab4-reset').addEventListener('click', () => { stepIdx = 0; render(); });
    ['lab4-n', 'lab4-mode'].forEach(id => {
      document.getElementById(id).addEventListener('change', () => { stepIdx = 0; render(); });
    });
    render();
  },

  // 5-дәріс: 1D Массив визуализаторы
  lab5(container) {
    let arr = [14, -5, 28, 7, 32, 10];
    let highlight = [];
    let msg = 'Төмендегі алгоритмдердің бірін таңдаңыз.';

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: 1D Массив алгоритмдері</h2>
            <p>Массив элементтеріне min/max, жұп сандар, терістерді 0-ге ауыстыру және swap арқылы кері бұру амалдарын орындаңыз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <button class="btn btn-primary btn-sm" id="lab5-minmax">Min & Max</button>
          <button class="btn btn-secondary btn-sm" id="lab5-even">Жұп сандар</button>
          <button class="btn btn-secondary btn-sm" id="lab5-rev">Кері бұру (swap)</button>
          <button class="btn btn-secondary btn-sm" id="lab5-zero">Терістерді 0-ге</button>
          <button class="btn btn-secondary btn-sm" id="lab5-rand">Кездейсоқ толтыру</button>
        </div>
        <div id="lab5-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      const sum = arr.reduce((a, b) => a + b, 0);
      const avg = (sum / arr.length).toFixed(2);
      document.getElementById('lab5-stage').innerHTML = `
        <div class="array-strip" style="margin-bottom:16px">
          ${arr.map((v, i) => `
            <div class="array-cell ${highlight.includes(i) ? 'accent' : ''}">
              <div class="array-idx">a[${i}]</div>
              <div class="array-val">${v}</div>
            </div>
          `).join('')}
        </div>
        <div class="callout callout-info" style="margin:0">
          <strong>Нәтиже:</strong> ${msg} | <strong>Қосынды:</strong> ${sum}, <strong>Орташа мән:</strong> ${avg}
        </div>
      `;
    };

    document.getElementById('lab5-minmax').addEventListener('click', () => {
      let minI = 0, maxI = 0;
      arr.forEach((v, i) => { if (v < arr[minI]) minI = i; if (v > arr[maxI]) maxI = i; });
      highlight = [minI, maxI];
      msg = `Минимум: a[${minI}] = ${arr[minI]}, Максимум: a[${maxI}] = ${arr[maxI]}`;
      render();
    });
    document.getElementById('lab5-even').addEventListener('click', () => {
      highlight = arr.map((v, i) => (v % 2 === 0 ? i : -1)).filter(i => i !== -1);
      msg = `Жұп элементтер саны: ${highlight.length}`;
      render();
    });
    document.getElementById('lab5-rev').addEventListener('click', () => {
      arr.reverse();
      highlight = arr.map((_, i) => i);
      msg = 'Массив N / 2 swap қадамымен кері бұрылды!';
      render();
    });
    document.getElementById('lab5-zero').addEventListener('click', () => {
      highlight = [];
      arr = arr.map((v, i) => { if (v < 0) { highlight.push(i); return 0; } return v; });
      msg = 'Барлық теріс элементтер 0-ге ауыстырылды.';
      render();
    });
    document.getElementById('lab5-rand').addEventListener('click', () => {
      arr = Array.from({ length: 6 }, () => Math.floor(Math.random() * 60) - 15);
      highlight = [];
      msg = 'Массив кездейсоқ сандармен жаңартылды.';
      render();
    });
    render();
  },

  // 6-дәріс: 2D Матрица визуализаторы
  lab6(container) {
    let mat = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ];
    let mode = 'main';

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: 3×3 Матрица визуализаторы</h2>
            <p>Негізгі диагональ (i == j), қосалқы диагональ (i + j == N - 1), жол қосындылары және транспонирлеуді бақылаңыз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <button class="btn btn-primary btn-sm" data-m="main">Негізгі диагональ</button>
          <button class="btn btn-secondary btn-sm" data-m="sec">Қосалқы диагональ</button>
          <button class="btn btn-secondary btn-sm" data-m="rows">Әр жол қосындысы</button>
          <button class="btn btn-secondary btn-sm" id="lab6-transpose">Транспонирлеу (b[j][i]=a[i][j])</button>
        </div>
        <div id="lab6-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      const N = 3;
      let info = '';
      if (mode === 'main') {
        const s = mat[0][0] + mat[1][1] + mat[2][2];
        info = `Негізгі диагональ (i == j): a[0][0] + a[1][1] + a[2][2] = <strong>${s}</strong>`;
      } else if (mode === 'sec') {
        const s = mat[0][2] + mat[1][1] + mat[2][0];
        info = `Қосалқы диагональ (i + j == 2): a[0][2] + a[1][1] + a[2][0] = <strong>${s}</strong>`;
      } else {
        const sums = mat.map((r, i) => `${i}-жол: ${r.reduce((a, b) => a + b, 0)}`).join(' | ');
        info = `Жолдар қосындысы: <strong>${sums}</strong>`;
      }

      let cellsHtml = '';
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          let cls = '';
          if (mode === 'main' && i === j) cls = 'accent';
          if (mode === 'sec' && i + j === N - 1) cls = 'warn';
          if (mode === 'rows') cls = 'active';
          cellsHtml += `
            <div class="array-cell ${cls}" style="width:76px">
              <div class="array-idx">a[${i}][${j}]</div>
              <div class="array-val">${mat[i][j]}</div>
            </div>
          `;
        }
      }

      document.getElementById('lab6-stage').innerHTML = `
        <div class="matrix-grid" style="grid-template-columns:repeat(3, 76px);margin-bottom:16px">
          ${cellsHtml}
        </div>
        <div class="callout callout-info" style="margin:0">${info}</div>
      `;
    };

    container.querySelectorAll('[data-m]').forEach(btn => {
      btn.addEventListener('click', () => { mode = btn.dataset.m; render(); });
    });
    document.getElementById('lab6-transpose').addEventListener('click', () => {
      const next = [[0,0,0],[0,0,0],[0,0,0]];
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++)
          next[j][i] = mat[i][j];
      mat = next;
      render();
    });
    render();
  },

  // 7-дәріс: std::string зертханасы
  lab7(container) {
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: std::string индекстері және әдістері</h2>
            <p>Кез келген сөз енгізіп, оның индекстерін, substr() және find() нәтижесін тікелей көріңіз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <div class="lab-field">
            <label>string text =</label>
            <input type="text" id="lab7-text" value="Programming" maxlength="16" style="width:170px" />
          </div>
          <div class="lab-field">
            <label>substr pos:</label>
            <input type="number" id="lab7-pos" value="0" min="0" style="width:70px" />
          </div>
          <div class="lab-field">
            <label>count:</label>
            <input type="number" id="lab7-cnt" value="7" min="0" style="width:70px" />
          </div>
          <div class="lab-field">
            <label>find(sub):</label>
            <input type="text" id="lab7-find" value="gram" style="width:110px" />
          </div>
        </div>
        <div id="lab7-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      const s = document.getElementById('lab7-text').value;
      const pos = Math.max(0, parseInt(document.getElementById('lab7-pos').value, 10) || 0);
      const cnt = Math.max(0, parseInt(document.getElementById('lab7-cnt').value, 10) || 0);
      const f = document.getElementById('lab7-find').value;
      const sub = s.substring(pos, pos + cnt);
      const fIdx = f ? s.indexOf(f) : -1;

      document.getElementById('lab7-stage').innerHTML = `
        <div class="array-strip" style="margin-bottom:16px">
          ${Array.from(s).map((ch, i) => {
            const inSub = i >= pos && i < pos + cnt;
            return `<div class="array-cell ${inSub ? 'active' : ''}" style="width:52px">
              <div class="array-idx">[${i}]</div>
              <div class="array-val">${ch === ' ' ? '␣' : ch}</div>
            </div>`;
          }).join('')}
        </div>
        <div class="mem-boxes">
          <div class="mem-box"><div class="mem-name">length()</div><div class="mem-val">${s.length}</div></div>
          <div class="mem-box highlight"><div class="mem-name">substr(${pos}, ${cnt})</div><div class="mem-val">"${sub}"</div></div>
          <div class="mem-box ${fIdx !== -1 ? 'success' : 'danger'}"><div class="mem-name">find("${f}")</div><div class="mem-val">${fIdx !== -1 ? fIdx : 'npos'}</div></div>
        </div>
      `;
    };

    ['lab7-text', 'lab7-pos', 'lab7-cnt', 'lab7-find'].forEach(id => {
      document.getElementById(id).addEventListener('input', render);
    });
    render();
  },

  // 8-дәріс: Мән бойынша (int x) vs Сілтеме бойынша (int& x)
  lab8(container) {
    let mainX = 5;
    let copyVal = null;
    let lastNote = 'Функцияны шақырып, main() ішіндегі x айнымалысы қалай өзгеретінін бақылаңыз.';

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: Мән (int x) vs Сілтеме (int& x)</h2>
            <p>Бірдей +1 амалының көшірмеге және сілтемеге қалай әсер ететінін салыстырыңыз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <button class="btn btn-secondary btn-sm" id="lab8-val">addOneByValue(x) шақыру</button>
          <button class="btn btn-primary btn-sm" id="lab8-ref">addOneByRef(x) шақыру (int&)</button>
          <button class="btn btn-secondary btn-sm" id="lab8-reset">x = 5 (Қайта бастау)</button>
        </div>
        <div id="lab8-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      document.getElementById('lab8-stage').innerHTML = `
        <div class="mem-boxes" style="margin-bottom:16px">
          <div class="mem-box highlight">
            <div class="mem-addr">main() жады</div>
            <div class="mem-name">int x</div>
            <div class="mem-val">${mainX}</div>
          </div>
          ${copyVal !== null ? `
            <div class="mem-box">
              <div class="mem-addr">Функция көшірмесі (жойылады)</div>
              <div class="mem-name">int number</div>
              <div class="mem-val">${copyVal}</div>
            </div>
          ` : ''}
        </div>
        <div class="callout callout-info" style="margin:0">${lastNote}</div>
      `;
    };

    document.getElementById('lab8-val').addEventListener('click', () => {
      copyVal = mainX + 1;
      lastNote = `<strong>Мән бойынша беру:</strong> Функция ішінде көшірме <code>number = ${copyVal}</code> болды, бірақ <code>main()</code> ішіндегі <code>x</code> бұрынғыдай <strong>${mainX}</strong> болып қалды!`;
      render();
    });
    document.getElementById('lab8-ref').addEventListener('click', () => {
      copyVal = null;
      mainX += 1;
      lastNote = `<strong>Сілтеме бойынша беру (int&):</strong> Параметр тікелей <code>x</code>-пен байланысып, бастапқы <code>x</code> мәнін <strong>${mainX}</strong> етіп өзгертті!`;
      render();
    });
    document.getElementById('lab8-reset').addEventListener('click', () => {
      mainX = 5; copyVal = null; lastNote = 'x = 5 күйіне қайтарылды.'; render();
    });
    render();
  },

  // 9-дәріс: Рекурсия Call Stack (LIFO) визуализаторы
  lab9(container) {
    let step = 0;
    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: Қоңырау стегі (Call Stack — LIFO)</h2>
            <p>sumToN(n) рекурсиясының стекке қалай жиналып (push), базалық жағдайдан кейін қалай кері оралатынын (pop) қадаммен көріңіз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <div class="lab-field">
            <label>sumToN(n) үшін n (2–5):</label>
            <input type="number" id="lab9-n" value="3" min="2" max="5" style="width:80px" />
          </div>
          <button class="btn btn-primary btn-sm" id="lab9-next">Келесі қадам →</button>
          <button class="btn btn-secondary btn-sm" id="lab9-reset">Басынан</button>
        </div>
        <div id="lab9-stage" class="lab-stage"></div>
      </div>
    `;

    const buildTimeline = (n) => {
      const timeline = [];
      let frames = [];
      for (let k = n; k >= 1; k--) {
        frames = [...frames, { label: `sumToN(${k})`, wait: `${k} + sumToN(${k - 1})`, state: 'wait' }];
        timeline.push({ frames: frames.map(f => ({ ...f })), note: `Стекке sumToN(${k}) қосылды (күтіп тұр)` });
      }
      frames = [...frames, { label: 'sumToN(0)', wait: 'return 0;', state: 'base' }];
      timeline.push({ frames: frames.map(f => ({ ...f })), note: 'Базалық жағдай: sumToN(0) → 0 қайтарады!' });

      let acc = 0;
      frames = frames.slice(0, -1);
      for (let k = 1; k <= n; k++) {
        const res = k + acc;
        const top = frames[frames.length - 1];
        const snapshot = frames.map((f, idx) => idx === frames.length - 1 ? { ...f, wait: `${k} + ${acc} = ${res}`, state: 'popping' } : { ...f });
        timeline.push({ frames: snapshot, note: `${top.label} стектен шығып, ${res} мәнін қайтарады` });
        acc = res;
        frames = frames.slice(0, -1);
      }
      timeline.push({ frames: [], note: `Аяқталды! Соңғы нәтиже: sumToN(${n}) = ${acc}` });
      return timeline;
    };

    const render = () => {
      const n = Math.min(5, Math.max(2, parseInt(document.getElementById('lab9-n').value, 10) || 3));
      const tl = buildTimeline(n);
      if (step >= tl.length) step = tl.length - 1;
      const cur = tl[step];
      document.getElementById('lab9-stage').innerHTML = `
        <div style="margin-bottom:14px;font-size:13px;color:var(--text-muted)">Қадам ${step + 1} / ${tl.length}</div>
        <div class="stack-frames" style="margin-bottom:16px">
          ${cur.frames.length ? cur.frames.map(f => `
            <div class="stack-frame ${f.state}">
              <strong>${f.label}</strong>
              <span>${f.wait}</span>
            </div>
          `).join('') : '<div class="callout callout-tip" style="margin:0">Стек босады — барлық шақыру сәтті аяқталды!</div>'}
        </div>
        <div class="callout callout-info" style="margin:0">${cur.note}</div>
      `;
    };

    document.getElementById('lab9-next').addEventListener('click', () => {
      const n = Math.min(5, Math.max(2, parseInt(document.getElementById('lab9-n').value, 10) || 3));
      const tl = buildTimeline(n);
      if (step < tl.length - 1) step++;
      render();
    });
    document.getElementById('lab9-reset').addEventListener('click', () => { step = 0; render(); });
    document.getElementById('lab9-n').addEventListener('change', () => { step = 0; render(); });
    render();
  },

  // 10-дәріс: Көрсеткіштер мен жады адрестері
  lab10(container) {
    let number = 10;
    let isNull = false;
    let msg = 'ptr көрсеткіші number айнымалысының 0x61ff08 адресін сақтап тұр.';

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: Көрсеткіштер (&, *, nullptr)</h2>
            <p>*ptr арқылы бастапқы айнымалыны өзгертіңіз және nullptr кезінде дереференстеу неге қауіпті екенін тексеріңіз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <button class="btn btn-primary btn-sm" id="lab10-mut">*ptr = 25 (Өзгерту)</button>
          <button class="btn btn-secondary btn-sm" id="lab10-inc">(*ptr)++</button>
          <button class="btn btn-secondary btn-sm" id="lab10-null">ptr = nullptr</button>
          <button class="btn btn-secondary btn-sm" id="lab10-bind">ptr = &number</button>
        </div>
        <div id="lab10-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      document.getElementById('lab10-stage').innerHTML = `
        <div class="mem-boxes" style="margin-bottom:16px">
          <div class="mem-box highlight">
            <div class="mem-addr">Адрес: 0x61ff08</div>
            <div class="mem-name">int number</div>
            <div class="mem-val">${number}</div>
          </div>
          <div style="font-size:24px;font-weight:700;color:var(--primary)">${isNull ? '✕' : '←'}</div>
          <div class="mem-box ${isNull ? 'danger' : 'success'}">
            <div class="mem-addr">Адрес: 0x61ff04</div>
            <div class="mem-name">int* ptr</div>
            <div class="mem-val" style="font-size:16px">${isNull ? 'nullptr' : '0x61ff08'}</div>
          </div>
        </div>
        <div class="callout ${isNull ? 'callout-danger' : 'callout-info'}" style="margin:0">${msg}</div>
      `;
    };

    document.getElementById('lab10-mut').addEventListener('click', () => {
      if (isNull) {
        msg = '<strong>ҚАУІПТІ ӘРЕКЕТ!</strong> ptr == nullptr болғандықтан <code>*ptr = 25</code> бағдарламаны құлатады. Алдымен <code>if (ptr != nullptr)</code> тексеріңіз!';
      } else {
        number = 25;
        msg = '<code>*ptr = 25;</code> орындалды → 0x61ff08 адресіндегі <code>number</code> мәні 25 болды!';
      }
      render();
    });
    document.getElementById('lab10-inc').addEventListener('click', () => {
      if (isNull) {
        msg = '<strong>ҚАУІП!</strong> nullptr көрсеткішін ашуға (дереференстеуге) болмайды.';
      } else {
        number++;
        msg = `<code>(*ptr)++</code> орындалды → <code>number</code> енді ${number}.`;
      }
      render();
    });
    document.getElementById('lab10-null').addEventListener('click', () => {
      isNull = true;
      msg = '<code>ptr = nullptr;</code> — көрсеткіш бос күйге қойылды (ешбір айнымалыны нұсқап тұрған жоқ).';
      render();
    });
    document.getElementById('lab10-bind').addEventListener('click', () => {
      isNull = false;
      msg = '<code>ptr = &number;</code> — көрсеткіш қайтадан 0x61ff08 адресіне байланды.';
      render();
    });
    render();
  },

  // 11-дәріс: Динамикалық жад (Stack vs Heap, Leak & Dangling Pointer)
  lab11(container) {
    let ptrState = 'null'; // null | valid | dangling
    let heapBlocks = [];
    let nextAddr = 0x2000;
    let msg = 'Қауіпсіз үлгіні (new → қолдану → delete → nullptr) орындап көріңіз немесе memory leak қалай туындайтынын байқаңыз.';

    container.innerHTML = `
      <div class="lab-card">
        <div class="lab-header">
          <div>
            <h2>Интерактивті зертхана: Stack vs Heap (new / delete)</h2>
            <p>Динамикалық жад бөлу, босату, жадтың ағуы (memory leak) және ілулі көрсеткіш (dangling pointer) жағдайларын модельдеңіз.</p>
          </div>
        </div>
        <div class="lab-controls">
          <button class="btn btn-primary btn-sm" id="lab11-new">ptr = new int(25);</button>
          <button class="btn btn-secondary btn-sm" id="lab11-del">delete ptr;</button>
          <button class="btn btn-secondary btn-sm" id="lab11-null">ptr = nullptr;</button>
          <button class="btn btn-secondary btn-sm" id="lab11-reset">Тазалау</button>
        </div>
        <div id="lab11-stage" class="lab-stage"></div>
      </div>
    `;

    const render = () => {
      const currentBlock = heapBlocks.find(b => b.owned);
      const leakedCount = heapBlocks.filter(b => b.leaked).length;
      const ptrText = ptrState === 'null' ? 'nullptr' : (currentBlock ? currentBlock.addr : '0x2000 (БОСАТЫЛҒАН!)');

      document.getElementById('lab11-stage').innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;margin-bottom:16px">
          <div>
            <div style="font-size:12px;font-weight:700;margin-bottom:8px;color:var(--text-muted)">STACK (Көрсеткіш)</div>
            <div class="mem-box ${ptrState === 'dangling' ? 'danger' : ptrState === 'valid' ? 'success' : ''}">
              <div class="mem-name">int* ptr</div>
              <div class="mem-val" style="font-size:15px">${ptrText}</div>
              <div class="mem-addr">${ptrState === 'dangling' ? '⚠ Ілулі көрсеткіш (Dangling!)' : ptrState === 'valid' ? 'Жарамды адрес' : 'Қауіпсіз бос күй'}</div>
            </div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;margin-bottom:8px;color:var(--text-muted)">HEAP (Динамикалық жад)</div>
            <div class="mem-boxes">
              ${heapBlocks.length ? heapBlocks.map(b => `
                <div class="mem-box ${b.leaked ? 'danger' : 'highlight'}" style="min-width:110px">
                  <div class="mem-addr">${b.addr}</div>
                  <div class="mem-val">${b.val}</div>
                  <div class="mem-addr">${b.leaked ? '⚠ MEMORY LEAK!' : 'Белсенді'}</div>
                </div>
              `).join('') : '<div style="font-size:13px;color:var(--text-muted)">Heap бос (барлық жад босатылған)</div>'}
            </div>
          </div>
        </div>
        <div class="callout ${leakedCount > 0 || ptrState === 'dangling' ? 'callout-danger' : 'callout-info'}" style="margin:0">${msg}</div>
      `;
    };

    document.getElementById('lab11-new').addEventListener('click', () => {
      const prev = heapBlocks.find(b => b.owned);
      if (prev) {
        prev.owned = false;
        prev.leaked = true;
        msg = '<strong>ЖАДТЫҢ АҒУЫ (Memory Leak)!</strong> Ескі жадты delete жасамай, ptr-ге жаңа адрес бердіңіз. Бұрынғы блоктың адресі жоғалды!';
      } else {
        msg = '<code>new int(25)</code> Heap-тен жаңа жад бөліп, адресін <code>ptr</code>-ге сақтады.';
      }
      const addr = '0x' + nextAddr.toString(16);
      nextAddr += 4;
      heapBlocks.push({ addr, val: 25, owned: true, leaked: false });
      ptrState = 'valid';
      render();
    });
    document.getElementById('lab11-del').addEventListener('click', () => {
      if (ptrState === 'valid') {
        heapBlocks = heapBlocks.filter(b => !b.owned);
        ptrState = 'dangling';
        msg = '<code>delete ptr;</code> Heap-тегі жадты босатты, бірақ <code>ptr</code> ішінде ескі адрес қалды (Ілулі көрсеткіш). Енді <code>ptr = nullptr;</code> басыңыз!';
      } else if (ptrState === 'dangling') {
        msg = '<strong>DOUBLE DELETE ҚАТЕСІ!</strong> Бір жадты екі рет босатуға болмайды!';
      } else {
        msg = '<code>delete nullptr;</code> ештеңе істемейді (қауіпсіз).';
      }
      render();
    });
    document.getElementById('lab11-null').addEventListener('click', () => {
      if (ptrState === 'valid') {
        const prev = heapBlocks.find(b => b.owned);
        if (prev) { prev.owned = false; prev.leaked = true; }
        ptrState = 'null';
        msg = '<strong>Memory Leak!</strong> delete жасамай ptr = nullptr қойғандықтан Heap-тегі жад босатылмай қалды.';
      } else {
        ptrState = 'null';
        msg = '<code>ptr = nullptr;</code> — көрсеткіш қауіпсіз бос күйге қойылды!';
      }
      render();
    });
    document.getElementById('lab11-reset').addEventListener('click', () => {
      ptrState = 'null'; heapBlocks = []; nextAddr = 0x2000;
      msg = 'Симулятор тазаланды.'; render();
    });
    render();
  }
};
