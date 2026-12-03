// DevTask HUB — Shared Live Code Reader & Step-by-Step Execution Studio
// Supports Core Java (Backend) & JavaScript (Frontend)
(function (global) {
  'use strict';

  function injectStyles() {
    if (document.getElementById('cfs-styles')) return;
    const style = document.createElement('style');
    style.id = 'cfs-styles';
    style.textContent = `
      .cfs-wrap { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #0b1120; border: 1px solid #1e293b; border-radius: 18px; overflow: hidden; box-shadow: 0 20px 45px rgba(0,0,0,0.45); margin: 24px 0; color: #f1f5f9; }
      .cfs-wrap *, .cfs-wrap *::before, .cfs-wrap *::after { box-sizing: border-box; }
      .cfs-mono { font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace; }
      .cfs-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 14px 18px; background: #070b14; border-bottom: 1px solid #1e293b; }
      .cfs-title-group { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .cfs-lang-badge { font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; padding: 4px 10px; border-radius: 9999px; border: 1px solid; }
      .cfs-title { font-size: 14px; font-weight: 800; color: #ffffff; margin: 0; }
      .cfs-controls { display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex-wrap: wrap; margin-left: auto; }
      .cfs-btn { font-size: 11px; font-weight: 700; padding: 6px 11px; border-radius: 10px; border: 1px solid #334155; background: #1e293b; color: #e2e8f0; cursor: pointer; transition: 0.15s; display: inline-flex; align-items: center; gap: 5px; }
      .cfs-btn:hover { background: #334155; color: #fff; }
      .cfs-btn-copy.copied { background: rgba(16,185,129,0.2); border-color: rgba(16,185,129,0.55); color: #4ade80; }
      .cfs-btn-copy.copied:hover { background: rgba(16,185,129,0.25); color: #6ee7b7; }
      .cfs-btn-play { background: linear-gradient(135deg, #7f1d1d, #991b1b); border: 1px solid #dc2626; color: #fecaca; font-weight: 700; border-radius: 12px; padding: 6px 14px; margin-left: auto; flex-shrink: 0; box-shadow: 0 0 14px rgba(153,27,27,0.35); }
      .cfs-btn-play:hover { background: linear-gradient(135deg, #991b1b, #b91c1c); color: #ffffff; border-color: #ef4444; }
      .cfs-btn-play.playing { background: #450a0a; border-color: #ef4444; color: #fca5a5; }
      .cfs-select { font-size: 11px; font-weight: 700; padding: 5px 8px; border-radius: 10px; border: 1px solid #334155; background: #0f172a; color: #cbd5e1; cursor: pointer; outline: none; }
      .cfs-tabs { display: flex; flex-wrap: wrap; gap: 6px; padding: 10px 18px; background: #0d1424; border-bottom: 1px solid #1e293b; }
      .cfs-tab { font-size: 11px; font-weight: 700; padding: 6px 12px; border-radius: 10px; border: 1px solid #1e293b; background: #0f172a; color: #94a3b8; cursor: pointer; transition: 0.15s; }
      .cfs-tab:hover { color: #f8fafc; border-color: #334155; }
      .cfs-tab.active { background: rgba(245,158,11,0.18); border-color: rgba(245,158,11,0.5); color: #fcd34d; }
      .cfs-flowbar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 9px 18px; background: #0f172a; border-bottom: 1px solid #1e293b; }
      .cfs-dot { width: 6px; height: 6px; border-radius: 9999px; display: inline-block; }
      .cfs-status { display: flex; align-items: center; gap: 8px; font-size: 11px; flex-wrap: wrap; }
      .cfs-step-badge { padding: 3px 8px; border-radius: 7px; border: 1px solid #334155; background: #070b14; font-weight: 700; color: #cbd5e1; }
      .cfs-grid { display: grid; grid-template-columns: 1fr; }
      @media (min-width: 960px) { .cfs-grid { grid-template-columns: 1fr 1fr; } }
      .cfs-pane { padding: 16px 18px; display: flex; flex-direction: column; gap: 12px; }
      .cfs-pane-left { background: rgba(15,23,42,0.55); border-bottom: 1px solid #1e293b; }
      @media (min-width: 960px) { .cfs-pane-left { border-bottom: none; border-right: 1px solid #1e293b; } }
      .cfs-pane-right { background: #070b14; }
      .cfs-pane-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
      .cfs-pane-label { font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.06em; display: flex; align-items: center; gap: 6px; }
      .cfs-vars { display: flex; flex-wrap: wrap; gap: 6px; }
      .cfs-var-pill { font-size: 11px; padding: 3px 8px; border-radius: 7px; background: #060911; border: 1px solid #334155; color: #fcd34d; }
      .cfs-var-pill strong { color: #ffffff; }
      .cfs-ui-box { background: #060911; border: 1px solid #1e293b; border-radius: 12px; padding: 14px; min-height: 150px; display: flex; flex-direction: column; gap: 8px; }
      .cfs-ui-item { padding: 8px 11px; border-radius: 9px; border: 1px solid #1e293b; background: #0f172a; font-size: 12px; display: flex; align-items: center; justify-content: space-between; gap: 8px; animation: cfsPop 0.2s ease-out; }
      .cfs-console { background: #04070d; border: 1px solid #1e293b; border-radius: 12px; padding: 12px; font-size: 11.5px; line-height: 1.55; color: #34d399; white-space: pre-wrap; margin: 0; max-height: 170px; overflow-y: auto; }
      .cfs-code-box { background: #04070d; border: 1px solid #1e293b; border-radius: 12px; padding: 10px; max-height: 360px; overflow: auto; }
      .cfs-line { display: flex; align-items: center; gap: 8px; padding: 2px 8px; border-radius: 6px; cursor: pointer; font-size: 11.5px; line-height: 1.6; transition: color 0.14s ease; }
      .cfs-line:hover { background: rgba(30,41,59,0.45); }
      .cfs-line-num { width: 22px; text-align: right; color: #475569; user-select: none; flex-shrink: 0; }
      .cfs-line-arrow { width: 12px; text-align: center; font-weight: 800; flex-shrink: 0; color: #4ade80; }
      .cfs-line-text { white-space: pre; color: #e2e8f0; transition: font-weight 0.1s, color 0.14s; }
      .cfs-line.cfs-active .cfs-line-text,
      .cfs-line.cfs-active .cfs-line-text * { color: #4ade80 !important; font-weight: 800 !important; }
      .cfs-line.cfs-active .cfs-line-num { color: #4ade80; font-weight: 700; }
      @keyframes cfsPop { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
    `;
    document.head.appendChild(style);
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function highlightLine(line, lang) {
    const kwRegex = lang === 'java'
      ? /(\/\/.*$)|("(?:\\.|[^"\\])*")|\b(public|private|protected|static|final|void|abstract|class|extends|implements|interface|super|this|new|return|int|double|long|boolean|String|Integer|ArrayList|LinkedList|HashSet|LinkedHashSet|TreeSet|HashMap|LinkedHashMap|TreeMap|Map|Set|List|Collections|for|while|do|if|else|switch|case|break|continue|default|try|catch)\b|\b(System\.out\.print(?:ln|f)?|Arrays\.toString|Scanner)\b/g
      : lang === 'sql'
      ? /(--.*$)|('(?:\\.|[^'\\])*')|\b(CREATE|TABLE|ALTER|DROP|INSERT|INTO|VALUES|SELECT|FROM|WHERE|UPDATE|SET|DELETE|JOIN|INNER|LEFT|RIGHT|CROSS|ON|AS|ORDER|BY|GROUP|HAVING|LIMIT|WITH|OVER|PARTITION|RANK|ROW_NUMBER|PRIMARY|KEY|FOREIGN|REFERENCES|UNIQUE|NOT|NULL|DEFAULT|CHECK|CASCADE|AND|OR|IN|BETWEEN|ASC|DESC|INT|SERIAL|VARCHAR|NUMERIC|BOOLEAN|TIMESTAMP)\b|\b(COUNT|SUM|AVG|MIN|MAX|COALESCE|NOW)\b/gi
      : /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|switch|case|break|continue|default|for|while|do|new|class|extends|this|true|false|null|undefined)\b|\b(console\.log|document\.getElementById|Number|String|Boolean|Math\.\w+)\b/g;

    let out = '';
    let last = 0;
    let m;
    kwRegex.lastIndex = 0;
    while ((m = kwRegex.exec(line)) !== null) {
      if (m.index > last) out += escapeHtml(line.slice(last, m.index));
      if (m[1]) out += `<span style="color:#64748b;font-style:italic">${escapeHtml(m[1])}</span>`;
      else if (m[2]) out += `<span style="color:#6ee7b7">${escapeHtml(m[2])}</span>`;
      else if (m[3]) out += `<span style="color:#fbbf24;font-weight:600">${escapeHtml(m[3])}</span>`;
      else if (m[4]) out += `<span style="color:#38bdf8">${escapeHtml(m[4])}</span>`;
      last = kwRegex.lastIndex;
    }
    if (last < line.length) out += escapeHtml(line.slice(last));
    return out || '&nbsp;';
  }

  function mount(targetSelector, config) {
    injectStyles();
    const root = typeof targetSelector === 'string' ? document.querySelector(targetSelector) : targetSelector;
    if (!root || !config || !Array.isArray(config.tasks) || !config.tasks.length) return;

    const lang = config.language === 'java' ? 'java' : (config.language === 'sql' ? 'sql' : 'js');
    const tasks = config.tasks;
    let activeTaskIdx = 0;
    let stepIdx = -1; // -1 = Full Preview
    let timer = null;
    let speed = 650;

    const cleanTitle = (config.title || 'Interactive Live Code Reader').replace(/Live Trace/gi, 'Live Run');

    const PLAY_SVG = '<svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
    const COPY_HTML = '<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg><span>Copy Code</span>';
    const COPIED_HTML = '<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg><span>Copied!</span>';

    function copyTextToClipboard(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
      }
      return fallbackCopy(text);
    }

    function fallbackCopy(text) {
      return new Promise((resolve, reject) => {
        try {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      const pBtn = root.querySelector('.cfs-btn-play');
      if (pBtn) {
        pBtn.classList.remove('playing');
        pBtn.innerHTML = PLAY_SVG + '<span>Live Run</span>';
      }
    }

    function getTask() { return tasks[activeTaskIdx] || tasks[0]; }

    function render() {
      const task = getTask();
      const langBadgeStyle = lang === 'java'
        ? 'background:rgba(245,158,11,0.15);color:#fcd34d;border-color:rgba(245,158,11,0.35);'
        : lang === 'sql'
        ? 'background:rgba(16,185,129,0.15);color:#6ee7b7;border-color:rgba(16,185,129,0.35);'
        : 'background:rgba(56,189,248,0.15);color:#7dd3fc;border-color:rgba(56,189,248,0.35);';
      const langBadgeLabel = lang === 'java' ? 'JAVA LIVE' : (lang === 'sql' ? 'SQL LIVE' : 'JS LIVE');

      root.innerHTML = `
        <div class="cfs-wrap">
          <div class="cfs-header">
            <div class="cfs-title-group">
              <span class="cfs-lang-badge cfs-mono" style="${langBadgeStyle}">${langBadgeLabel}</span>
              <h3 class="cfs-title">${escapeHtml(cleanTitle)}</h3>
            </div>
            <div class="cfs-controls">
              <button type="button" class="cfs-btn" data-act="prev">&lsaquo; Step</button>
              <button type="button" class="cfs-btn" data-act="next">Step &rsaquo;</button>
              <button type="button" class="cfs-btn" data-act="reset">Reset</button>
              <select class="cfs-select cfs-mono">
                <option value="1000">Slow</option>
                <option value="650" selected>Normal</option>
                <option value="300">Fast</option>
              </select>
              <button type="button" class="cfs-btn cfs-btn-copy" data-act="copy">${COPY_HTML}</button>
            </div>
          </div>

          ${tasks.length > 1 ? `
            <div class="cfs-tabs">
              ${tasks.map((t, idx) => `<button type="button" class="cfs-tab ${idx === activeTaskIdx ? 'active' : ''}" data-task="${idx}">${escapeHtml(t.label || t.title)}</button>`).join('')}
            </div>
          ` : ''}

          <div class="cfs-flowbar">
            <div class="cfs-status cfs-mono">
              <span class="cfs-step-badge" data-role="step-badge">Full View</span>
              <span data-role="flow-note" style="color:#94a3b8;">Click Live Run, Step, or any code line</span>
            </div>
            <button type="button" class="cfs-btn cfs-btn-play">${PLAY_SVG}<span>Live Run</span></button>
          </div>

          <div class="cfs-grid">
            <div class="cfs-pane cfs-pane-left">
              <div class="cfs-pane-head">
                <span class="cfs-pane-label cfs-mono" style="color:#34d399;">
                  <span class="cfs-dot" style="background:#34d399;"></span> Live UI Render &amp; State
                </span>
                <div class="cfs-vars cfs-mono" data-role="vars"></div>
              </div>
              <div class="cfs-ui-box" data-role="ui-box"></div>
              <pre class="cfs-console cfs-mono" data-role="console"></pre>
            </div>

            <div class="cfs-pane cfs-pane-right">
              <div class="cfs-pane-head">
                <span class="cfs-pane-label cfs-mono" style="color:#fbbf24;">
                  <span class="cfs-dot" style="background:#fbbf24;"></span> Code Reader &mdash; ${escapeHtml(task.title)}
                </span>
                <span class="cfs-mono" style="font-size:10px;color:#64748b;">Click any line to jump</span>
              </div>
              <div class="cfs-code-box cfs-mono" data-role="code-box"></div>
            </div>
          </div>
        </div>
      `;

      // Bind events
      root.querySelector('.cfs-btn-play').onclick = togglePlay;
      root.querySelector('[data-act="prev"]').onclick = () => step(-1);
      root.querySelector('[data-act="next"]').onclick = () => step(1);
      root.querySelector('[data-act="reset"]').onclick = () => { stop(); stepIdx = -1; updateFrame(); };
      let copyTimer = null;
      const copyBtn = root.querySelector('[data-act="copy"]');
      copyBtn.onclick = () => {
        copyTextToClipboard(getTask().code).then(() => {
          copyBtn.classList.add('copied');
          copyBtn.innerHTML = COPIED_HTML;
          if (copyTimer) clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtn.innerHTML = COPY_HTML;
            copyTimer = null;
          }, 1800);
        });
      };
      const sel = root.querySelector('.cfs-select');
      sel.value = String(speed);
      sel.onchange = () => {
        speed = Number(sel.value) || 650;
        if (timer) { stop(); togglePlay(); }
      };

      root.querySelectorAll('[data-task]').forEach(btn => {
        btn.onclick = () => {
          stop();
          activeTaskIdx = Number(btn.dataset.task);
          stepIdx = -1;
          render();
        };
      });

      updateFrame();
    }

    function updateFrame() {
      const task = getTask();
      const steps = task.steps || [];
      const activeStep = stepIdx >= 0 ? steps[stepIdx] : null;
      const lastStep = steps[steps.length - 1] || {};

      const stepBadge = root.querySelector('[data-role="step-badge"]');
      const flowNote = root.querySelector('[data-role="flow-note"]');
      const varsEl = root.querySelector('[data-role="vars"]');
      const uiBox = root.querySelector('[data-role="ui-box"]');
      const consoleEl = root.querySelector('[data-role="console"]');
      const codeBox = root.querySelector('[data-role="code-box"]');

      if (!activeStep) {
        stepBadge.textContent = 'Full View';
        stepBadge.style.cssText = 'padding:3px 8px;border-radius:7px;border:1px solid #334155;background:#070b14;color:#cbd5e1;font-weight:700;';
        flowNote.innerHTML = 'Click Live Run, Step, or any code line';
      } else {
        stepBadge.textContent = `${stepIdx + 1} / ${steps.length}`;
        stepBadge.style.cssText = 'padding:3px 8px;border-radius:7px;border:1px solid rgba(34,197,94,0.45);background:rgba(34,197,94,0.14);color:#4ade80;font-weight:700;';
        const nextTxt = activeStep.nextLine ? ` &rarr; Line ${activeStep.nextLine}` : '';
        flowNote.innerHTML = `<span style="color:#4ade80;font-weight:700;">Line ${activeStep.line}${nextTxt}</span> <span style="color:#94a3b8;">&bull; ${escapeHtml(activeStep.note || '')}</span>`;
      }

      const displayStep = activeStep || lastStep;
      const vars = displayStep.vars || {};
      varsEl.innerHTML = Object.entries(vars).map(([k, v]) =>
        `<span class="cfs-var-pill">${escapeHtml(k)}=<strong>${escapeHtml(String(v))}</strong></span>`
      ).join('');

      const uiItems = displayStep.ui || [];
      uiBox.innerHTML = uiItems.length
        ? uiItems.map(u => `<div class="cfs-ui-item">
            <div>
              <div style="font-weight:700;color:#f8fafc;">${escapeHtml(u.label)}</div>
              ${u.sub ? `<div style="font-size:11px;color:#94a3b8;margin-top:2px;">${escapeHtml(u.sub)}</div>` : ''}
            </div>
            <span class="cfs-mono" style="font-size:11px;font-weight:700;color:#4ade80;background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.3);padding:2px 8px;border-radius:6px;">${escapeHtml(u.value)}</span>
          </div>`).join('')
        : '<div style="color:#64748b;font-size:12px;font-style:italic;">Waiting for execution output...</div>';

      const cLines = displayStep.console || [];
      consoleEl.textContent = cLines.length ? cLines.join('\n') : '// Console output will appear here...';

      // Render clean lines (no multi-colored rails; active line is bold + green text only, then returns to normal)
      const codeLines = task.code.split('\n');
      codeBox.innerHTML = codeLines.map((line, idx) => {
        const lineNum = idx + 1;
        const isActive = activeStep && activeStep.line === lineNum;
        const arrow = isActive ? '<span class="cfs-line-arrow">&#9654;</span>' : '<span class="cfs-line-arrow"></span>';

        return `<div class="cfs-line ${isActive ? 'cfs-active' : ''}" data-line="${lineNum}">
          ${arrow}
          <span class="cfs-line-num">${String(lineNum).padStart(2, ' ')}</span>
          <span class="cfs-line-text">${highlightLine(line, lang)}</span>
        </div>`;
      }).join('');

      codeBox.querySelectorAll('.cfs-line').forEach(el => {
        el.onclick = () => {
          stop();
          const ln = Number(el.dataset.line);
          const found = steps.findIndex(s => s.line === ln);
          if (found >= 0) { stepIdx = found; updateFrame(); }
        };
      });

      if (activeStep) {
        const activeEl = codeBox.querySelector(`[data-line="${activeStep.line}"]`);
        if (activeEl) activeEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    }

    function step(dir) {
      stop();
      const steps = getTask().steps || [];
      if (!steps.length) return;
      if (stepIdx < 0) stepIdx = dir > 0 ? 0 : steps.length - 1;
      else stepIdx = Math.max(0, Math.min(steps.length - 1, stepIdx + dir));
      updateFrame();
    }

    function togglePlay() {
      if (timer) { stop(); return; }
      const steps = getTask().steps || [];
      if (!steps.length) return;
      if (stepIdx >= steps.length - 1) stepIdx = -1;
      const pBtn = root.querySelector('.cfs-btn-play');
      if (pBtn) {
        pBtn.classList.add('playing');
        pBtn.innerHTML = '<span>&#9646;&#9646;</span><span>Pause</span>';
      }
      const tick = () => {
        if (stepIdx < steps.length - 1) {
          stepIdx++;
          updateFrame();
        } else {
          stop();
        }
      };
      tick();
      timer = setInterval(tick, speed);
    }

    render();
  }

  global.CodeFlowStudio = { mount: mount };
})(window);
