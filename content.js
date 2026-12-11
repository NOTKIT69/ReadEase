(() => {
  if (window.__readeaseLoaded) return;
  window.__readeaseLoaded = true;

  const DEFAULTS = {
    textSize: 20,
    lineHeight: 1.8,
    letterSpacing: 0.04,
    wordSpacing: 0.12,
    font: 'Arial, Helvetica, sans-serif',
    theme: 'warm',
    focus: false
  };

  const host = document.createElement('div');
  host.id = 'readease-extension-host';
  host.style.cssText = 'all:initial; position:fixed; z-index:2147483647; right:20px; bottom:20px;';
  document.documentElement.appendChild(host);
  const shadow = host.attachShadow({ mode: 'open' });

  const style = document.createElement('style');
  style.textContent = `
    :host { all: initial; }
    * { box-sizing: border-box; }
    .launcher { width:58px; height:58px; border:0; border-radius:50%; background:#253b67; color:#fff; cursor:pointer; box-shadow:0 5px 22px #0004; font:700 23px/1 Arial,sans-serif; display:grid; place-items:center; }
    .launcher:hover { background:#17294d; transform:translateY(-1px); }
    .panel { width:320px; max-height:min(78vh,680px); overflow:auto; margin-bottom:12px; padding:18px; border:1px solid #d9deea; border-radius:18px; background:#fff; color:#20283a; box-shadow:0 12px 42px #0003; font:14px/1.45 Arial,sans-serif; }
    .panel[hidden] { display:none; }
    .top { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:12px; }
    h2 { font-size:18px; margin:0; color:#1d2d50; }
    .sub { margin:0 0 16px; color:#64708a; font-size:12px; }
    .close { border:0; background:#eef1f7; border-radius:8px; width:30px; height:30px; cursor:pointer; font-size:18px; color:#273653; }
    .control { margin:14px 0; }
    .labelrow { display:flex; justify-content:space-between; gap:8px; margin-bottom:7px; font-weight:600; }
    output { color:#4b5d83; font-weight:500; }
    input[type=range] { width:100%; accent-color:#304c82; cursor:pointer; }
    select { width:100%; padding:10px; border:1px solid #d7ddea; border-radius:9px; background:#fff; color:#20283a; font:inherit; }
    .themes { display:grid; grid-template-columns:repeat(3,1fr); gap:7px; }
    .theme { padding:9px 5px; border:1px solid #d7ddea; border-radius:9px; cursor:pointer; font:600 12px Arial,sans-serif; }
    .theme[aria-pressed=true] { outline:2px solid #304c82; border-color:#304c82; }
    .toggle { display:flex; align-items:center; justify-content:space-between; gap:10px; margin:14px 0; font-weight:600; }
    .toggle input { width:18px; height:18px; accent-color:#304c82; }
    .actions { display:flex; gap:8px; margin-top:16px; }
    .actions button { flex:1; padding:10px; border:0; border-radius:9px; cursor:pointer; font-weight:700; }
    .reset { background:#eef1f7; color:#283650; }
    .done { background:#253b67; color:#fff; }
    .note { margin:12px 0 0; color:#6a7488; font-size:11px; }
    @media (max-width:420px) { .panel { width:min(320px, calc(100vw - 28px)); } }
  `;
  shadow.appendChild(style);

  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <section class="panel" id="panel" role="dialog" aria-label="ReadEase reading settings" hidden>
      <div class="top"><h2>ReadEase</h2><button class="close" id="close" aria-label="Close settings">×</button></div>
      <p class="sub">Adjust this page to make reading more comfortable.</p>
      <div class="control"><div class="labelrow"><label for="size">Text size</label><output id="sizeValue">20 px</output></div><input id="size" type="range" min="14" max="36" step="1"></div>
      <div class="control"><div class="labelrow"><label for="line">Line spacing</label><output id="lineValue">1.8×</output></div><input id="line" type="range" min="1.2" max="2.6" step="0.1"></div>
      <div class="control"><div class="labelrow"><label for="letter">Letter spacing</label><output id="letterValue">0.04 em</output></div><input id="letter" type="range" min="0" max="0.18" step="0.01"></div>
      <div class="control"><div class="labelrow"><label for="word">Word spacing</label><output id="wordValue">0.12 em</output></div><input id="word" type="range" min="0" max="0.35" step="0.01"></div>
      <div class="control"><div class="labelrow"><label for="font">Reading font</label></div><select id="font"><option value="Arial, Helvetica, sans-serif">Arial</option><option value="Verdana, Geneva, sans-serif">Verdana</option><option value="Tahoma, sans-serif">Tahoma</option><option value="Georgia, serif">Georgia</option><option value="'OpenDyslexic', Arial, sans-serif">OpenDyslexic (if installed)</option></select></div>
      <div class="control"><div class="labelrow">Page background</div><div class="themes"><button class="theme" data-theme="warm">Warm</button><button class="theme" data-theme="cream">Cream</button><button class="theme" data-theme="white">White</button></div></div>
      <label class="toggle">Reading focus guide <input id="focus" type="checkbox"></label>
      <div class="actions"><button class="reset" id="reset">Reset</button><button class="done" id="done">Done</button></div>
      <p class="note">Settings affect common article and page text. Some websites may limit styling changes.</p>
    </section>
    <button class="launcher" id="launcher" aria-label="Open ReadEase reading assistant" title="Reading Assistant">Aa</button>
  `;
  shadow.appendChild(wrapper);

  const $ = id => shadow.getElementById(id);
  let settings = { ...DEFAULTS };
  let guide = null;

  const pageStyle = document.createElement('style');
  pageStyle.id = 'readease-page-styles';
  document.documentElement.appendChild(pageStyle);

  function apply() {
    const themeColors = {
      warm: ['#fff8e8', '#29251e'],
      cream: ['#f4eedc', '#29271f'],
      white: ['#ffffff', '#20242c']
    };
    const [bg, fg] = themeColors[settings.theme] || themeColors.warm;
    pageStyle.textContent = `
      :root { color-scheme: light; --readease-bg:${bg}; --readease-fg:${fg}; }
      html, body { min-height:100% !important; background:${bg} !important; }
      /* Many sites paint the page background on an app/root wrapper instead of body. */
      body > :is(#root, #app, #__next, .site, .site-content, #page),
      body :is(article, main, [role="main"], .article, .post-content, .entry-content, .site-main, .content-area) {
        background-color:${bg} !important;
        color:${fg} !important;
      }
      /* Make common article wrappers transparent so the selected page theme can show through. */
      body :is(article, main, [role="main"], .article, .post-content, .entry-content, .site-main, .content-area) :where(div, section, p, li, blockquote) {
        background-color:transparent !important;
      }
      body :is(p, li, blockquote, figcaption, dd, dt, td, th, article h1, article h2, article h3, main h1, main h2, main h3, [role="main"] p, [role="main"] li) {
        font-family:${settings.font} !important;
        font-size:${settings.textSize}px !important;
        line-height:${settings.lineHeight} !important;
        letter-spacing:${settings.letterSpacing}em !important;
        word-spacing:${settings.wordSpacing}em !important;
        color:${fg} !important;
      }
    `;
    if (settings.focus) showGuide(); else hideGuide();
    updateControls();
  }

  function showGuide() {
    if (!guide) {
      guide = document.createElement('div');
      guide.id = 'readease-focus-guide';
      guide.style.cssText = 'position:fixed;left:0;right:0;height:2.4em;top:40%;pointer-events:none;z-index:2147483646;border-top:2px solid #e0a72e;border-bottom:2px solid #e0a72e;background:#f4d98a22;';
      document.documentElement.appendChild(guide);
      const move = e => { if (guide) guide.style.top = Math.max(0, Math.min(window.innerHeight - 30, e.clientY - 18)) + 'px'; };
      document.addEventListener('mousemove', move, { passive: true });
      guide.dataset.listener = 'true';
    }
  }
  function hideGuide() { if (guide) { guide.remove(); guide = null; } }

  function updateControls() {
    $('size').value = settings.textSize; $('sizeValue').textContent = settings.textSize + ' px';
    $('line').value = settings.lineHeight; $('lineValue').textContent = Number(settings.lineHeight).toFixed(1) + '×';
    $('letter').value = settings.letterSpacing; $('letterValue').textContent = Number(settings.letterSpacing).toFixed(2) + ' em';
    $('word').value = settings.wordSpacing; $('wordValue').textContent = Number(settings.wordSpacing).toFixed(2) + ' em';
    $('font').value = settings.font; $('focus').checked = settings.focus;
    shadow.querySelectorAll('.theme').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.theme === settings.theme)));
  }

  function saveAndApply() {
    apply();
    try { chrome.storage.sync.set({ readeaseSettings: settings }); } catch (_) {}
  }

  const rangeBindings = [
    ['size', 'textSize', Number], ['line', 'lineHeight', Number],
    ['letter', 'letterSpacing', Number], ['word', 'wordSpacing', Number]
  ];
  rangeBindings.forEach(([id, key, cast]) => $(id).addEventListener('input', e => {
    settings[key] = cast(e.target.value); saveAndApply();
  }));
  $('font').addEventListener('change', e => { settings.font = e.target.value; saveAndApply(); });
  $('focus').addEventListener('change', e => { settings.focus = e.target.checked; saveAndApply(); });
  shadow.querySelectorAll('.theme').forEach(b => b.addEventListener('click', () => { settings.theme = b.dataset.theme; saveAndApply(); }));

  function setOpen(open) { $('panel').hidden = !open; $('launcher').setAttribute('aria-expanded', String(open)); }
  $('launcher').addEventListener('click', () => setOpen($('panel').hidden));
  $('close').addEventListener('click', () => setOpen(false));
  $('done').addEventListener('click', () => setOpen(false));
  $('reset').addEventListener('click', () => { settings = { ...DEFAULTS }; saveAndApply(); });

  try {
    chrome.storage.sync.get('readeaseSettings', result => {
      if (result && result.readeaseSettings) settings = { ...DEFAULTS, ...result.readeaseSettings };
      apply();
    });
  } catch (_) { apply(); }
})();
