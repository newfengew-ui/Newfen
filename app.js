(function() {
  'use strict';

  /* ==================== SECURE SERVER-SIDE PROXY CONFIG (v7.0) ==================== */
  const FOX_API_ENDPOINT = '/api/chat';

  /* ==================== CUSTOM GEOMETRIC SVG ICONS ==================== */
  const ICONS = {
    copy: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    regen: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg>',
    cont: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 5 14 12 5 19 5 5"/><line x1="19" y1="5" x2="19" y2="19"/></svg>',
    speak: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    stopSpeak: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>',
    quote: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>',
    edit: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.83 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"/></svg>',
    bookmark: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    bookmarkFill: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>',
    reader: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    share: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    diff: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="11"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="17" x2="15" y2="17"/></svg>',
    more: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    wrap: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><path d="M3 12h15a3 3 0 1 1 0 6h-4"/><polyline points="16 16 14 18 16 20"/><line x1="3" y1="18" x2="9" y2="18"/></svg>',
    download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    chart: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    fold: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"/></svg>',
    sort: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="14" y2="12"/><line x1="4" y1="18" x2="9" y2="18"/></svg>'
  };

  let DAILY_LIMIT = 50;
  const MAX_PDF_BYTES = 15 * 1024 * 1024;
  const MAX_VIDEO_BYTES = 50 * 1024 * 1024;
  const MAX_DOC_CHARS = 18000;
  const MAX_IMAGE_BYTES = 15 * 1024 * 1024;
  const MAX_TEXT_BYTES = 5 * 1024 * 1024;
  const MAX_ZIP_UNCOMPRESSED_BYTES = 25 * 1024 * 1024;
  const MAX_ATTACHMENTS_PER_MSG = 8;
  const MAX_BACKUP_CHATS = 500;
  const MAX_BACKUP_MSGS_PER_CHAT = 1500;
  const MSG_WINDOW_STEP = 40;

  const FOLDERS = ['Все', 'Код', 'Учёба', 'Идеи', 'Работа', 'Избранное', 'Архив'];
  const DEFAULT_PROMPTS = [
    { id: 'p_1', cmd: '/график', text: 'Построй интерактивную визуализацию (блок ```chart JSON) и KPI-карточки (блок ```kpi JSON) для данных:\n' },
    { id: 'p_2', cmd: '/тест', text: 'Создай интерактивный мини-квиз из 3 вопросов (блок ```quiz JSON) по теме:\n' },
    { id: 'p_3', cmd: '/план', text: 'Составь дорожную карту (блок ```timeline JSON) и чек-лист (- [ ]) для:\n' },
    { id: 'p_4', cmd: '/кратко', text: 'Сделай краткую выжимку главного из следующего текста:\n' },
    { id: 'p_5', cmd: '/код', text: 'Напиши чистый, рабочий код с краткими пояснениями для задачи:\n' },
    { id: 'p_6', cmd: '/перевод', text: 'Переведи естественно и точно на русский язык:\n' }
  ];

  const LS_KEYS = {
    CHATS: 'foxai_chats_v2', MEMORY: 'foxai_memory_v2', QUOTA: 'foxai_quota_v2',
    THEME: 'foxai_theme_v2', ACTIVE: 'foxai_active_v2', SETTINGS: 'foxai_settings_v2',
    BOOKMARKS: 'foxai_bookmarks_v2', PROMPTS: 'foxai_prompts_v2', DRAFTS: 'foxai_drafts_v2'
  };

  const DEFAULT_SETTINGS = {
    font: 'md', fontFamily: 'sans', radius: 'normal', density: 'normal',
    userName: 'Пользователь', tone: 'balanced', customPrompt: '',
    showFollowups: true, codeLines: true, videoFrames: 4,
    autoMemory: true, haptic: true, autoTts: false, ttsRate: 1, enterToSend: false, foxCompanion: true, accent: 'mono', winterMode: true
  };

  // Системный промпт и правила Fox AI хранятся и применяются строго на сервере (/api/chat).

  /* ==================== SECURITY: SAFE IDs & DOMPURIFY + FALLBACK ==================== */
  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function safeId(str) {
    const clean = String(str || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return clean || ('id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7));
  }
  function sanitizeUrl(url) {
    const s = String(url || '').trim();
    if (/^(https?:|mailto:)/i.test(s)) return s;
    return '#';
  }
  function sanitizeImageDataUrl(url) {
    const s = String(url || '').trim();
    if (!s || s.length > 3_500_000) return '';
    if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(s)) return s;
    return '';
  }
  function sanitizeAttachment(raw) {
    if (!raw || typeof raw !== 'object' || typeof raw.name !== 'string') return null;
    const name = raw.name.replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 140) || 'file';
    const rawKind = String(raw.kind || raw.type || 'text').toLowerCase();
    const kind = (rawKind === 'image' || rawKind === 'pdf' || rawKind === 'text') ? rawKind : 'text';
    const metaNote = typeof raw.metaNote === 'string' ? raw.metaNote.slice(0, 180) : '';
    if (kind === 'image') {
      const safeDataUrl = sanitizeImageDataUrl(raw.dataUrl);
      if (!safeDataUrl) return null;
      return { kind: 'image', name, dataUrl: safeDataUrl, metaNote };
    }
    const content = typeof raw.content === 'string'
      ? raw.content.slice(0, MAX_DOC_CHARS)
      : (typeof raw.extractedText === 'string' ? raw.extractedText.slice(0, MAX_DOC_CHARS) : '');
    return { kind, name, content, metaNote };
  }
  function sanitizeSettingsObj(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return Object.assign({}, DEFAULT_SETTINGS);
    const out = Object.assign({}, DEFAULT_SETTINGS);
    if (['sm', 'md', 'lg'].includes(raw.font)) out.font = raw.font;
    if (['sans', 'serif', 'mono'].includes(raw.fontFamily)) out.fontFamily = raw.fontFamily;
    if (['sharp', 'normal', 'soft'].includes(raw.radius)) out.radius = raw.radius;
    if (['compact', 'normal', 'comfortable', 'spacious'].includes(raw.density)) out.density = raw.density;
    if (typeof raw.userName === 'string') out.userName = raw.userName.replace(/[\u0000-\u001f]/g, '').slice(0, 60);
    if (['balanced', 'concise', 'detailed', 'coder', 'tech'].includes(raw.tone)) out.tone = raw.tone;
    if (['mono', 'fox', 'ice', 'emerald'].includes(raw.accent)) out.accent = raw.accent;
    if (typeof raw.customPrompt === 'string') out.customPrompt = raw.customPrompt.slice(0, 3000);
    ['showFollowups', 'codeLines', 'autoMemory', 'haptic', 'autoTts', 'enterToSend', 'foxCompanion', 'winterMode'].forEach(k => {
      if (typeof raw[k] === 'boolean') out[k] = raw[k];
    });
    if (Number.isFinite(Number(raw.videoFrames))) out.videoFrames = Math.max(2, Math.min(8, Math.round(Number(raw.videoFrames))));
    if (Number.isFinite(Number(raw.ttsRate))) out.ttsRate = Math.max(0.75, Math.min(1.5, Number(raw.ttsRate)));
    return out;
  }
  const _FALLBACK_DROP_SUBTREE = new Set(['script', 'style', 'iframe', 'object', 'embed', 'foreignobject', 'noscript', 'template', 'title', 'textarea', 'form', 'base', 'meta', 'link', 'math']);
  const _FALLBACK_HTML_TAGS = new Set([
    'p', 'br', 'div', 'span', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'mark', 'code', 'pre',
    'blockquote', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li',
    'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'a', 'img', 'button', 'input', 'label',
    'details', 'summary', 'sup', 'sub', 'kbd', 'small',
    'svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs', 'lineargradient', 'stop', 'desc'
  ]);
  const _FALLBACK_SVG_TAGS = new Set([
    'svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan', 'defs', 'lineargradient', 'stop', 'desc'
  ]);
  const _FALLBACK_ALLOWED_ATTRS = new Set([
    'class', 'title', 'alt', 'href', 'src', 'target', 'rel', 'colspan', 'rowspan',
    'type', 'checked', 'disabled', 'aria-label', 'aria-hidden', 'role',
    'width', 'height', 'viewbox', 'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin',
    'stroke-dasharray', 'd', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'rx', 'ry',
    'points', 'transform', 'opacity', 'text-anchor', 'font-size', 'font-weight', 'offset', 'stop-color', 'stop-opacity',
    'data-copy-code', 'data-dl-code', 'data-wrap-code', 'data-expand-code', 'data-fold-code',
    'data-open-ide', 'data-toggle-art', 'data-chart-card', 'data-chart-type', 'data-chart-sort',
    'data-dl-chart', 'data-dl-chart-png', 'data-viz-tip', 'data-dl-csv', 'data-sort-col',
    'data-toggle-task', 'data-quiz', 'data-qitem', 'data-ans', 'data-qopt',
    'data-fc', 'data-fc-flip', 'data-fc-nav', 'data-fc-mark', 'data-live-code-scroll', 'data-viz-zoom', 'data-calc-id', 'data-calc-var', 'data-calc-res', 'data-stepper-nav', 'data-stepper-done', 'data-calc-val', 'data-calc-out', 'data-stepper', 'data-st-role', 'data-deck', 'data-deck-nav', 'data-deck-pptx', 'data-deck-html', 'data-dk-role', 'min', 'max', 'step', 'value', 'data-viz-zoom', 'data-calc-id', 'data-calc-var', 'data-calc-res', 'data-stepper-nav', 'data-stepper-done', 'data-calc-val', 'data-calc-out', 'data-stepper', 'data-st-role', 'data-deck', 'data-deck-nav', 'data-deck-pptx', 'data-deck-html', 'data-dk-role', 'min', 'max', 'step', 'value'
  ]);

  function _strictFallbackSanitize(dirty, svgOnly) {
    const allowedTags = svgOnly ? _FALLBACK_SVG_TAGS : _FALLBACK_HTML_TAGS;
    const parser = new DOMParser();
    const doc = parser.parseFromString(String(dirty || ''), 'text/html');
    const outDoc = document.implementation.createHTMLDocument('');
    const root = outDoc.createElement('div');

    function cloneSafe(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        return outDoc.createTextNode(node.nodeValue || '');
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return null;
      const tag = node.tagName.toLowerCase();
      if (_FALLBACK_DROP_SUBTREE.has(tag)) return null;
      if (!allowedTags.has(tag)) {
        const frag = outDoc.createDocumentFragment();
        for (const ch of Array.from(node.childNodes)) {
          const safeCh = cloneSafe(ch);
          if (safeCh) frag.appendChild(safeCh);
        }
        return frag;
      }
      const isSvgTag = _FALLBACK_SVG_TAGS.has(tag);
      const el = isSvgTag
        ? outDoc.createElementNS('http://www.w3.org/2000/svg', tag)
        : outDoc.createElement(tag);

      for (const attr of Array.from(node.attributes)) {
        const name = attr.name.toLowerCase();
        const val = String(attr.value || '').trim();
        if (name.startsWith('on') || name === 'style' || name === 'id' || name === 'name' || name === 'srcdoc' || name === 'srcset' || name === 'formaction' || name === 'xlink:href') continue;
        if (!_FALLBACK_ALLOWED_ATTRS.has(name)) continue;
        if (name === 'href') {
          if (!/^(https?:|mailto:|#)/i.test(val)) continue;
        }
        if (name === 'src') {
          if (tag !== 'img') continue;
          if (!/^(https?:|data:image\/(png|jpeg|jpg|webp|gif);base64,)/i.test(val)) continue;
        }
        if (name === 'type' && tag === 'input' && !['checkbox', 'range'].includes(val.toLowerCase())) continue;
        if (name === 'target') {
          if (val !== '_blank') continue;
          el.setAttribute('rel', 'noopener noreferrer');
        }
        el.setAttribute(attr.name === 'viewBox' ? 'viewBox' : name, val);
      }

      for (const ch of Array.from(node.childNodes)) {
        const safeCh = cloneSafe(ch);
        if (safeCh) el.appendChild(safeCh);
      }
      return el;
    }

    for (const ch of Array.from(doc.body.childNodes)) {
      const safeCh = cloneSafe(ch);
      if (safeCh) root.appendChild(safeCh);
    }
    return root.innerHTML;
  }

  function sanitizeHtml(dirtyHtml) {
    if (window.DOMPurify && typeof window.DOMPurify.sanitize === 'function') {
      return window.DOMPurify.sanitize(dirtyHtml, {
        USE_PROFILES: { html: true, svg: true },
        FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'foreignObject', 'form', 'base', 'meta', 'link', 'noscript', 'template'],
        FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'onfocus', 'onblur', 'srcdoc', 'formaction'],
        ADD_TAGS: ['canvas', 'details', 'summary'],
        ADD_ATTR: ['target', 'rel', 'data-mm-toggle','data-mm-all','data-map-id','data-map-pin','data-map-day','data-map-zoom','data-kb-id','data-kb-move','data-copy-hex','data-rec-id','data-rec-mult','data-rec-check','data-rec-timer','data-3d-id','data-3d-shape','data-3d-spin','data-3d-wire','data-save-deck','open','width','height', 'data-copy-code', 'data-dl-code', 'data-wrap-code', 'data-expand-code', 'data-fold-code', 'data-open-ide', 'data-toggle-art', 'data-chart-card', 'data-chart-type', 'data-chart-sort', 'data-dl-chart', 'data-dl-chart-png', 'data-viz-tip', 'data-dl-csv', 'data-sort-col', 'data-toggle-task', 'data-quiz', 'data-qitem', 'data-ans', 'data-qopt', 'data-fc', 'data-fc-flip', 'data-fc-nav', 'data-fc-mark', 'data-live-code-scroll', 'data-viz-zoom', 'data-calc-id', 'data-calc-var', 'data-calc-res', 'data-stepper-nav', 'data-stepper-done', 'data-calc-val', 'data-calc-out', 'data-stepper', 'data-st-role', 'data-deck', 'data-deck-nav', 'data-deck-pptx', 'data-deck-html', 'data-dk-role', 'min', 'max', 'step', 'value', 'data-viz-zoom', 'data-calc-id', 'data-calc-var', 'data-calc-res', 'data-stepper-nav', 'data-stepper-done', 'data-calc-val', 'data-calc-out', 'data-stepper', 'data-st-role', 'data-deck', 'data-deck-nav', 'data-deck-pptx', 'data-deck-html', 'data-dk-role', 'min', 'max', 'step', 'value']
      });
    }
    return _strictFallbackSanitize(dirtyHtml, false);
  }

  function sanitizeSvg(dirtySvg) {
    if (window.DOMPurify && typeof window.DOMPurify.sanitize === 'function') {
      return window.DOMPurify.sanitize(dirtySvg, {
        USE_PROFILES: { svg: true },
        FORBID_TAGS: ['script', 'style', 'foreignObject', 'iframe', 'object', 'embed', 'animate', 'set', 'use'],
        FORBID_ATTR: ['onerror', 'onload', 'onclick', 'onmouseover', 'href', 'xlink:href']
      });
    }
    return _strictFallbackSanitize(dirtySvg, true);
  }

  /* ==================== STORAGE: INDEXEDDB + LOCALSTORAGE MIGRATION ==================== */
  function lsGet(key, fallback) {
    try { const raw = window.localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function lsSet(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) {
      if (e && e.name === 'QuotaExceededError') showToast('Локальное хранилище переполнено');
      return false;
    }
  }

  const FoxDB = (() => {
    const DB_NAME = 'foxai_db_v1', STORE = 'kv';
    let db = null;
    function open() {
      return new Promise(resolve => {
        if (!window.indexedDB) { resolve(null); return; }
        try {
          const req = window.indexedDB.open(DB_NAME, 1);
          req.onupgradeneeded = e => {
            const d = e.target.result;
            if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE);
          };
          req.onsuccess = e => { db = e.target.result; resolve(db); };
          req.onerror = () => resolve(null);
        } catch (e) { resolve(null); }
      });
    }
    function get(key) {
      return new Promise(resolve => {
        if (!db) { resolve(undefined); return; }
        try {
          const tx = db.transaction(STORE, 'readonly');
          const req = tx.objectStore(STORE).get(key);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => resolve(undefined);
        } catch (e) { resolve(undefined); }
      });
    }
    function set(key, val) {
      return new Promise(resolve => {
        if (!db) { resolve(false); return; }
        try {
          const tx = db.transaction(STORE, 'readwrite');
          tx.objectStore(STORE).put(val, key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = e => {
            const err = e && e.target && e.target.error;
            if (err && err.name === 'QuotaExceededError') showToast('Хранилище устройства переполнено — удалите лишние вложения');
            else showToast('Ошибка сохранения данных в IndexedDB');
            resolve(false);
          };
        } catch (e) { showToast('Не удалось сохранить данные'); resolve(false); }
      });
    }
    return { open, get, set, isReady: () => !!db };
  })();

  /* ==================== STATE ==================== */
  const state = {
    chats: [],
    activeChatId: lsGet(LS_KEYS.ACTIVE, null),
    incognito: false,
    incognitoChat: null,
    memory: [],
    bookmarks: [],
    prompts: DEFAULT_PROMPTS,
    drafts: lsGet(LS_KEYS.DRAFTS, {}),
    quota: lsGet(LS_KEYS.QUOTA, { date: todayKey(), count: 0 }),
    theme: lsGet(LS_KEYS.THEME, 'dark'),
    settings: Object.assign({}, DEFAULT_SETTINGS, lsGet(LS_KEYS.SETTINGS, {})),
    folder: 'Все',
    sortBy: 'date', // 'date' | 'title'
    bulkMode: false,
    selectedChatIds: new Set(),
    historyQuery: '',
    mode: 'fast', formatPreset: 'default', contentFilter: 'all', projects: [], flashDeck: [],
    pendingAttachments: [],
    replyQuote: null,
    queue: [], // { id, chatId, chatTitle, text, attachments, quote, status }
    isStreaming: false,
    activeGenChatId: null,
    abortController: null,
    chargedGenIds: new Set(),
    searchOpen: false,
    searchMatches: [],
    searchIdx: -1,
    suggestedMemory: null,
    ttsMsgId: null,
    deferredPwaPrompt: null,
    readerFontSize: 16,
    readerRawText: '',
    viewerRawText: '',
    calcVal: '',
    tocTab: 'questions',
    visibleWindowCount: MSG_WINDOW_STEP,
    ide: { html: '', css: '', js: '', activeFile: 'html', origHtml: '', origCss: '', origJs: '', darkBg: false, logs: [], msgId: null, originalBlock: '' },
    photoEdit: { idx: -1, img: null, rot: 0, crop: 'orig', qual: 0.72 }
  };

  const codeStore = new Map();
  const chartStore = new Map();
  const tableStore = new Map();
  const cardStore = new Map();
  let codeCounter = 0, chartCounter = 0, tableCounter = 0;

  /* ==================== DOM REFS ==================== */
  const $ = id => document.getElementById(id);
  const elApp = $('app'), elSplash = $('splash'), elChatScroll = $('chatScroll'), elChatContainer = $('chatContainer');
  const elComposer = $('composerInput'), elBtnSend = $('btnSend'), elSendIcon = $('sendIcon');
  const elDrawer = $('drawer'), elDrawerBackdrop = $('drawerBackdrop'), elChatList = $('chatList');
  const elHeaderTitle = $('headerTitle'), elQuotaText = $('quotaText'), elQuotaFill = $('quotaFill');
  const elAttPreview = $('attPreviewBar'), elQuoteBar = $('quoteBar'), elQuoteBarText = $('quoteBarText');
  const elQueueBar = $('queueBar'), elQueueList = $('queueList'), elMemSuggestBar = $('memorySuggestBar');
  const elMemSuggestText = $('memorySuggestText'), elSlashMenu = $('slashMenu'), elCalcBar = $('calcBar'), elToast = $('toast');

  /* ==================== UTILITIES ==================== */
  function uid() { return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8); }
  function todayKey() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function haptic(ms) { if (state.settings.haptic && navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) { try { navigator.vibrate(ms || 10); } catch (e) {} } }
  let toastTimer = null;
  function showToast(msg) { elToast.style.opacity = ''; elToast.textContent = msg; elToast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => { elToast.classList.remove('show'); elToast.style.opacity = ''; elToast.style.transform = ''; }, 2000); }
  function copyText(text, triggerBtn) {
    const onDone = () => {
      haptic(12); showToast('Скопировано');
      if (triggerBtn) { const orig = triggerBtn.innerHTML; triggerBtn.innerHTML = ICONS.check; setTimeout(() => { triggerBtn.innerHTML = orig; }, 1400); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    else fallbackCopy(text, onDone);
  }
  function fallbackCopy(text, onDone) {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); if (onDone) onDone(); } catch (e) { showToast('Не удалось скопировать'); }
    document.body.removeChild(ta);
  }
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function isNearBottom() { return (elChatScroll.scrollHeight - elChatScroll.scrollTop - elChatScroll.clientHeight) < 120; }

  /* ==================== PERSISTENCE & INTEGRITY ==================== */
  function validateChatStructure(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const rawMsgs = Array.isArray(raw.messages) ? raw.messages.slice(-MAX_BACKUP_MSGS_PER_CHAT) : [];
    const msgs = rawMsgs.filter(m => m && typeof m === 'object').map(m => {
      // Support both v4+ versions[] and legacy flat { text, attachments, quote } backups
      const rawVers = (Array.isArray(m.versions) && m.versions.length)
        ? m.versions.slice(-20)
        : [{ text: typeof m.text === 'string' ? m.text : '', think: typeof m.think === 'string' ? m.think : '', attachments: Array.isArray(m.attachments) ? m.attachments : [], quote: typeof m.quote === 'string' ? m.quote : null, ts: Number(m.ts) || Date.now() }];
      const cleanVers = rawVers.filter(v => v && typeof v === 'object').map(v => ({
        text: typeof v.text === 'string' ? v.text.slice(0, 200000) : '',
        think: typeof v.think === 'string' ? v.think.slice(0, 100000) : '',
        attachments: Array.isArray(v.attachments) ? v.attachments.slice(0, MAX_ATTACHMENTS_PER_MSG).map(sanitizeAttachment).filter(Boolean) : [],
        quote: typeof v.quote === 'string' ? v.quote.slice(0, 600) : null,
        ts: Number(v.ts) || Date.now(),
        isError: !!v.isError,
        statusText: typeof v.statusText === 'string' ? v.statusText.slice(0, 120) : ''
      }));
      if (!cleanVers.length) return null;
      return {
        id: safeId(m.id),
        role: m.role === 'user' ? 'user' : 'assistant',
        activeVersion: Math.max(0, Math.min(Number(m.activeVersion) || 0, cleanVers.length - 1)),
        versions: cleanVers
      };
    }).filter(Boolean);
    return {
      id: safeId(raw.id),
      title: String(raw.title || 'Новый чат').replace(/[\u0000-\u001f]/g, '').slice(0, 120),
      folder: FOLDERS.includes(raw.folder) && raw.folder !== 'Архив' && raw.folder !== 'Избранное' ? raw.folder : 'Все',
      projectId: typeof raw.projectId === 'string' && raw.projectId ? safeId(raw.projectId) : null,
      pinned: !!raw.pinned,
      favorite: !!raw.favorite,
      archived: !!raw.archived,
      createdAt: Number(raw.createdAt) || Date.now(),
      updatedAt: Number(raw.updatedAt) || Date.now(),
      messages: msgs
    };
  }

  let saveTimer = null;
  let saveChain = Promise.resolve();
  let saveDirty = false;
  function persistChatsNow() {
    if (state.incognito) return saveChain;
    saveDirty = false;
    lsSet(LS_KEYS.ACTIVE, state.activeChatId);
    const snapshot = state.chats;
    scheduleSilentCloudSync();
    saveChain = saveChain.then(async () => {
      const ok = await FoxDB.set('chats', snapshot);
      if (!ok) {
        const lite = snapshot.map(c => ({ ...c, messages: c.messages.map(m => ({ ...m, versions: m.versions.map(v => ({ ...v, attachments: (v.attachments || []).filter(a => a.kind !== 'image') })) })) }));
        lsSet(LS_KEYS.CHATS, lite);
      }
    }).catch(() => {});
    return saveChain;
  }
  function saveChats(immediate) {
    broadcastSync('chats');
    if (state.incognito) return;
    saveDirty = true;
    lsSet(LS_KEYS.ACTIVE, state.activeChatId);
    if (immediate) { clearTimeout(saveTimer); saveTimer = null; persistChatsNow(); }
    else { clearTimeout(saveTimer); saveTimer = setTimeout(() => { saveTimer = null; persistChatsNow(); }, 150); }
  }
  window.addEventListener('pagehide', () => { if (saveDirty) { clearTimeout(saveTimer); persistChatsNow(); } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && saveDirty) { clearTimeout(saveTimer); persistChatsNow(); } });
  function saveMemory() {
    broadcastSync('memory'); FoxDB.set('memory', state.memory).then(ok => { if (!ok) lsSet(LS_KEYS.MEMORY, state.memory); }); }
  function saveBookmarks() { FoxDB.set('bookmarks', state.bookmarks).then(ok => { if (!ok) lsSet(LS_KEYS.BOOKMARKS, state.bookmarks); }); }
  function savePrompts() { FoxDB.set('prompts', state.prompts).then(ok => { if (!ok) lsSet(LS_KEYS.PROMPTS, state.prompts); }); }

  async function initStorage() {
    await FoxDB.open();
    const idbChats = await FoxDB.get('chats');
    if (Array.isArray(idbChats)) {
      state.chats = idbChats.map(validateChatStructure).filter(Boolean);
    } else {
      const legacyChats = lsGet(LS_KEYS.CHATS, []);
      state.chats = Array.isArray(legacyChats) ? legacyChats.map(validateChatStructure).filter(Boolean) : [];
      if (state.chats.length) await FoxDB.set('chats', state.chats);
    }

    const idbMem = await FoxDB.get('memory');
    state.memory = Array.isArray(idbMem) ? idbMem : lsGet(LS_KEYS.MEMORY, []);
    if (!Array.isArray(idbMem) && state.memory.length) await FoxDB.set('memory', state.memory);

    const idbBm = await FoxDB.get('bookmarks');
    state.bookmarks = Array.isArray(idbBm) ? idbBm : lsGet(LS_KEYS.BOOKMARKS, []);
    const savedProjs = await FoxDB.get('projects'); state.projects = Array.isArray(savedProjs) ? savedProjs : [];
    const savedDeck = await FoxDB.get('flashDeck'); state.flashDeck = Array.isArray(savedDeck) ? savedDeck : [];
    if (!Array.isArray(idbBm) && state.bookmarks.length) await FoxDB.set('bookmarks', state.bookmarks);

    const idbPr = await FoxDB.get('prompts');
    state.prompts = Array.isArray(idbPr) && idbPr.length ? idbPr : lsGet(LS_KEYS.PROMPTS, DEFAULT_PROMPTS);
    if (!Array.isArray(idbPr)) await FoxDB.set('prompts', state.prompts);
  }

  /* ==================== LOCAL QUOTA (50 / DAY, ZERO DOUBLE-CHARGE) ==================== */
  function syncQuota() {
    const today = todayKey();
    if (!state.quota || state.quota.date !== today) {
      state.quota = { date: today, count: 0 };
      lsSet(LS_KEYS.QUOTA, state.quota);
    }
    const count = Math.max(0, Math.min(DAILY_LIMIT, Number(state.quota.count) || 0));
    state.quota.count = count;
    const rem = Math.max(0, DAILY_LIMIT - count);
    elQuotaText.textContent = count + ' / ' + DAILY_LIMIT;
    $('quotaRemainLabel').textContent = `Осталось: ${rem} из ${DAILY_LIMIT}`; const dqs = $('drawerQuotaSub'); if (dqs) dqs.textContent = state.incognito ? 'Инкогнито · Настройки' : `Настройки · ${Math.max(0, DAILY_LIMIT - state.quota.count)} / ${DAILY_LIMIT}`;
    elQuotaFill.style.width = Math.round((count / DAILY_LIMIT) * 100) + '%';
  }
  function canUseQuota() {
    syncQuota();
    if (state.quota.count >= DAILY_LIMIT) { showToast(`Дневной лимит (${DAILY_LIMIT} запросов) исчерпан до завтра`); return false; }
    return true;
  }
  function consumeQuotaOnce(genId) {
    if (state.chargedGenIds.has(genId)) return;
    state.chargedGenIds.add(genId);
    syncQuota();
    state.quota.count = Math.min(DAILY_LIMIT, state.quota.count + 1);
    lsSet(LS_KEYS.QUOTA, state.quota);
    syncQuota();
  }

  /* ==================== THEME & 8-CATEGORY SETTINGS ==================== */
  function applyTheme(theme) {
    state.theme = ['dark', 'graphite', 'terminal', 'nightpaper', 'light', 'paper', 'winter'].includes(theme) ? theme : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    const colors = { dark: '#000000', graphite: '#121316', terminal: '#050806', nightpaper: '#181512', light: '#ffffff', paper: '#f5f0e6', winter: '#050a14' };
    const meta = $('metaThemeColor'); if (meta) meta.setAttribute('content', colors[state.theme]);
    lsSet(LS_KEYS.THEME, state.theme);
    $('themeIcon').innerHTML = state.theme === 'dark'
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
      : (state.theme === 'light'
        ? '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>');
    syncSettingsUi();
  }

  function applySettings() {
    const s = state.settings;
    document.documentElement.setAttribute('data-font', s.font || 'md');
    document.documentElement.setAttribute('data-font-family', s.fontFamily || 'sans');
    document.documentElement.setAttribute('data-radius', s.radius || 'normal');
    document.documentElement.setAttribute('data-density', s.density || 'normal');
    document.documentElement.setAttribute('data-accent', s.accent || 'mono');
    const yaUser = (typeof getYandexAuth === 'function' && getYandexAuth()?.user) || null;
    const uname = (s.userName && s.userName.trim()) ? s.userName.trim() : ((yaUser && yaUser.displayName) ? yaUser.displayName : 'Пользователь');
    $('profileName').textContent = uname;
    if (typeof renderAvatarInto === 'function') renderAvatarInto($('profileAvatar'), uname, yaUser && yaUser.avatarUrl);
    else $('profileAvatar').textContent = uname.charAt(0).toUpperCase();
    lsSet(LS_KEYS.SETTINGS, s);
    syncSettingsUi();
  }

  function syncSettingsUi() {
    const s = state.settings;
    document.querySelectorAll('[data-set-theme]').forEach(b => b.classList.toggle('active', b.dataset.setTheme === state.theme));
    document.querySelectorAll('[data-set-accent]').forEach(b => b.classList.toggle('active', b.dataset.setAccent === (s.accent || 'mono')));
    document.querySelectorAll('[data-set-ff]').forEach(b => b.classList.toggle('active', b.dataset.setFf === s.fontFamily));
    document.querySelectorAll('[data-set-font]').forEach(b => b.classList.toggle('active', b.dataset.setFont === s.font));
    document.querySelectorAll('[data-set-radius]').forEach(b => b.classList.toggle('active', b.dataset.setRadius === s.radius));
    document.querySelectorAll('[data-set-density]').forEach(b => b.classList.toggle('active', b.dataset.setDensity === s.density));
    document.querySelectorAll('[data-set-tone]').forEach(b => b.classList.toggle('active', b.dataset.setTone === s.tone));
    document.querySelectorAll('[data-set-rate]').forEach(b => b.classList.toggle('active', Number(b.dataset.setRate) === Number(s.ttsRate)));
    document.querySelectorAll('[data-set-vframes]').forEach(b => b.classList.toggle('active', Number(b.dataset.setVframes) === Number(s.videoFrames || 4)));
    $('setUserName').value = s.userName || '';
    $('setCustomPrompt').value = s.customPrompt || '';
    setSwitch('swFollowups', s.showFollowups);
    setSwitch('swCodeLines', s.codeLines);
    setSwitch('swAutoMem', s.autoMemory);
    setSwitch('swHaptic', s.haptic);
    setSwitch($('swFoxCompanion'), state.settings.foxCompanion !== false); updateDeckBadge();
    setSwitch('swAutoTts', s.autoTts);
    setSwitch('swEnterSend', s.enterToSend);
    const totalMsgs = state.chats.reduce((acc, c) => acc + c.messages.length, 0);
    $('aboutStats').textContent = `Чатов: ${state.chats.length} · Сообщений: ${totalMsgs} · Хранилище: ${FoxDB.isReady() ? 'IndexedDB' : 'localStorage'} · Локальный дневной лимит: 50 запросов в сутки.`;
  }
  function setSwitch(id, on) { const el = $(id); if (!el) return; el.classList.toggle('on', !!on); el.setAttribute('aria-checked', on ? 'true' : 'false'); }

  let activeSettingsCat = null;

  function updateDiagnostics() {
    const diag = $('diagStatus');
    if (!diag) return;
    const idbOk = typeof indexedDB !== 'undefined' && (typeof idbReady === 'undefined' ? true : !!idbReady);
    const purifyOk = typeof window.DOMPurify !== 'undefined';
    const pdfOk = typeof window.pdfjsLib !== 'undefined';
    const katexOk = typeof window.katex !== 'undefined';
    const zipOk = typeof window.JSZip !== 'undefined';
    const onlineOk = navigator.onLine;
    const totalChats = state.chats.length;
    const totalMsgs = state.chats.reduce((s, c) => s + (c.messages ? c.messages.length : 0), 0);
    diag.innerHTML = [
      `Хранилище IndexedDB: <strong>${idbOk ? 'активно' : 'резервный режим'}</strong>`,
      `Защита XSS (DOMPurify): <strong>${purifyOk ? 'CDN' : 'встроенный санитайзер'}</strong>`,
      `Формулы (KaTeX): <strong>${katexOk ? 'загружен' : 'офлайн-резерв'}</strong> · PDF.js: <strong>${pdfOk ? 'да' : 'резерв'}</strong> · DOCX/XLSX: <strong>${zipOk ? 'да' : 'офлайн'}</strong>`,
      `Сеть: <strong>${onlineOk ? 'онлайн' : 'офлайн'}</strong> · Чатов: <strong>${totalChats}</strong> (сообщений: ${totalMsgs})`
    ].join('<br>');
  }

  function openSettingsRoot() {
    activeSettingsCat = null;
    $('settingsTitle').textContent = 'Настройки';
    $('btnSettingsBack').classList.remove('show');
    $('settingsSearch').style.display = '';
    $('settingsSearch').value = '';
    $('settingsRootList').classList.remove('hidden');
    document.querySelectorAll('#settingsModal [data-section]').forEach(sec => {
      sec.classList.add('hidden');
      sec.querySelectorAll('.settings-row').forEach(r => r.classList.remove('hidden-search'));
    });
    const emptyEl = $('settingsSearchEmpty');
    if (emptyEl) emptyEl.classList.add('hidden');
    setSwitch($('swSetIncognito'), state.incognito);
    updateDiagnostics();
  }

  function openSettingsCategory(catId, title) {
    activeSettingsCat = catId;
    $('settingsTitle').textContent = title || 'Настройки';
    $('btnSettingsBack').classList.add('show');
    $('settingsSearch').style.display = 'none';
    $('settingsRootList').classList.add('hidden');
    document.querySelectorAll('#settingsModal [data-section]').forEach(sec => {
      const match = sec.dataset.section === catId;
      sec.classList.toggle('hidden', !match);
      sec.querySelectorAll('.settings-row').forEach(r => r.classList.remove('hidden-search'));
    });
    const emptyEl = $('settingsSearchEmpty');
    if (emptyEl) emptyEl.classList.add('hidden');
    if (catId === 'privacy') setSwitch($('swSetIncognito'), state.incognito);
    if (catId === 'about') updateDiagnostics();
  }

  function filterSettings(group, query) {
    const q = (query || '').trim().toLowerCase();
    if (!q) {
      if (group && group !== 'all') {
        const btn = document.querySelector(`#settingsRootList [data-scat="${group}"]`);
        openSettingsCategory(group, btn ? btn.dataset.scatTitle : 'Настройки');
      } else {
        openSettingsRoot();
      }
      return;
    }
    $('settingsRootList').classList.add('hidden');
    let anySecVisible = false;
    document.querySelectorAll('#settingsModal [data-section]').forEach(sec => {
      let anyVisibleRow = false;
      sec.querySelectorAll('.settings-row').forEach(row => {
        const text = (row.textContent + ' ' + (row.dataset.skeys || '')).toLowerCase();
        const show = text.includes(q);
        row.classList.toggle('hidden-search', !show);
        if (show) anyVisibleRow = true;
      });
      sec.classList.toggle('hidden', !anyVisibleRow);
      if (anyVisibleRow) anySecVisible = true;
    });
    const emptyEl = $('settingsSearchEmpty');
    if (emptyEl) emptyEl.classList.toggle('hidden', anySecVisible);
  }

  function toggleManualFullscreen() {
    const el = document.documentElement;
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => showToast('Не удалось выйти из полноэкранного режима'));
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        showToast('Полноэкранный режим выключен');
      } else {
        if (el.requestFullscreen) el.requestFullscreen().then(() => showToast('Полноэкранный режим включён')).catch(() => showToast('Полноэкранный режим не поддерживается этим браузером'));
        else if (el.webkitRequestFullscreen) { el.webkitRequestFullscreen(); showToast('Полноэкранный режим включён'); }
        else showToast('Полноэкранный режим не поддерживается этим браузером');
      }
    } catch (e) { showToast('Полноэкранный режим недоступен'); }
  }

  /* ==================== CHAT MODEL & DRAFTS ==================== */
  function createChatObj(isIncog) {
    return { id: uid(), title: isIncog ? 'Инкогнито' : 'Новый чат', folder: 'Все', pinned: false, favorite: false, archived: false, createdAt: Date.now(), updatedAt: Date.now(), messages: [] };
  }
  function getActiveChat() {
    if (state.incognito) { if (!state.incognitoChat) state.incognitoChat = createChatObj(true); return state.incognitoChat; }
    let chat = state.chats.find(c => c.id === state.activeChatId && !c.archived);
    if (!chat) chat = state.chats.find(c => c.id === state.activeChatId);
    if (!chat) {
      chat = state.chats.find(c => !c.archived) || createChatObj(false);
      if (!state.chats.includes(chat)) state.chats.unshift(chat);
      state.activeChatId = chat.id;
      saveChats();
    }
    return chat;
  }
  function getMsgVersion(msg) { return msg.versions[Math.max(0, Math.min(msg.activeVersion || 0, msg.versions.length - 1))]; }
  function autoDetectFolder(text) {
    const t = text.toLowerCase();
    if (/(```|function |const |class |html|css|javascript|python|sql|код|скрипт|ошибк|баг|алгоритм)/i.test(t)) return 'Код';
    if (/(учёб|учеб|экзамен|реферат|формул|задач|теорем|конспект|курс|урок|тест|квиз)/i.test(t)) return 'Учёба';
    if (/(идея|идеи|придумай|концепт|сюжет|название|сценарий)/i.test(t)) return 'Идеи';
    if (/(работ|резюме|письмо|отчёт|отчет|проект|план|клиент|бизнес)/i.test(t)) return 'Работа';
    return 'Все';
  }
  function saveCurrentDraft() {
    if (state.incognito) return;
    const id = getActiveChat().id, v = elComposer.value;
    if (v) state.drafts[id] = v; else delete state.drafts[id];
    lsSet(LS_KEYS.DRAFTS, state.drafts);
  }
  function restoreCurrentDraft() {
    if (state.incognito) { elComposer.value = ''; autoResizeComposer(); return; }
    elComposer.value = state.drafts[getActiveChat().id] || '';
    autoResizeComposer(); setSendButtonState(); updateLocalCalc();
  }

  /* ==================== LOCAL CALCULATOR (0 API) ==================== */
  function updateLocalCalc() {
    const raw = elComposer.value.trim();
    if (!raw.startsWith('=') || raw.length < 3) { elCalcBar.classList.remove('show'); state.calcVal = ''; return; }
    const expr = raw.slice(1).replace(/,/g, '.').replace(/×/g, '*').replace(/÷/g, '/').trim();
    if (!/^[0-9+\-*/().%\s^]+$/.test(expr)) { elCalcBar.classList.remove('show'); state.calcVal = ''; return; }
    try {
      const safe = expr.replace(/\^/g, '**').replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
      const val = Function('"use strict"; return (' + safe + ')')();
      if (typeof val === 'number' && isFinite(val)) {
        state.calcVal = Number.isInteger(val) ? String(val) : String(Number(val.toFixed(6)));
        $('calcResult').textContent = '= ' + state.calcVal;
        elCalcBar.classList.add('show');
        return;
      }
    } catch (e) {}
    elCalcBar.classList.remove('show'); state.calcVal = '';
  }

  /* ==================== BOOKMARKS, PROMPTS, TOC, FILES LIBRARY & SHARE ==================== */
  function isBookmarked(msgId) { return state.bookmarks.some(b => b.msgId === msgId); }
  function toggleBookmark(msg) {
    const idx = state.bookmarks.findIndex(b => b.msgId === msg.id);
    if (idx !== -1) { state.bookmarks.splice(idx, 1); saveBookmarks(); showToast('Убрано из закладок'); }
    else {
      const v = getMsgVersion(msg), vis = msg.role === 'assistant' ? parseThinkText(v.text, '').visible : v.text;
      state.bookmarks.unshift({ id: uid(), msgId: msg.id, chatTitle: getActiveChat().title || 'Fox AI', text: vis || v.text || '', ts: Date.now() });
      saveBookmarks(); haptic(12); showToast('Сохранено в закладки');
    }
    renderMessages(); renderBookmarksList();
  }
  function renderBookmarksList() {
    const box = $('bookmarksList');
    if (!state.bookmarks.length) { box.innerHTML = '<div style="font-size:13px;color:var(--text-dim);padding:18px 4px;text-align:center;">Закладок пока нет</div>'; return; }
    box.innerHTML = state.bookmarks.map(b => `<div class="bm-card"><div class="bm-text">${escapeHtml(b.text)}</div><div class="bm-meta"><span>${escapeHtml(b.chatTitle)}</span><div style="display:flex;gap:6px;"><button class="code-btn" data-bm-read="${escapeHtml(b.id)}">Читать</button><button class="code-btn" data-bm-copy="${escapeHtml(b.id)}">Копировать</button><button class="code-btn" data-bm-del="${escapeHtml(b.id)}" aria-label="Удалить">×</button></div></div></div>`).join('');
  }
  function renderPromptsList() {
    $('promptsList').innerHTML = state.prompts.map(p => `<div class="mem-item"><div style="min-width:0;flex:1;"><div style="font-family:var(--font-mono);font-weight:700;font-size:12.5px;">${escapeHtml(p.cmd)}</div><div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${escapeHtml(p.text)}</div></div><button class="icon-btn" data-del-prompt="${escapeHtml(p.id)}" style="min-width:34px;min-height:34px;width:34px;height:34px;" aria-label="Удалить команду">×</button></div>`).join('');
  }
  function updateSlashMenu() {
    const val = elComposer.value;
    if (!val.startsWith('/') || val.includes('\n')) { elSlashMenu.classList.remove('open'); return; }
    const q = val.toLowerCase(), matches = state.prompts.filter(p => p.cmd.toLowerCase().startsWith(q));
    if (!matches.length) { elSlashMenu.classList.remove('open'); return; }
    elSlashMenu.innerHTML = matches.map(p => `<button class="slash-item" data-use-prompt="${escapeHtml(p.id)}"><span class="slash-cmd">${escapeHtml(p.cmd)}</span><span class="slash-desc">${escapeHtml(p.text)}</span></button>`).join('');
    elSlashMenu.classList.add('open');
  }

  function renderTocList() {
    const chat = getActiveChat(), box = $('tocList'), tab = state.tocTab || 'questions';
    let items = [];
    if (tab === 'questions') {
      items = chat.messages.filter(m => m.role === 'user').map((m, i) => ({ id: m.id, label: `${i + 1}. ${(getMsgVersion(m).text || '[Файлы]').replace(/\s+/g, ' ').trim()}` }));
    } else if (tab === 'code') {
      chat.messages.forEach(m => {
        const t = getMsgVersion(m).text || '';
        [...t.matchAll(/```([\w+-]*)[^\n]*\n/g)].filter(x => !['chart','kpi','timeline','quiz','cards','compare'].includes((x[1]||'').toLowerCase()))
          .forEach(x => items.push({ id: m.id, label: `[${(x[1] || 'code').toUpperCase()}] Блок кода` }));
      });
    } else {
      chat.messages.forEach(m => {
        const t = getMsgVersion(m).text || '';
        [...t.matchAll(/```(chart|kpi|timeline|mermaid|svg|cards|compare)[^\n]*\n/gi)]
          .forEach(x => items.push({ id: m.id, label: `[${x[1].toUpperCase()}] Визуализация` }));
      });
    }
    box.innerHTML = items.length
      ? items.map(it => `<button class="sheet-row-btn" data-toc-jump="${escapeHtml(it.id)}"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(it.label)}</span></button>`).join('')
      : '<div style="font-size:13px;color:var(--text-dim);padding:18px 4px;text-align:center;">Ничего не найдено</div>';
  }

  function renderFilesLibrary() {
    const q = ($('filesLibSearch').value || '').trim().toLowerCase();
    const items = [];
    state.chats.forEach(c => {
      c.messages.forEach(m => {
        const v = getMsgVersion(m);
        (v.attachments || []).forEach((att, aIdx) => {
          if (q && !String(att.name || '').toLowerCase().includes(q)) return;
          items.push({ chatId: c.id, chatTitle: c.title, msgId: m.id, aIdx, att });
        });
      });
    });
    const box = $('filesLibList');
    if (!items.length) {
      box.innerHTML = '<div style="font-size:13px;color:var(--text-dim);padding:18px 4px;text-align:center;">Вложений не найдено</div>';
      return;
    }
    box.innerHTML = items.map(it => {
      const safeThumbUrl = it.att.kind === 'image' ? sanitizeImageDataUrl(it.att.dataUrl) : '';
      const thumb = safeThumbUrl
        ? `<img src="${escapeHtml(safeThumbUrl)}" alt="${escapeHtml(it.att.name)}" style="width:40px;height:40px;object-fit:cover;border-radius:8px;flex-shrink:0;">`
        : `<div style="width:40px;height:40px;border-radius:8px;background:var(--surface-2);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;flex-shrink:0;">${escapeHtml((it.att.kind || 'DOC').toUpperCase())}</div>`;
      const meta = it.att.metaNote ? ` · ${escapeHtml(it.att.metaNote)}` : '';
      return `
        <div class="mem-item">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
            ${thumb}
            <div style="min-width:0;">
              <div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(it.att.name)}</div>
              <div style="font-size:11px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(it.chatTitle)}${meta}</div>
            </div>
          </div>
          <div style="display:flex;gap:4px;flex-shrink:0;">
            <button class="code-btn" data-flib-open="${escapeHtml(it.chatId)}:${escapeHtml(it.msgId)}:${it.aIdx}">Открыть</button>
            <button class="code-btn" data-flib-del="${escapeHtml(it.chatId)}:${escapeHtml(it.msgId)}:${it.aIdx}" aria-label="Удалить вложение">×</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function shareTextNative(text) {
    if (navigator.share) navigator.share({ title: 'Fox AI', text }).catch(err => { if (err && err.name !== 'AbortError') copyText(text); });
    else copyText(text);
  }

  function openBranchDiff(msg) {
    const curIdx = msg.activeVersion || 0, prevIdx = curIdx > 0 ? curIdx - 1 : (msg.versions.length > 1 ? 1 : 0);
    const oldLines = (parseThinkText(msg.versions[prevIdx].text, '').visible || '').split('\n');
    const newLines = (parseThinkText(msg.versions[curIdx].text, '').visible || '').split('\n');
    const oldSet = new Set(oldLines), newSet = new Set(newLines), diffOut = [];
    for (const l of oldLines) if (!newSet.has(l)) diffOut.push('<span class="diff-line diff-del">- ' + escapeHtml(l) + '</span>');
    for (const l of newLines) diffOut.push(!oldSet.has(l) ? '<span class="diff-line diff-add">+ ' + escapeHtml(l) + '</span>' : '<span class="diff-line">  ' + escapeHtml(l) + '</span>');
    $('diffTitle').textContent = `Сравнение: v${prevIdx + 1} → v${curIdx + 1}`;
    $('diffContent').innerHTML = diffOut.join('') || '<span class="diff-line">Версии совпадают</span>';
    openModal('diffModal');
  }

  /* ==================== LOCAL SMART MEMORY ==================== */
  const MEMORY_PATTERNS = [
    { re: /(?:меня зовут|моё имя|мое имя)\s+([А-ЯЁA-Zа-яёa-z-]{2,24})/i, fmt: m => 'Имя пользователя: ' + m[1] },
    { re: /(?:я работаю|работаю)\s+([^.,!?\n]{3,55})/i, fmt: m => 'Работает ' + m[1].trim() },
    { re: /(?:я учусь|учусь)\s+([^.,!?\n]{3,55})/i, fmt: m => 'Учится ' + m[1].trim() },
    { re: /(?:я живу в|живу в)\s+([^.,!?\n]{2,40})/i, fmt: m => 'Живёт в ' + m[1].trim() },
    { re: /(?:я программирую на|пишу на|использую язык)\s+([^.,!?\n]{2,45})/i, fmt: m => 'Пишет на ' + m[1].trim() },
    { re: /(?:мне нравится|я люблю|предпочитаю)\s+([^.,!?\n]{3,55})/i, fmt: m => 'Предпочитает: ' + m[1].trim() },
    { re: /(?:запомни(?:,?\s*что)?)\s+([^.!?\n]{4,90})/i, fmt: m => m[1].trim() }
  ];
  function detectMemoryFact(text) {
    if (state.incognito || !state.settings.autoMemory || !text || text.length < 6) return;
    for (const p of MEMORY_PATTERNS) {
      const m = text.match(p.re);
      if (m) {
        const fact = p.fmt(m);
        if (!state.memory.some(item => item.text.toLowerCase() === fact.toLowerCase())) {
          state.suggestedMemory = fact; elMemSuggestText.innerHTML = 'Запомнить: <strong>' + escapeHtml(fact) + '</strong>?'; elMemSuggestBar.classList.add('show'); return;
        }
      }
    }
  }
  function pruneExpiredMemory() {
    const now = Date.now();
    const before = state.memory.length;
    state.memory = state.memory.filter(m => !m.expiresAt || m.expiresAt > now);
    if (state.memory.length !== before) saveMemory();
    return state.memory;
  }
  function formatMemTtl(expiresAt) {
    if (!expiresAt) return '';
    const diffMs = expiresAt - Date.now();
    if (diffMs <= 0) return 'истёк';
    const hrs = Math.ceil(diffMs / 3600000);
    if (hrs < 24) return `ещё ${hrs} ч.`;
    const days = Math.ceil(diffMs / 86400000);
    return `ещё ${days} дн.`;
  }
  function addMemoryFact(fact, ttlDays) {
    const clean = String(fact || '').trim(); if (!clean) return;
    pruneExpiredMemory();
    if (state.memory.some(m => m.text.toLowerCase() === clean.toLowerCase())) { showToast('Уже есть в памяти'); return; }
    const days = Number(ttlDays) || 0;
    const expiresAt = days > 0 ? (Date.now() + days * 86400000) : null;
    state.memory.unshift({ id: uid(), text: clean, ts: Date.now(), expiresAt });
    saveMemory(); renderMemoryList();
    if (typeof window.__foxTrackQuest === 'function') window.__foxTrackQuest('memory');
    showToast(expiresAt ? `Сохранено в память (${formatMemTtl(expiresAt)})` : 'Сохранено в память Fox AI');
  }
  function renderMemoryList() {
    const list = $('memoryList');
    if (!list) return;
    pruneExpiredMemory();
    if (!state.memory.length) { list.innerHTML = '<div style="font-size:13px;color:var(--text-dim);padding:12px 4px;text-align:center;">Пока нет сохранённых фактов</div>'; return; }
    list.innerHTML = state.memory.map(item => {
      const ttlBadge = item.expiresAt ? `<span class="mem-ttl-badge">${escapeHtml(formatMemTtl(item.expiresAt))}</span>` : '';
      return `<div class="mem-item"><div class="mem-item-body"><span>${escapeHtml(item.text)}</span>${ttlBadge}</div><button class="icon-btn" data-del-mem="${escapeHtml(item.id)}" style="min-width:34px;min-height:34px;width:34px;height:34px;" aria-label="Удалить факт">×</button></div>`;
    }).join('');
  }

  /* ==================== SECURE SERVER API ROUTING (v7.0) ==================== */
  function buildClientPayload(chat, allowVision, isContinue, existingText) {
    const msgs = chat.messages;
    let startIdx = 0, summary = '';
    if (msgs.length > 12) {
      const older = msgs.slice(0, msgs.length - 10), summaryLines = [];
      for (const m of older) {
        const v = getMsgVersion(m), clean = (v.text || '').replace(/```[\s\S]*?```/g, '[код]').replace(/\s+/g, ' ').trim();
        if (clean) summaryLines.push((m.role === 'user' ? 'Пользователь: ' : 'Fox AI: ') + (clean.length > 120 ? clean.slice(0, 120) + '…' : clean));
      }
      if (summaryLines.length) summary = summaryLines.slice(-16).join('\n');
      startIdx = msgs.length - 10;
    }

    const outMsgs = [];
    for (let i = startIdx; i < msgs.length; i++) {
      const m = msgs[i], v = getMsgVersion(m);
      let textPart = v.text || '';
      const qStr = (typeof v.quote === 'string' && v.quote) ? v.quote : (typeof m.quote === 'string' ? m.quote : '');
      if (m.role === 'user' && qStr) textPart = `> ${qStr.slice(0, 300)}\n\n` + textPart;
      const atts = (Array.isArray(v.attachments) && v.attachments.length) ? v.attachments : (Array.isArray(m.attachments) ? m.attachments : []);
      if (m.role === 'user' && atts.length) {
        const docNotes = [];
        const imgParts = [];
        for (const a of atts.slice(0, MAX_ATTACHMENTS_PER_MSG)) {
          const kind = a.kind || a.type || 'text';
          const safeImg = kind === 'image' ? sanitizeImageDataUrl(a.dataUrl) : '';
          const docText = typeof a.content === 'string' ? a.content : (typeof a.extractedText === 'string' ? a.extractedText : '');
          if (safeImg && allowVision) imgParts.push({ type: 'image_url', image_url: { url: safeImg } });
          else if (docText) docNotes.push(`[Файл: ${a.name}${a.metaNote ? ' (' + a.metaNote + ')' : ''}]\n${docText.slice(0, 14000)}`);
          else if (kind === 'image') docNotes.push(`[Изображение: ${a.name}]`);
        }
        if (docNotes.length) textPart = (textPart ? textPart + '\n\n' : '') + docNotes.join('\n\n');
        if (imgParts.length) {
          outMsgs.push({ role: 'user', content: [{ type: 'text', text: textPart || 'Проанализируй вложение.' }, ...imgParts] });
          continue;
        }
      }
      if (textPart.trim()) outMsgs.push({ role: m.role, content: textPart });
    }

    if (isContinue) {
      const tail = String(existingText || '').slice(-220);
      const insideCode = hasUnclosedCodeFence(existingText);
      const fence = '`' + '`' + '`';
      const contInstr = insideCode
        ? 'Продолжи код СТРОГО со следующего символа сразу после фрагмента ниже. НЕ повторяй уже написанные строки и НЕ открывай заново блок ' + fence + '. Закрой блок ' + fence + ' в самом конце, когда код будет полностью завершён.\n\nКонец предыдущего фрагмента:\n' + tail
        : 'Продолжи предыдущий ответ точно с того места, где он прервался. Не повторяй уже написанное.\n\nКонец предыдущего фрагмента:\n' + tail;
      outMsgs.push({ role: 'user', content: contInstr });
    }

    let projectContext = '';
    if (chat && chat.projectId) {
      const proj = state.projects.find(p => p.id === chat.projectId);
      if (proj) {
        projectContext = `Активный проект «${proj.name}»:`;
        if (proj.instructions) projectContext += '\nИнструкции проекта: ' + proj.instructions;
        if (proj.files && proj.files.length) {
          projectContext += '\nФайлы базы знаний проекта:\n' + proj.files.map(f => `--- ${f.name} ---\n${(f.content || '').slice(0, 4000)}`).join('\n\n');
        }
      }
    }

    return {
      taskType: detectTaskType(chat),
      mode: state.mode,
      tone: state.settings.tone,
      formatPreset: state.formatPreset,
      customPrompt: (state.settings.customPrompt || '').trim(),
      projectContext,
      memory: (!state.incognito && pruneExpiredMemory().length) ? state.memory.slice(0, 15).map(m => m.text) : [],
      summary,
      messages: outMsgs,
      isContinuation: !!isContinue,
      studyPhoto: !!window.__foxStudyPhotoMode,
      socraticMode: !!window.__foxSocraticMode
    };
  }

  function detectTaskType(chat) {
    const lastUser = [...chat.messages].reverse().find(m => m.role === 'user');
    const lastAtts = lastUser ? (getMsgVersion(lastUser).attachments || lastUser.attachments || []) : [];
    if (lastAtts.some(a => (a.kind || a.type) === 'image' && sanitizeImageDataUrl(a.dataUrl))) return 'vision';
    const txt = (lastUser ? (getMsgVersion(lastUser).text || '') : '').toLowerCase();
    if (state.mode === 'deep' || /(?:^|[^а-яёa-z0-9])(код|code|html|css|js|javascript|python|sql|react|vue|алгоритм|рефактор|ошибк|баг|api|json|svg|график|таблиц|сравн|квиз|калькулятор|флеш-?карточк)(?![а-яёa-z0-9])/.test(txt)) return 'code';
    return 'fast';
  }

  function hasUnclosedCodeFence(text) {
    const matches = String(text || '').match(/^```/gm);
    return !!(matches && matches.length % 2 === 1);
  }

  function mergeContinuationText(existing, addition) {
    if (!addition) return existing;
    if (!existing) return addition;
    let add = addition;
    if (hasUnclosedCodeFence(existing)) {
      add = add.replace(/^\s*```[\w+-]*\s*\n/, '');
    }
    const maxCheck = Math.min(160, existing.length, add.length);
    for (let len = maxCheck; len >= 12; len--) {
      if (existing.endsWith(add.slice(0, len))) return existing + add.slice(len);
    }
    return existing + add;
  }

  async function streamCompletion(chat, onChunk, signal, isContinue, existingText) {
    const taskType = detectTaskType(chat);
    const payload = buildClientPayload(chat, taskType === 'vision', isContinue, existingText);
    const res = await fetch(FOX_API_ENDPOINT, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      signal,
      body: JSON.stringify(payload)
    });

    if (res.status === 401) {
      window.__foxAuthUser = null;
      syncYandexAuthUi();
      showAuthGate('Сессия истекла — войдите через Яндекс ID снова', true);
      throw new Error('UNAUTHORIZED');
    }
    if (res.status === 429) {
      let msg = 'Превышен лимит запросов. Попробуйте позже.';
      try { const j = await res.json(); if (j && j.message) msg = j.message; } catch {}
      showToast(msg);
      throw new Error('RATE_LIMIT');
    }
    if (!res.ok || !res.body) {
      let srvMsg = '';
      try { const j = await res.json(); if (j && j.message) srvMsg = String(j.message); } catch {}
      const err = new Error(srvMsg || ('HTTP_' + res.status));
      err.userMessage = srvMsg;
      throw err;
    }

    const qLimit = Number(res.headers.get('X-Fox-Quota-Limit'));
    if (Number.isFinite(qLimit) && qLimit >= 50) DAILY_LIMIT = qLimit;
    const qUsed = Number(res.headers.get('X-Fox-Quota-Used'));
    if (Number.isFinite(qUsed) && qUsed >= 0) {
      state.quota.count = Math.min(DAILY_LIMIT, qUsed);
      lsSet(LS_KEYS.QUOTA, state.quota);
      syncQuota();
    }

    const reader = res.body.getReader(), decoder = new TextDecoder('utf-8');
    let buffer = '', gotAnyToken = false, finishReason = null;

    const processLine = rawLine => {
      const line = rawLine.trim(); if (!line || !line.startsWith('data:')) return;
      const dataStr = line.slice(5).trim(); if (dataStr === '[DONE]') return;
      try {
        const json = JSON.parse(dataStr); if (json.error) throw new Error('API_ERR');
        const choice = json.choices && json.choices[0];
        if (!choice) return;
        if (choice.finish_reason) finishReason = choice.finish_reason;
        const delta = choice.delta; if (!delta) return;
        const reasoning = delta.reasoning || delta.reasoning_content || '', content = delta.content || '';
        if (reasoning || content) { gotAnyToken = true; onChunk({ content, reasoning }); }
      } catch (e) { if (e.message === 'API_ERR') throw e; }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        buffer += decoder.decode();
        if (buffer.trim()) processLine(buffer);
        break;
      }
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n'); buffer = lines.pop() || '';
      for (const rawLine of lines) processLine(rawLine);
    }
    if (!gotAnyToken) throw new Error('EMPTY_STREAM');
    return { finishReason };
  }

  function parseThinkText(rawText, extraThink) {
    let thinkParts = []; if (extraThink) thinkParts.push(extraThink);
    let visible = rawText || '', isThinkingOpen = false;
    const closedRe = /<\s*(?:re)?(?:think|thought|reasoning)\s*>([\s\S]*?)<\s*\/\s*(?:re)?(?:think|thought|reasoning)\s*>/gi;
    visible = visible.replace(closedRe, (_, inner) => { if (inner.trim()) thinkParts.push(inner.trim()); return ''; });
    const openMatch = visible.match(/<\s*(?:re)?(?:think|thought|reasoning)\s*>/i);
    if (openMatch) {
      isThinkingOpen = true;
      const tail = visible.slice(openMatch.index + openMatch[0].length);
      if (tail.trim()) thinkParts.push(tail.trim());
      visible = visible.slice(0, openMatch.index);
    }
    visible = visible.replace(/<\s*\/?\s*(?:re)?(?:think|thought|reasoning)\s*>/gi, '');
    visible = visible.replace(/\[\[FOLLOWUPS:[\s\S]*?(?:\]\]|$)/gi, '');
    return { visible: visible.trim(), think: '', isThinkingOpen };
  }

  /* ==================== CHARTS (6 TYPES + MULTI-SERIES + PNG EXPORT) ==================== */
  function renderChartSvg(cfg, overrideType, sorted) {
    const type = (overrideType || cfg.type || 'bar').toLowerCase();
    const unit = cfg.unit ? String(cfg.unit) : '';
    const hasSeries = Array.isArray(cfg.series) && cfg.series.length > 1;
    const rawLabels = Array.isArray(cfg.labels) ? cfg.labels.map(String) : [];
    if (!rawLabels.length) return '';

    if (hasSeries && (type === 'bar' || type === 'line' || type === 'area')) {
      const series = cfg.series.slice(0, 3).map(sr => ({ name: String(sr.name || 'Ряд'), values: rawLabels.map((_, i) => Number((sr.values || [])[i]) || 0) }));
      const maxVal = Math.max(...series.flatMap(sr => sr.values), 1);
      const W = 440, H = 250, padL = 38, padR = 18, padT = 22, padB = 54, plotW = W - padL - padR, plotH = H - padT - padB;
      let grid = '', body = '', legend = '';
      for (let i = 0; i <= 4; i++) {
        const y = padT + (plotH / 4) * i;
        grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3" stroke-width="1"/><text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="var(--text-dim)" font-size="10" font-family="sans-serif">${Math.round(maxVal * (1 - i / 4))}</text>`;
      }
      const opacities = [0.95, 0.55, 0.3], dashes = ['', '5,3', '2,3'];
      if (type === 'bar') {
        const slot = plotW / rawLabels.length, grpW = Math.min(48, slot * 0.72), bw = Math.max(6, (grpW - (series.length - 1) * 3) / series.length);
        rawLabels.forEach((lbl, li) => {
          const gx = padL + li * slot + (slot - grpW) / 2;
          series.forEach((sr, si) => {
            const v = sr.values[li], bh = Math.max(3, (Math.max(0, v) / maxVal) * plotH), x = gx + si * (bw + 3), y = padT + plotH - bh;
            body += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="var(--text)" fill-opacity="${opacities[si]}" style="cursor:pointer;" data-viz-tip="${escapeHtml(`${lbl} · ${sr.name}: ${v}${unit}`)}"/>`;
          });
          body += `<text x="${(gx + grpW / 2).toFixed(1)}" y="${padT + plotH + 16}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="sans-serif">${escapeHtml(lbl.slice(0, 9))}</text>`;
        });
      } else {
        const step = rawLabels.length > 1 ? plotW / (rawLabels.length - 1) : plotW / 2;
        series.forEach((sr, si) => {
          const pts = sr.values.map((v, i) => ({ x: padL + (rawLabels.length > 1 ? i * step : plotW / 2), y: padT + plotH - (Math.max(0, v) / maxVal) * plotH, v, lbl: rawLabels[i] }));
          if (type === 'area') body += `<path d="M${pts[0].x.toFixed(1)},${padT + plotH} ${pts.map(pt => `L${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')} L${pts[pts.length - 1].x.toFixed(1)},${padT + plotH} Z" fill="var(--text)" fill-opacity="${0.08 + (2 - si) * 0.03}"/>`;
          body += `<polyline points="${pts.map(pt => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')}" fill="none" stroke="var(--text)" stroke-opacity="${opacities[si]}" stroke-width="2" ${dashes[si] ? `stroke-dasharray="${dashes[si]}"` : ''}/>`;
          pts.forEach(pt => { body += `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="4" fill="var(--bg)" stroke="var(--text)" stroke-opacity="${opacities[si]}" stroke-width="1.8" style="cursor:pointer;" data-viz-tip="${escapeHtml(`${pt.lbl} · ${sr.name}: ${pt.v}${unit}`)}"/>`; });
        });
        rawLabels.forEach((lbl, i) => { body += `<text x="${(padL + (rawLabels.length > 1 ? i * step : plotW / 2)).toFixed(1)}" y="${padT + plotH + 16}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="sans-serif">${escapeHtml(lbl.slice(0, 9))}</text>`; });
      }
      const legStep = Math.min(130, plotW / series.length);
      series.forEach((sr, si) => { const lx = padL + si * legStep; legend += `<rect x="${lx}" y="${H - 18}" width="10" height="10" rx="2" fill="var(--text)" fill-opacity="${opacities[si]}"/><text x="${lx + 15}" y="${H - 9}" fill="var(--text-muted)" font-size="11" font-family="sans-serif">${escapeHtml(sr.name.slice(0, 14))}</text>`; });
      return `<svg viewBox="0 0 ${W} ${H}">${grid}${body}${legend}</svg>`;
    }

    const baseVals = hasSeries ? (cfg.series[0].values || []) : (cfg.values || []);
    let pairs = rawLabels.map((l, i) => ({ label: l, val: Number(baseVals[i]) || 0 }));
    if (sorted) pairs = [...pairs].sort((a, b) => b.val - a.val);
    const values = pairs.map(p => p.val), total = values.reduce((s, v) => s + Math.max(0, v), 0) || 1, maxVal = Math.max(...values, 1);
    const W = 440, H = type === 'hbar' ? Math.max(180, pairs.length * 34 + 30) : 230;

    if (type === 'donut' || type === 'pie') {
      const cx = 115, cy = 115, R = 80, rIn = type === 'donut' ? 46 : 0, shades = ['var(--text)', '#b8b8b8', '#8a8a8a', '#636363', '#424242', '#2a2a2a'];
      let angle = -Math.PI / 2, paths = '', legend = '';
      pairs.forEach((p, idx) => {
        const v = Math.max(0, p.val), pct = Math.round((v / total) * 100), slice = (v / total) * Math.PI * 2;
        const x1 = cx + R * Math.cos(angle), y1 = cy + R * Math.sin(angle), x3 = cx + rIn * Math.cos(angle), y3 = cy + rIn * Math.sin(angle);
        angle += slice;
        const x2 = cx + R * Math.cos(angle), y2 = cy + R * Math.sin(angle), x4 = cx + rIn * Math.cos(angle), y4 = cy + rIn * Math.sin(angle);
        const lg = slice > Math.PI ? 1 : 0, fill = shades[idx % shades.length], tip = escapeHtml(`${p.label}: ${p.val}${unit} (${pct}%)`);
        const d = rIn > 0 ? `M${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 ${lg},1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x4.toFixed(1)},${y4.toFixed(1)} A${rIn},${rIn} 0 ${lg},0 ${x3.toFixed(1)},${y3.toFixed(1)} Z` : `M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 ${lg},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`;
        paths += `<path d="${d}" fill="${fill}" stroke="var(--bg)" stroke-width="2" style="cursor:pointer;" data-viz-tip="${tip}"/>`;
        if (idx < 7) { const ly = 38 + idx * 24; legend += `<g style="cursor:pointer;" data-viz-tip="${tip}"><rect x="218" y="${ly - 10}" width="11" height="11" rx="2.5" fill="${fill}" stroke="var(--border-strong)" stroke-width="0.8"/><text x="236" y="${ly}" fill="var(--text)" font-size="11.5" font-family="sans-serif">${escapeHtml(p.label.slice(0, 14))}: ${p.val}${escapeHtml(unit)}</text></g>`; }
      });
      return `<svg viewBox="0 0 ${W} ${H}">${paths}${type === 'donut' ? `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700" font-family="sans-serif">${Math.round(total)}${escapeHtml(unit)}</text>` : ''}${legend}</svg>`;
    }

    if (type === 'radar') {
      const cx = 220, cy = 115, R = 82, n = Math.max(3, pairs.length); let web = '', axes = '', dots = ''; const polyPts = [];
      for (let ring = 1; ring <= 4; ring++) { const rr = (R / 4) * ring, pts = []; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / n; pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`); } web += `<polygon points="${pts.join(' ')}" fill="none" stroke="var(--border)" stroke-width="1"/>`; }
      pairs.forEach((p, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / n, ax = cx + R * Math.cos(a), ay = cy + R * Math.sin(a), vr = (Math.max(0, p.val) / maxVal) * R, px = cx + vr * Math.cos(a), py = cy + vr * Math.sin(a);
        polyPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        axes += `<line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="var(--border)" stroke-width="1"/><text x="${(cx + (R + 18) * Math.cos(a)).toFixed(1)}" y="${(cy + (R + 14) * Math.sin(a) + 4).toFixed(1)}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="sans-serif">${escapeHtml(p.label.slice(0, 10))}</text>`;
        dots += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="var(--bg)" stroke="var(--text)" stroke-width="2" style="cursor:pointer;" data-viz-tip="${escapeHtml(`${p.label}: ${p.val}${unit}`)}"/>`;
      });
      return `<svg viewBox="0 0 ${W} ${H}">${web}${axes}<polygon points="${polyPts.join(' ')}" fill="var(--text)" fill-opacity="0.16" stroke="var(--text)" stroke-width="2"/>${dots}</svg>`;
    }

    if (type === 'hbar') {
      const padL = 96, padR = 50, padT = 16, plotW = W - padL - padR; let rows = '';
      pairs.forEach((p, i) => {
        const y = padT + i * 34, bw = Math.max(4, (Math.max(0, p.val) / maxVal) * plotW), tip = escapeHtml(`${p.label}: ${p.val}${unit} (${Math.round((Math.max(0, p.val) / total) * 100)}%)`);
        rows += `<g style="cursor:pointer;" data-viz-tip="${tip}"><text x="${padL - 8}" y="${y + 16}" text-anchor="end" fill="var(--text-muted)" font-size="11.5" font-family="sans-serif">${escapeHtml(p.label.slice(0, 12))}</text><rect x="${padL}" y="${y + 3}" width="${plotW}" height="18" rx="5" fill="var(--surface-2)"/><rect x="${padL}" y="${y + 3}" width="${bw.toFixed(1)}" height="18" rx="5" fill="var(--text)" fill-opacity="${0.92 - (i % 3) * 0.14}"/><text x="${(padL + bw + 6).toFixed(1)}" y="${y + 16}" fill="var(--text)" font-size="11" font-weight="600" font-family="sans-serif">${p.val}${escapeHtml(unit)}</text></g>`;
      });
      return `<svg viewBox="0 0 ${W} ${H}">${rows}</svg>`;
    }

    const padL = 38, padR = 18, padT = 22, padB = 34, plotW = W - padL - padR, plotH = H - padT - padB; let grid = '';
    for (let i = 0; i <= 4; i++) { const y = padT + (plotH / 4) * i; grid += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border)" stroke-dasharray="3,3" stroke-width="1"/><text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="var(--text-dim)" font-size="10" font-family="sans-serif">${Math.round(maxVal * (1 - i / 4))}</text>`; }
    if (type === 'line' || type === 'area') {
      const step = pairs.length > 1 ? plotW / (pairs.length - 1) : plotW / 2;
      const pts = pairs.map((p, i) => ({ x: padL + (pairs.length > 1 ? i * step : plotW / 2), y: padT + plotH - (Math.max(0, p.val) / maxVal) * plotH, p }));
      const polyPts = pts.map(pt => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ');
      const areaD = `M${pts[0].x.toFixed(1)},${padT + plotH} ${pts.map(pt => `L${pt.x.toFixed(1)},${pt.y.toFixed(1)}`).join(' ')} L${pts[pts.length - 1].x.toFixed(1)},${padT + plotH} Z`;
      const dots = pts.map(pt => `<g style="cursor:pointer;" data-viz-tip="${escapeHtml(`${pt.p.label}: ${pt.p.val}${unit}`)}"><circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="5" fill="var(--bg)" stroke="var(--text)" stroke-width="2"/><text x="${pt.x.toFixed(1)}" y="${(pt.y - 9).toFixed(1)}" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600" font-family="sans-serif">${pt.p.val}${escapeHtml(unit)}</text><text x="${pt.x.toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="sans-serif">${escapeHtml(pt.p.label.slice(0, 9))}</text></g>`).join('');
      return `<svg viewBox="0 0 ${W} ${H}">${grid}${type === 'area' ? `<path d="${areaD}" fill="var(--text)" fill-opacity="0.14"/>` : ''}<polyline points="${polyPts}" fill="none" stroke="var(--text)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
    }
    const slot = plotW / pairs.length, barW = Math.min(40, Math.max(14, slot * 0.56)); let bars = '';
    pairs.forEach((p, i) => {
      const bh = Math.max(3, (Math.max(0, p.val) / maxVal) * plotH), x = padL + i * slot + (slot - barW) / 2, y = padT + plotH - bh;
      bars += `<g style="cursor:pointer;" data-viz-tip="${escapeHtml(`${p.label}: ${p.val}${unit} (${Math.round((Math.max(0, p.val) / total) * 100)}%)`)}"><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="5" fill="var(--text)" fill-opacity="${0.92 - (i % 3) * 0.14}"/><text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="var(--text)" font-size="10.5" font-weight="600" font-family="sans-serif">${p.val}${escapeHtml(unit)}</text><text x="${(x + barW / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="sans-serif">${escapeHtml(p.label.slice(0, 9))}</text></g>`;
    });
    return `<svg viewBox="0 0 ${W} ${H}">${grid}${bars}</svg>`;
  }

  function exportChartPng(chId) {
    const svgEl = $('chartBody_' + chId)?.querySelector('svg'); if (!svgEl) return;
    const cs = getComputedStyle(document.documentElement);
    let svgStr = svgEl.outerHTML;
    ['--bg','--surface','--surface-2','--border','--border-strong','--text','--text-muted','--text-dim'].forEach(v => {
      svgStr = svgStr.replace(new RegExp('var\\(' + v + '\\)', 'g'), cs.getPropertyValue(v).trim() || '#888');
    });
    if (!svgStr.includes('xmlns=')) svgStr = svgStr.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    const img = new Image(), url = URL.createObjectURL(new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' }));
    img.onload = () => {
      const vb = (svgEl.getAttribute('viewBox') || '0 0 440 230').split(/\s+/).map(Number);
      const c = document.createElement('canvas'); c.width = (vb[2] || 440) * 2; c.height = (vb[3] || 230) * 2;
      const ctx = c.getContext('2d'); ctx.fillStyle = cs.getPropertyValue('--bg').trim() || '#000'; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
      c.toBlob(b => { if (!b) return; const pu = URL.createObjectURL(b), a = document.createElement('a'); a.href = pu; a.download = 'fox-ai-chart.png'; document.body.appendChild(a); a.click(); document.body.removeChild(a); setTimeout(() => URL.revokeObjectURL(pu), 1000); showToast('График сохранён (.png)'); }, 'image/png');
    };
    img.src = url;
  }

  /* ==================== SYNTAX, MERMAID, MATH & SANITIZED MARKDOWN ==================== */
  function highlightCode(code, lang, withLines) {
    const l = (lang || '').toLowerCase();
    if (l === 'diff' || l === 'patch') {
      return code.split('\n').map(line => {
        const esc = escapeHtml(line);
        if (line.startsWith('+++') || line.startsWith('---') || line.startsWith('@@')) return '<span class="diff-line diff-hunk">' + esc + '</span>';
        if (line.startsWith('+')) return '<span class="diff-line diff-add">' + esc + '</span>';
        if (line.startsWith('-')) return '<span class="diff-line diff-del">' + esc + '</span>';
        return '<span class="diff-line">' + esc + '</span>';
      }).join('');
    }
    const esc = escapeHtml(code), tokens = [];
    const hold = html => { const idx = tokens.length; tokens.push(html); return '\u0000TOK' + idx + '\u0000'; };
    let out = esc
      .replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*|#[^\n]*)/g, m => hold('<span class="tok-com">' + m + '</span>'))
      .replace(/(&quot;(?:\\.|[^&])*?&quot;|&#39;(?:\\.|[^&])*?&#39;|`(?:\\.|[^`])*`)/g, m => hold('<span class="tok-str">' + m + '</span>'))
      .replace(/(&lt;\/?[a-zA-Z][\w-]*)/g, m => hold('<span class="tok-tag">' + m + '</span>'))
      .replace(/\b(const|let|var|function|return|if|else|for|while|switch|case|break|continue|class|extends|new|try|catch|finally|throw|async|await|import|export|from|default|def|elif|pass|with|as|lambda|yield|SELECT|FROM|WHERE|INSERT|UPDATE|DELETE|JOIN|CREATE|TABLE|public|private|static|void|int|float|bool|string|struct|enum|interface|type|fun|val|data|object|override)\b/g, m => '<span class="tok-kw">' + m + '</span>')
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>')
      .replace(/\u0000TOK(\d+)\u0000/g, (_, i) => tokens[Number(i)]);
    out = out.replace(/(#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*[0-9.]+)?\s*\))/g, c => `<span class="code-color-dot" style="background:${c}"></span>${c}`);
    return withLines ? out.split('\n').map(line => '<span class="cl">' + (line || ' ') + '</span>').join('') : out;
  }

  function renderMermaidSvg(code) {
    const lines = code.trim().split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('%%'));
    if (!lines.length) return '';
    const first = lines[0].toLowerCase();
    if (first.startsWith('pie')) {
      const items = []; for (let i = 1; i < lines.length; i++) { const m = lines[i].match(/"([^"]+)"\s*:\s*([\d.]+)/); if (m) items.push({ label: m[1], val: parseFloat(m[2]) || 0 }); }
      return renderChartSvg({ type: 'donut', labels: items.map(x => x.label), values: items.map(x => x.val) }, 'donut');
    }
    const isLR = /\bLR\b/i.test(first), nodes = new Map(), edges = [];
    function registerNode(raw) {
      const m = raw.trim().match(/^([A-Za-z0-9_]+)(?:\s*(\[([^\]]+)\]|\(([^)]+)\)|\{([^}]+)\}))?/);
      if (!m) return null;
      const id = m[1], label = m[3] || m[4] || m[5] || id, shape = m[4] ? 'round' : (m[5] ? 'diamond' : 'rect');
      if (!nodes.has(id)) nodes.set(id, { id, label: label.replace(/^["']|["']$/g, ''), shape, level: 0 });
      else if (m[3] || m[4] || m[5]) { const n = nodes.get(id); n.label = label.replace(/^["']|["']$/g, ''); n.shape = shape; }
      return id;
    }
    for (let i = 1; i < lines.length; i++) {
      const line = lines[i], match = line.match(/(-->|---|==>|-.->)(?:\|([^|]+)\|)?/);
      if (match) { const parts = line.split(match[0]); if (parts.length >= 2) { const from = registerNode(parts[0]), to = registerNode(parts[1]); if (from && to) edges.push({ from, to, label: (match[2] || '').trim() }); } }
      else registerNode(line);
    }
    const nodeArr = Array.from(nodes.values()); if (!nodeArr.length) return '';
    for (let pass = 0; pass < nodeArr.length; pass++) for (const e of edges) { const a = nodes.get(e.from), b = nodes.get(e.to); if (a && b && b.level <= a.level) b.level = a.level + 1; }
    const levels = new Map(); for (const n of nodeArr) { if (!levels.has(n.level)) levels.set(n.level, []); levels.get(n.level).push(n); }
    const nodeW = 136, nodeH = 42, gapX = 36, gapY = 54; let maxW = 0, maxH = 0;
    levels.forEach((arr, lvl) => arr.forEach((n, idx) => {
      if (isLR) { n.x = 24 + lvl * (nodeW + gapX); n.y = 24 + idx * (nodeH + 26); } else { n.x = 24 + idx * (nodeW + gapX); n.y = 24 + lvl * (nodeH + gapY); }
      maxW = Math.max(maxW, n.x + nodeW + 24); maxH = Math.max(maxH, n.y + nodeH + 24);
    }));
    let svgEdges = '', svgNodes = '';
    for (const e of edges) {
      const a = nodes.get(e.from), b = nodes.get(e.to); if (!a || !b) continue;
      const x1 = isLR ? a.x + nodeW : a.x + nodeW / 2, y1 = isLR ? a.y + nodeH / 2 : a.y + nodeH;
      const x2 = isLR ? b.x : b.x + nodeW / 2, y2 = isLR ? b.y + nodeH / 2 : b.y;
      svgEdges += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="currentColor" stroke-width="1.5" marker-end="url(#foxArrow)"/>`;
      if (e.label) svgEdges += `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 4}" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">${escapeHtml(e.label)}</text>`;
    }
    for (const n of nodeArr) {
      const cx = n.x + nodeW / 2, cy = n.y + nodeH / 2;
      if (n.shape === 'diamond') svgNodes += `<polygon points="${cx},${n.y - 4} ${n.x + nodeW + 4},${cy} ${cx},${n.y + nodeH + 4} ${n.x - 4},${cy}" fill="var(--surface-2)" stroke="currentColor" stroke-width="1.5"/>`;
      else svgNodes += `<rect x="${n.x}" y="${n.y}" width="${nodeW}" height="${nodeH}" rx="${n.shape === 'round' ? 20 : 8}" fill="var(--surface-2)" stroke="currentColor" stroke-width="1.5"/>`;
      svgNodes += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="currentColor" font-size="12" font-family="sans-serif">${escapeHtml(n.label.slice(0, 18))}</text>`;
    }
    return `<svg viewBox="0 0 ${Math.max(240, maxW)} ${Math.max(120, maxH)}" width="${Math.max(240, maxW)}" height="${Math.max(120, maxH)}"><defs><marker id="foxArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs>${svgEdges}${svgNodes}</svg>`;
  }

  function renderMathExpr(expr, displayMode) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        return window.katex.renderToString(String(expr || '').trim(), { displayMode: !!displayMode, throwOnError: false, trust: false, strict: 'ignore' });
      } catch (e) {}
    }
    let s = escapeHtml(expr.trim());
    const greek = { '\\\\alpha':'α','\\\\beta':'β','\\\\gamma':'γ','\\\\delta':'δ','\\\\epsilon':'ε','\\\\theta':'θ','\\\\lambda':'λ','\\\\mu':'μ','\\\\pi':'π','\\\\sigma':'σ','\\\\phi':'φ','\\\\omega':'ω','\\\\Delta':'Δ','\\\\Sigma':'Σ','\\\\Omega':'Ω','\\\\infty':'∞','\\\\pm':'±','\\\\times':'×','\\\\cdot':'·','\\\\div':'÷','\\\\leq':'≤','\\\\geq':'≥','\\\\neq':'≠','\\\\approx':'≈','\\\\to':'→','\\\\sum':'∑','\\\\int':'∫' };
    for (const [k, v] of Object.entries(greek)) s = s.replace(new RegExp(k + '\\b', 'g'), v);
    s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="math-frac"><span class="math-frac-num">$1</span><span class="math-frac-den">$2</span></span>');
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, '<span class="math-sqrt">√<span class="math-sqrt-body">$1</span></span>');
    s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/\^([a-zA-Z0-9+-])/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>').replace(/_([a-zA-Z0-9+-])/g, '<sub>$1</sub>');
    return s;
  }

  function replaceInlineMath(str) {
    if (!str || str.indexOf('$') === -1) return str;
    let out = '', i = 0, n = str.length;
    while (i < n) {
      const ch = str[i];
      if (ch === '\\' && i + 1 < n && str[i + 1] === '$') {
        out += '$'; i += 2; continue;
      }
      if (ch === '$') {
        if (i + 1 < n && str[i + 1] === '$') { out += '$$'; i += 2; continue; }
        const prev = i > 0 ? str[i - 1] : '';
        const next = i + 1 < n ? str[i + 1] : '';
        if (!next || next === ' ' || next === '\t' || next === '\n' || prev === '$') {
          out += ch; i++; continue;
        }
        let j = i + 1, found = -1;
        while (j < n && str[j] !== '\n') {
          if (str[j] === '\\' && j + 1 < n) { j += 2; continue; }
          if (str[j] === '$') {
            if (j + 1 < n && str[j + 1] === '$') { found = -1; break; }
            found = j; break;
          }
          j++;
        }
        if (found > i + 1) {
          const expr = str.slice(i + 1, found);
          const trimmedEnds = expr[0] !== ' ' && expr[expr.length - 1] !== ' ';
          const looksLikeCurrency = /^\d+[\d.,]*\s+[а-яА-ЯёЁa-zA-Z]{2,}/.test(expr);
          if (trimmedEnds && !looksLikeCurrency) {
            out += '<span class="math-inline">' + renderMathExpr(expr) + '</span>';
            i = found + 1;
            continue;
          }
        }
      }
      out += ch; i++;
    }
    return out;
  }

  function renderMarkdown(md, msgId, isLiveStreaming) {
    if (!md) return '';
    const blocks = [], safeMid = safeId(msgId);
    let localCodeIdx = 0, localChartIdx = 0, localTableIdx = 0, localCardIdx = 0;
    const hold = html => { const i = blocks.length; blocks.push(html); return '\n@@BLOCK_' + i + '@@\n'; };

    const buildCodeWindow = (langRaw, codeRaw, isOpenLive, isUnclosed) => {
      const lang = (langRaw || 'code').toLowerCase().replace(/[^a-z0-9+-]/g, '');
      const cleanCode = codeRaw.replace(/\n$/, ''), lineCount = cleanCode ? cleanCode.split('\n').length : 0;
      const cid = 'c_' + safeMid + '_' + (++localCodeIdx);
      codeStore.set(cid, { code: cleanCode, lang, msgId: safeMid });

      const safeParseLooseJson = (rawStr) => {
        const cleaned = String(rawStr || '')
          .replace(/^\s*\/\/.*$/gm, '')
          .replace(/\/\*[\s\S]*?\*\//g, '')
          .replace(/,\s*([}\]])/g, '$1')
          .trim();
        return JSON.parse(cleaned);
      };

      if (!isOpenLive && lang === 'chart') {
        try {
          const rawCfg = safeParseLooseJson(cleanCode);
          const cfg = Object.assign({}, rawCfg);
          if (!Array.isArray(cfg.values) && Array.isArray(cfg.data)) cfg.values = cfg.data;
          if (!Array.isArray(cfg.series) && Array.isArray(cfg.datasets)) {
            cfg.series = cfg.datasets.map(ds => ({ name: ds.label || ds.name || 'Данные', values: ds.data || ds.values || [] }));
          }
          if (!Array.isArray(cfg.labels) && Array.isArray(cfg.x)) cfg.labels = cfg.x;
          if (!Array.isArray(cfg.values) && Array.isArray(cfg.y)) cfg.values = cfg.y;
          const chId = 'ch_' + safeMid + '_' + (++localChartIdx), curType = (cfg.type || 'bar').toLowerCase();
          chartStore.set(chId, { cfg, type: curType, sorted: false });
          const svg = renderChartSvg(cfg, curType, false);
          if (svg) {
            const types = [['bar','Столбцы'],['hbar','Полосы'],['line','Линия'],['area','Область'],['donut','Кольцо'],['radar','Радар']];
            return hold(`<div class="viz-card" data-chart-card="${chId}"><div class="viz-head"><span class="viz-title">${ICONS.chart}<span>${escapeHtml(cfg.title || 'Визуализация')}</span></span><div class="code-tools"><button class="code-btn" data-chart-sort="${chId}" aria-label="Сортировать">${ICONS.sort}</button><button class="code-btn" data-viz-zoom="chart:${chId}">Зум</button><button class="code-btn" data-dl-chart-png="${chId}">PNG</button><button class="code-btn" data-dl-chart="${chId}" aria-label="Скачать SVG">${ICONS.download}</button></div></div><div class="viz-type-bar" id="chartTabs_${chId}">${types.map(([t, l]) => `<button class="viz-pill ${curType === t ? 'active' : ''}" data-chart-type="${chId}:${t}">${l}</button>`).join('')}</div><div class="viz-body" id="chartBody_${chId}">${svg}</div><div class="viz-tooltip" id="chartTip_${chId}">Нажмите на элемент графика</div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'cards') {
        try {
          const fc = safeParseLooseJson(cleanCode), arr = fc.cards || (Array.isArray(fc) ? fc : []);
          if (arr.length) {
            const fcid = 'fc_' + safeMid + '_' + (++localCardIdx);
            cardStore.set(fcid, { cards: arr, idx: 0, flipped: false, known: new Set() });
            return hold(`<div class="fc-card" data-fc="${fcid}"><div class="fc-head"><span>${escapeHtml(fc.title || 'Флеш-карточки')}</span><div style="display:flex;align-items:center;gap:8px;"><span id="fcMeta_${fcid}" style="color:var(--text-muted);font-weight:500;">1 / ${arr.length} · Знаю 0</span><button class="code-btn" data-save-deck="${fcid}" style="height:24px;font-size:11px;padding:0 8px;">В колоду SM-2</button></div></div><div class="fc-stage" data-fc-flip="${fcid}"><span class="fc-side-tag" id="fcSide_${fcid}">Вопрос · нажмите, чтобы перевернуть</span><div class="fc-text" id="fcTxt_${fcid}">${escapeHtml(arr[0].front || '')}</div></div><div class="fc-foot"><div style="display:flex;gap:5px;"><button class="code-btn" data-fc-nav="${fcid}:-1" aria-label="Назад">‹</button><button class="code-btn" data-fc-nav="${fcid}:1" aria-label="Вперёд">›</button></div><div style="display:flex;gap:5px;"><button class="code-btn" data-fc-mark="${fcid}:0">Повторить</button><button class="code-btn primary" data-fc-mark="${fcid}:1">Знаю</button></div></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'compare') {
        try {
          const cmp = safeParseLooseJson(cleanCode), L = cmp.left || [], R = cmp.right || [];
          if (L.length || R.length) {
            return hold(`<div class="cmp-card">${cmp.title ? `<div class="cmp-title">${escapeHtml(cmp.title)}</div>` : ''}<div class="cmp-grid"><div class="cmp-col"><div class="cmp-col-head">${escapeHtml(cmp.leftTitle || 'Плюсы')}</div>${L.map(x => `<div class="cmp-item"><span class="cmp-mark">+</span><span>${escapeHtml(x)}</span></div>`).join('')}</div><div class="cmp-col"><div class="cmp-col-head">${escapeHtml(cmp.rightTitle || 'Минусы')}</div>${R.map(x => `<div class="cmp-item"><span class="cmp-mark">−</span><span>${escapeHtml(x)}</span></div>`).join('')}</div></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'kpi') {
        try {
          const items = safeParseLooseJson(cleanCode);
          if (Array.isArray(items) && items.length) return hold('<div class="kpi-grid">' + items.map(it => `<div class="kpi-tile"><span class="kpi-label">${escapeHtml(it.label || '')}</span><span class="kpi-val">${escapeHtml(it.value || '')}</span>${it.delta ? `<span class="kpi-delta">${escapeHtml(it.delta)}</span>` : ''}</div>`).join('') + '</div>');
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'timeline') {
        try {
          const tl = safeParseLooseJson(cleanCode), items = Array.isArray(tl) ? tl : (tl.items || []);
          if (items.length) return hold(`<div class="tl-card">${tl.title ? `<div class="tl-title">${escapeHtml(tl.title)}</div>` : ''}<div class="tl-list">${items.map(it => `<div class="tl-item">${it.date ? `<div class="tl-date">${escapeHtml(it.date)}</div>` : ''}<div class="tl-head">${escapeHtml(it.title || '')}</div>${it.desc ? `<div class="tl-desc">${escapeHtml(it.desc)}</div>` : ''}</div>`).join('')}</div></div>`);
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'quiz') {
        try {
          const qz = safeParseLooseJson(cleanCode), qs = qz.questions || [];
          if (qs.length) {
            const qid = 'qz_' + (++codeCounter);
            return hold(`<div class="quiz-card" data-quiz="${qid}"><div class="quiz-head"><span>${escapeHtml(qz.title || 'Мини-тест')}</span><span id="qscore_${qid}" style="font-size:12px;color:var(--text-muted);">0 / ${qs.length}</span></div><div class="quiz-body">${qs.map((q, qi) => `<div data-qitem="${qid}:${qi}" data-ans="${Number(q.answer) || 0}"><div class="quiz-q">${qi + 1}. ${escapeHtml(q.q || '')}</div><div class="quiz-opts">${(q.options || []).map((opt, oi) => `<button class="quiz-opt" data-qopt="${qid}:${qi}:${oi}">${escapeHtml(opt)}</button>`).join('')}</div>${q.explain ? `<div class="quiz-explain" id="qexp_${qid}_${qi}">${escapeHtml(q.explain)}</div>` : ''}</div>`).join('')}</div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'calc') {
        try {
          const cfg = safeParseLooseJson(cleanCode);
          const inputs = Array.isArray(cfg.inputs) ? cfg.inputs.slice(0, 8) : [];
          const outputs = Array.isArray(cfg.outputs) ? cfg.outputs.slice(0, 6) : [];
          if (inputs.length && outputs.length) {
            const calcId = 'calc_' + safeMid + '_' + (++codeCounter);
            const initVars = {};
            inputs.forEach(inp => { initVars[String(inp.id || 'x')] = Number(inp.value ?? inp.min ?? 0); });
            window.__foxCalcStore = window.__foxCalcStore || new Map();
            window.__foxCalcStore.set(calcId, { inputs, outputs, vars: initVars });
            const rowsHtml = inputs.map(inp => {
              const vid = escapeHtml(String(inp.id || 'x'));
              const mn = Number(inp.min ?? 0), mx = Number(inp.max ?? 100), st = Number(inp.step ?? 1), vl = Number(inp.value ?? mn);
              const unit = inp.unit ? ' ' + escapeHtml(String(inp.unit)) : '';
              return `<div class="calc-row"><div class="calc-row-top"><span class="calc-row-label">${escapeHtml(inp.label || vid)}</span><span class="calc-row-val" data-calc-val="${vid}">${vl}${unit}</span></div><input type="range" class="calc-slider" data-calc-id="${calcId}" data-calc-var="${vid}" min="${mn}" max="${mx}" step="${st}" value="${vl}"></div>`;
            }).join('');
            const resHtml = outputs.map((out, oi) => {
              const val = evalSafeCalcFormula(out.formula || '0', initVars);
              const fmtVal = Number.isFinite(val) ? (Math.round(val * 100) / 100).toLocaleString('ru-RU') : '—';
              const unit = out.unit ? ' ' + escapeHtml(String(out.unit)) : '';
              return `<div class="calc-res-tile"><div class="calc-res-label">${escapeHtml(out.label || 'Результат')}</div><div class="calc-res-val" data-calc-out="${oi}">${fmtVal}${unit}</div></div>`;
            }).join('');
            return hold(`<div class="calc-card" data-calc-id="${calcId}"><div class="calc-head"><span>${escapeHtml(cfg.title || 'Калькулятор')}</span><span style="font-size:11px;color:var(--text-muted);font-weight:500;">Интерактивный расчёт</span></div><div class="calc-body">${rowsHtml}<div class="calc-results">${resHtml}</div></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'stepper') {
        try {
          const st = safeParseLooseJson(cleanCode);
          const steps = Array.isArray(st) ? st : (Array.isArray(st.steps) ? st.steps : []);
          if (steps.length) {
            const sid = 'st_' + safeMid + '_' + (++codeCounter);
            window.__foxStepperStore = window.__foxStepperStore || new Map();
            window.__foxStepperStore.set(sid, { title: st.title || 'Пошаговый гайд', steps, idx: 0, done: new Set() });
            const first = steps[0] || {};
            return hold(`<div class="stepper-card" data-stepper="${sid}"><div class="stepper-head"><span>${escapeHtml(st.title || 'Пошаговый гайд')}</span><span data-st-role="meta" style="font-size:11.5px;color:var(--text-muted);font-weight:500;">Шаг 1 из ${steps.length}</span></div><div class="stepper-bar"><div class="stepper-bar-fill" data-st-role="fill" style="width:${Math.round(100 / steps.length)}%;"></div></div><div class="stepper-body"><div class="stepper-step-num" data-st-role="num">Шаг 1</div><div class="stepper-step-title" data-st-role="title">${escapeHtml(first.title || '')}</div><div class="stepper-step-desc" data-st-role="desc">${escapeHtml(first.desc || '')}</div></div><div class="stepper-foot"><div style="display:flex;gap:6px;"><button class="code-btn" data-stepper-nav="${sid}:-1">Назад</button><button class="code-btn" data-stepper-nav="${sid}:1">Далее</button></div><button class="code-btn primary" data-stepper-done="${sid}" data-st-role="done">Выполнено</button></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'diff') {
        const diffLines = cleanCode.split('\n').map(line => {
          const cls = line.startsWith('+') && !line.startsWith('+++') ? 'add'
            : (line.startsWith('-') && !line.startsWith('---') ? 'del'
              : (line.startsWith('@@') ? 'hunk' : ''));
          return `<div class="diff-line ${cls}">${escapeHtml(line)}</div>`;
        }).join('');
        return hold(`<div class="diff-card"><div class="diff-head"><span>Изменения (Diff)</span><button class="code-btn" data-copy-code="${cid}" aria-label="Копировать">${ICONS.copy}</button></div><div class="diff-lines">${diffLines}</div></div>`);
      }

      if (!isOpenLive && lang === 'slides') {
        try {
          const deck = safeParseLooseJson(cleanCode);
          const slides = Array.isArray(deck.slides) ? deck.slides.slice(0, 15) : [];
          if (slides.length) {
            const did = 'dk_' + safeMid + '_' + (++codeCounter);
            window.__foxDeckStore = window.__foxDeckStore || new Map();
            const theme = ['dark', 'light', 'warm', 'ocean'].includes(deck.theme) ? deck.theme : 'dark';
            window.__foxDeckStore.set(did, { title: deck.title || 'Презентация', theme, slides, idx: 0 });
            const innerHtml = renderSlideStageHtml(slides[0], 0, slides.length);
            return hold(`<div class="deck-card" data-deck="${did}"><div class="deck-head"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(deck.title || 'Презентация')}</span><div style="display:flex;gap:5px;flex-shrink:0;"><button class="code-btn" data-deck-pptx="${did}">PPTX</button><button class="code-btn" data-deck-html="${did}">HTML</button></div></div><div class="deck-progress"><div class="deck-progress-fill" data-dk-role="fill" style="width:${Math.round(100 / slides.length)}%;"></div></div><div class="deck-stage theme-${theme}" data-dk-role="stage">${innerHtml}</div><div class="deck-foot"><span data-dk-role="meta" style="font-size:12px;color:var(--text-muted);font-weight:600;">Слайд 1 из ${slides.length}</span><div style="display:flex;gap:6px;"><button class="code-btn" data-deck-nav="${did}:-1">Назад</button><button class="code-btn primary" data-deck-nav="${did}:1">Далее</button></div></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'mindmap') {
        try {
          let mm;
          if (cleanCode.trim().startsWith('{')) {
            mm = safeParseLooseJson(cleanCode);
          } else {
            const ls = cleanCode.split('\n').filter(x => x.trim());
            mm = { title: (ls[0] || 'Карта мыслей').replace(/^[-*#]+\s*/, ''), children: ls.slice(1).map(x => ({ label: x.replace(/^[\s-*]+/, '') })) };
          }
          const renderMmNode = (node, depth) => {
            const kids = Array.isArray(node.children) ? node.children : [];
            const lbl = escapeHtml(String(node.label || node.title || node.name || ''));
            if (!lbl) return '';
            return `<li class="mm-node"><div class="mm-row depth-${Math.min(depth, 2)}" data-mm-toggle="1">${kids.length ? '<span class="mm-caret">▾</span>' : '<span class="mm-caret">•</span>'}<span>${lbl}</span></div>${kids.length ? `<ul>${kids.map(k => renderMmNode(k, depth + 1)).join('')}</ul>` : ''}</li>`;
          };
          const rootHtml = renderMmNode({ label: mm.title || 'Интеллект-карта', children: mm.children || [] }, 0);
          return hold(`<div class="v16-card"><div class="v16-head"><span>${escapeHtml(mm.title || 'Интеллект-карта')}</span><button class="code-btn" data-mm-all="1">Свернуть / Развернуть</button></div><div class="v16-body"><ul class="mm-tree">${rootHtml}</ul></div></div>`);
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'map') {
        try {
          const mp = safeParseLooseJson(cleanCode);
          const pts = Array.isArray(mp.points) ? mp.points.filter(p => p && p.name) : [];
          if (pts.length) {
            const mapId = 'mp_' + safeMid + '_' + (++codeCounter);
            window.__foxMapStore = window.__foxMapStore || new Map();
            window.__foxMapStore.set(mapId, { title: mp.title || 'Маршрут', points: pts, day: 'all', activeIdx: 0, zoom: 1 });
            const days = [...new Set(pts.map(p => p.day).filter(Boolean))];
            const dayBtns = days.length > 1
              ? `<div class="map-days"><button class="viz-pill active" data-map-day="${mapId}:all">Все</button>${days.map(d => `<button class="viz-pill" data-map-day="${mapId}:${escapeHtml(String(d))}">День ${escapeHtml(String(d))}</button>`).join('')}</div>`
              : '';
            return hold(`<div class="v16-card" data-map-id="${mapId}"><div class="v16-head"><span>${escapeHtml(mp.title || 'Интерактивная карта')}</span><div style="display:flex;gap:5px;"><button class="code-btn" data-map-zoom="${mapId}:1">+</button><button class="code-btn" data-map-zoom="${mapId}:-1">−</button></div></div>${dayBtns}<div class="v16-body"><div class="map-stage" id="mapStage_${mapId}">${renderFoxMapSvg(mapId)}</div><div class="map-info" id="mapInfo_${mapId}"><strong>1. ${escapeHtml(pts[0].name)}</strong>${pts[0].note ? ' — ' + escapeHtml(pts[0].note) : ''}</div></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'clarify') {
        try {
          const cf = safeParseLooseJson(cleanCode);
          const qs = Array.isArray(cf.questions) ? cf.questions.slice(0, 4) : [];
          if (qs.length) {
            const cTitle = escapeHtml(cf.title || 'Уточним пару деталей');
            const rowsHtml = qs.map((q, qi) => {
              const opts = Array.isArray(q.options) ? q.options.slice(0, 5) : [];
              const chips = opts.map(opt => `<button type="button" class="clarify-chip" data-clarify-q="${qi}" data-clarify-val="${escapeHtml(String(opt))}">${escapeHtml(String(opt))}</button>`).join('');
              return `<div class="clarify-q" data-clarify-label="${escapeHtml(String(q.label || ('Вопрос ' + (qi + 1))))}"><div class="clarify-q-label">${escapeHtml(String(q.label || ''))}</div><div class="clarify-chips">${chips}</div></div>`;
            }).join('');
            return hold(`<div class="fox-clarify-card"><div class="clarify-head">${cTitle}</div>${rowsHtml}<div class="clarify-foot"><input type="text" class="clarify-custom-input" placeholder="Своё уточнение (необязательно)..."><button type="button" class="clarify-submit-btn">Показать точный ответ</button></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'flashcards') {
        try {
          const fc = safeParseLooseJson(cleanCode);
          const cards = Array.isArray(fc.cards) ? fc.cards.filter(c => c && (c.front || c.q)).slice(0, 24) : [];
          if (cards.length) {
            const fcId = 'fc_' + safeMid + '_' + (++codeCounter);
            window.__foxFlashcardStore = window.__foxFlashcardStore || new Map();
            const normCards = cards.map(c => ({
              front: String(c.front || c.q || '').trim(),
              back: String(c.back || c.a || '').trim(),
              hint: String(c.hint || '').trim()
            }));
            window.__foxFlashcardStore.set(fcId, {
              title: String(fc.title || 'Флеш-карточки'),
              cards: normCards,
              queue: normCards.map((_, i) => i),
              pos: 0,
              known: new Set(),
              hard: new Set(),
              flipped: false,
              showHint: false
            });
            return hold(`<div class="fox-fc-card" data-fc-card="${fcId}"><div class="fc-head"><span class="fc-title">${escapeHtml(fc.title || 'Флеш-карточки')}</span><button type="button" class="fc-vault-btn" data-fc-vault="${fcId}" title="Сохранить колоду в Офлайн-сейф">В сейф</button></div><div class="fc-progress-track"><div class="fc-progress-fill" data-fc-prog="${fcId}" style="width:0%"></div></div><div class="fc-stage" data-fc-stage="${fcId}"></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'decision') {
        try {
          const dm = safeParseLooseJson(cleanCode);
          const criteria = Array.isArray(dm.criteria) ? dm.criteria.slice(0, 6) : [];
          const options = Array.isArray(dm.options) ? dm.options.slice(0, 6) : [];
          if (criteria.length && options.length) {
            const dmId = 'dm_' + safeMid + '_' + (++codeCounter);
            window.__foxDecisionStore = window.__foxDecisionStore || new Map();
            const normCrit = criteria.map((c, idx) => {
              const pw = parseFloat(String(c.weight != null ? c.weight : 70));
              const safeW = Number.isFinite(pw) ? Math.max(0, Math.min(100, Math.round(pw))) : 70;
              return {
                id: String(c.id || ('c' + idx)),
                label: String(c.label || c.name || ('Критерий ' + (idx + 1))),
                weight: safeW
              };
            });
            const normOpts = options.map(o => ({
              name: String(o.name || o.title || 'Вариант'),
              note: String(o.note || o.desc || ''),
              scores: (o.scores && typeof o.scores === 'object') ? o.scores : {}
            }));
            window.__foxDecisionStore.set(dmId, { title: String(dm.title || 'Пульт выбора'), criteria: normCrit, options: normOpts });
            const slidersHtml = normCrit.map(c =>
              `<label class="dm-slider-row"><span class="dm-crit-label">${escapeHtml(c.label)}</span><input type="range" class="dm-range" min="0" max="100" step="5" value="${c.weight}" data-dm-id="${dmId}" data-dm-crit="${escapeHtml(c.id)}"><span class="dm-weight-val" data-dm-wval="${escapeHtml(c.id)}">${c.weight}%</span></label>`
            ).join('');
            return hold(`<div class="fox-decision-card" data-dm-card="${dmId}"><div class="dm-head">${escapeHtml(dm.title || 'Пульт выбора')}</div><div class="dm-sliders">${slidersHtml}</div><div class="dm-results" data-dm-results="${dmId}"></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'kanban') {
        try {
          const kb = safeParseLooseJson(cleanCode);
          let cols = Array.isArray(kb.columns) ? kb.columns : [
            { title: 'Сделать', items: kb.todo || [] },
            { title: 'В процессе', items: kb.doing || [] },
            { title: 'Готово', items: kb.done || [] }
          ];
          cols = cols.slice(0, 4).map(c => ({ title: String(c.title || 'Колонка'), items: (Array.isArray(c.items) ? c.items : []).map(String) }));
          if (cols.some(c => c.items.length)) {
            const kbId = 'kb_' + safeMid + '_' + (++codeCounter);
            window.__foxKanbanStore = window.__foxKanbanStore || new Map();
            window.__foxKanbanStore.set(kbId, { title: kb.title || 'Канбан-доска', columns: cols });
            return hold(`<div class="v16-card" data-kb-id="${kbId}"><div class="v16-head"><span>${escapeHtml(kb.title || 'Канбан-доска')}</span><span style="font-size:11px;color:var(--text-muted);font-weight:500;">Нажмите на задачу, чтобы переместить</span></div><div id="kbGrid_${kbId}">${renderFoxKanbanHtml(kbId)}</div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'palette') {
        try {
          const raw = safeParseLooseJson(cleanCode);
          const list = Array.isArray(raw) ? raw : (Array.isArray(raw.colors) ? raw.colors : []);
          const colors = list.map(c => typeof c === 'string' ? { hex: c, name: '' } : { hex: String(c.hex || c.color || '#60a5fa'), name: String(c.name || '') }).filter(c => /^#[0-9a-fA-F]{3,8}$/.test(c.hex));
          if (colors.length) {
            const swatches = colors.map(c => {
              const lum = getHexLuminance(c.hex);
              const badge = lum > 0.45 ? 'AA Тёмн.' : 'AAA Свет.';
              return `<button type="button" class="pal-swatch" data-copy-hex="${escapeHtml(c.hex.toUpperCase())}"><div class="pal-color" style="background:${escapeHtml(c.hex)};"><span class="pal-contrast">${badge}</span></div><div class="pal-meta"><div class="pal-hex">${escapeHtml(c.hex.toUpperCase())}</div>${c.name ? `<div class="pal-name">${escapeHtml(c.name)}</div>` : ''}</div></button>`;
            }).join('');
            return hold(`<div class="v16-card"><div class="v16-head"><span>${escapeHtml(raw.title || 'Цветовая палитра')}</span><span style="font-size:11px;color:var(--text-muted);font-weight:500;">Тап по цвету — копировать HEX</span></div><div class="v16-body"><div class="pal-grid">${swatches}</div></div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && (lang === 'recipe' || lang === 'workout')) {
        try {
          const rc = safeParseLooseJson(cleanCode);
          const items = Array.isArray(rc.ingredients) ? rc.ingredients : (Array.isArray(rc.exercises) ? rc.exercises : []);
          const steps = Array.isArray(rc.steps) ? rc.steps : [];
          if (items.length || steps.length) {
            const recId = 'rc_' + safeMid + '_' + (++codeCounter);
            const mins = Math.max(1, Number(rc.timeMin || rc.minutes || 10));
            window.__foxRecipeStore = window.__foxRecipeStore || new Map();
            window.__foxRecipeStore.set(recId, {
              kind: lang, title: rc.title || (lang === 'workout' ? 'Тренировка' : 'Рецепт'),
              servings: Number(rc.servings || 1), mult: 1, items, steps,
              baseSec: Math.round(mins * 60), remSec: Math.round(mins * 60), running: false, timerId: null
            });
            return hold(`<div class="v16-card" data-rec-id="${recId}"><div class="v16-head"><span>${escapeHtml(rc.title || (lang === 'workout' ? 'Тренировка' : 'Рецепт'))}</span><span style="font-size:11px;color:var(--text-muted);">${mins} мин</span></div><div class="v16-body" id="recBody_${recId}">${renderFoxRecipeHtml(recId)}</div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'gantt') {
        try {
          const gt = safeParseLooseJson(cleanCode);
          const tasks = Array.isArray(gt.tasks) ? gt.tasks : (Array.isArray(gt) ? gt : []);
          if (tasks.length) {
            const maxEnd = Math.max(...tasks.map(t => (Number(t.start) || 1) + (Number(t.duration) || 1) - 1), 4);
            const palette = ['#60a5fa', '#a78bfa', '#34d399', '#fbbf24', '#f472b6', '#38bdf8'];
            const unit = escapeHtml(String(gt.unit || 'нед.'));
            const rows = tasks.map((t, i) => {
              const st = Math.max(1, Number(t.start) || 1);
              const dur = Math.max(1, Number(t.duration) || 1);
              const leftPct = ((st - 1) / maxEnd) * 100;
              const widthPct = Math.max(8, (dur / maxEnd) * 100);
              const col = /^#[0-9a-fA-F]{3,6}$/.test(String(t.color || '')) ? t.color : palette[i % palette.length];
              return `<div class="gantt-row"><div class="gantt-label" title="${escapeHtml(t.name || '')}">${escapeHtml(t.name || 'Этап')}</div><div class="gantt-track"><div class="gantt-bar" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%;background:${col};">${dur} ${unit}</div></div></div>`;
            }).join('');
            return hold(`<div class="v16-card"><div class="v16-head"><span>${escapeHtml(gt.title || 'Календарный план (Гант)')}</span><span style="font-size:11px;color:var(--text-muted);">Всего: ${maxEnd} ${unit}</span></div><div class="v16-body gantt-wrap">${rows}</div></div>`);
          }
        } catch (e) {}
      }

      if (!isOpenLive && lang === '3d') {
        try {
          const cfg = cleanCode.trim().startsWith('{') ? safeParseLooseJson(cleanCode) : { shape: cleanCode.trim() || 'cube' };
          const shapeMap = { 'куб': 'cube', 'пирамида': 'pyramid', 'сфера': 'sphere', 'шар': 'sphere', 'тор': 'torus', 'бублик': 'torus', 'днк': 'dna', 'поверхность': 'surface', 'волна': 'surface' };
          const rawShape = String(cfg.shape || cfg.model || cfg.type || 'cube').toLowerCase().trim();
          const normShape = shapeMap[rawShape] || rawShape;
          const d3Id = 'd3_' + safeMid + '_' + (++codeCounter);
          window.__fox3dStore = window.__fox3dStore || new Map();
          window.__fox3dStore.set(d3Id, {
            title: cfg.title || 'Интерактивная 3D-сцена',
            shape: normShape,
            color: /^#[0-9a-fA-F]{3,6}$/.test(String(cfg.color || '')) ? cfg.color : '#60a5fa',
            wireframe: !!cfg.wireframe,
            rotX: 0.48, rotY: 0.65, autoSpin: true, raf: null
          });
          const shapes = [['cube','Куб'],['pyramid','Пирамида'],['sphere','Сфера'],['torus','Тор'],['dna','ДНК'],['surface','z=f(x,y)']];
          const curSh = window.__fox3dStore.get(d3Id).shape;
          return hold(`<div class="v16-card" data-3d-id="${d3Id}"><div class="v16-head"><span>${escapeHtml(cfg.title || '3D-модель')}</span><div style="display:flex;gap:5px;"><button class="code-btn" data-3d-spin="${d3Id}">Пауза</button><button class="code-btn" data-3d-wire="${d3Id}">Каркас</button></div></div><div class="viz-type-bar">${shapes.map(([s,l]) => `<button class="viz-pill ${curSh === s ? 'active' : ''}" data-3d-shape="${d3Id}:${s}">${l}</button>`).join('')}</div><div class="v16-body"><div class="fox-3d-stage"><canvas class="fox-3d-canvas" id="cv3d_${d3Id}" data-3d-id="${d3Id}" width="520" height="230"></canvas><span class="fox-3d-hint">Покрутите пальцем или мышкой</span></div></div></div>`);
        } catch (e) {}
      }

      if (!isOpenLive && lang === 'mermaid') {
        const svg = renderMermaidSvg(cleanCode);
        if (svg) return hold(`<div class="diagram-card"><div class="code-win-bar"><div class="code-win-left"><span class="code-win-dots"><i></i><i></i><i></i></span><span class="code-win-meta">MERMAID</span></div><div class="code-tools"><button class="code-btn" data-viz-zoom="card">Зум</button><button class="code-btn" data-copy-code="${cid}" aria-label="Копировать">${ICONS.copy}</button><button class="code-btn" data-dl-code="${cid}" aria-label="Скачать">${ICONS.download}</button></div></div><div class="diagram-canvas">${svg}</div></div>`);
      }

      if (!isOpenLive && lang === 'svg' && /<svg[\s\S]*<\/svg>/i.test(cleanCode)) {
        const safeSvg = sanitizeSvg(cleanCode);
        return hold(`<div class="diagram-card"><div class="code-win-bar"><div class="code-win-left"><span class="code-win-dots"><i></i><i></i><i></i></span><span class="code-win-meta">SVG</span></div><div class="code-tools"><button class="code-btn" data-viz-zoom="card">Зум</button><button class="code-btn primary" data-open-ide="${cid}">${ICONS.play}<span>IDE</span></button><button class="code-btn" data-copy-code="${cid}" aria-label="Копировать">${ICONS.copy}</button><button class="code-btn" data-dl-code="${cid}" aria-label="Скачать">${ICONS.download}</button></div></div><div class="diagram-canvas" style="filter:grayscale(1);">${safeSvg}</div></div>`);
      }

      const canPreview = ['html', 'htm', 'svg', 'widget'].includes(lang);
      const showLn = state.settings.codeLines && lang !== 'diff' && lang !== 'patch';
      const highlighted = highlightCode(cleanCode, lang, showLn);
      const isLongCode = !isOpenLive && lineCount > 16;
      const liveBadge = isOpenLive ? '<span class="code-win-live-tag">Пишет код…</span>' : (isUnclosed ? `<span class="code-win-cut-tag">${lineCount} стр. · не завершён</span>` : `<span class="code-win-meta">${lineCount} стр.</span>`);
      return hold(`
        <div class="code-window ${isOpenLive ? 'live-writing' : ''} ${isLongCode ? 'long-collapsed' : ''}" id="cw_${cid}">
          <div class="code-win-bar">
            <div class="code-win-left"><span class="code-win-dots"><i></i><i></i><i></i></span><span class="code-lang">${escapeHtml(lang)}</span>${liveBadge}</div>
            <div class="code-tools">
              ${canPreview && !isOpenLive ? `<button class="code-btn primary" data-open-ide="${cid}">${ICONS.play}<span>IDE</span></button>` : ''}
              <button class="code-btn" data-fold-code="${cid}" aria-label="Свернуть код">${ICONS.fold}</button>
              <button class="code-btn" data-expand-code="${cid}" aria-label="Открыть код на весь экран">${ICONS.reader}</button>
              <button class="code-btn" data-wrap-code="${cid}" aria-label="Перенос строк">${ICONS.wrap}</button>
              <button class="code-btn" data-copy-code="${cid}" aria-label="Копировать код">${ICONS.copy}</button>
              <button class="code-btn" data-dl-code="${cid}" aria-label="Скачать код">${ICONS.download}</button>
            </div>
          </div>
          <div class="code-win-body" ${isOpenLive ? 'data-live-code-scroll="1"' : ''}><pre class="code-pre ${showLn ? 'show-ln' : ''}" id="pre_${cid}"><code>${highlighted}</code></pre></div>
          ${isLongCode ? `<button class="code-expand-long-btn" data-expand-long="${cid}">Развернуть полностью (${lineCount} стр.)</button>` : ''}
        </div>
      `);
    };

    let text = md.replace(/```([\w+-]*)[^\n]*\n([\s\S]*?)```/g, (_, langRaw, code) => buildCodeWindow(langRaw, code, false));
    text = text.replace(/```([\w+-]*)[^\n]*\n([\s\S]*)$/, (_, langRaw, code) => buildCodeWindow(langRaw, code, !!isLiveStreaming, true));
    text = text.replace(/:::details\s+([^\n]+)\n([\s\S]*?)\n:::/g, (_, title, body) => hold(`<details class="fox-spoiler"><summary>${escapeHtml(title.trim())}</summary><div class="fox-spoiler-body"><p>${escapeHtml(body.trim()).replace(/\n/g, '<br>')}</p></div></details>`));
    text = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => hold('<div class="math-block">' + renderMathExpr(expr, true) + '</div>'));
    text = escapeHtml(text);
    text = replaceInlineMath(text);
    text = text.replace(/`([^`\n]+)`/g, '<code class="inline-code">$1</code>');

    text = text.replace(/((?:^\|.+\|\s*\n)+)/gm, tableBlock => {
      const rows = tableBlock.trim().split('\n').map(r => r.trim());
      if (rows.length < 2 || !/^\|[\s:|-]+\|$/.test(rows[1])) return tableBlock;
      const parseRow = r => r.slice(1, -1).split('|').map(c => c.trim());
      const headers = parseRow(rows[0]), bodyRows = rows.slice(2).map(parseRow);
      const tid = 'tb_' + safeMid + '_' + (++localTableIdx);
      tableStore.set(tid, [headers, ...bodyRows].map(r => r.map(c => '"' + c.replace(/"/g, '""') + '"').join(',')).join('\n'));
      let html = `<div class="table-card"><div class="table-bar"><span>Таблица · ${bodyRows.length} строк</span><button class="code-btn" data-dl-csv="${tid}" style="height:22px;font-size:10.5px;">CSV</button></div><div class="md-table-wrap"><table class="md-table"><thead><tr>` +
        headers.map((h, hi) => `<th data-sort-col="${hi}">${formatInline(h)}<span class="sort-ind"></span></th>`).join('') + '</tr></thead><tbody>';
      for (const r of bodyRows) html += '<tr>' + headers.map((_, idx) => '<td>' + formatInline(r[idx] || '') + '</td>').join('') + '</tr>';
      return hold(html + '</tbody></table></div></div>');
    });

    const lines = text.split('\n');
    let htmlParts = [], inUl = false, inOl = false, taskCounter = 0;
    const closeLists = () => { if (inUl) { htmlParts.push('</ul>'); inUl = false; } if (inOl) { htmlParts.push('</ol>'); inOl = false; } };
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      if (/^@@BLOCK_\d+@@$/.test(line.trim())) { closeLists(); htmlParts.push(line.trim()); continue; }
      if (/^---+$/.test(line.trim())) { closeLists(); htmlParts.push('<hr>'); continue; }
      const hm = line.match(/^(#{1,4})\s+(.+)$/); if (hm) { closeLists(); htmlParts.push(`<h${hm[1].length}>${formatInline(hm[2])}</h${hm[1].length}>`); continue; }
      if (/^&gt;\s?/.test(line)) { closeLists(); htmlParts.push('<blockquote>' + formatInline(line.replace(/^&gt;\s?/, '')) + '</blockquote>'); continue; }
      const tm = line.match(/^[-*]\s+\[([ xX])\]\s+(.+)$/);
      if (tm) {
        if (inOl) { htmlParts.push('</ol>'); inOl = false; } if (!inUl) { htmlParts.push('<ul>'); inUl = true; }
        const checked = tm[1].toLowerCase() === 'x';
        htmlParts.push(`<li class="task-item ${checked ? 'checked' : ''}" data-toggle-task="${safeMid}:${taskCounter++}"><span class="task-box">${checked ? ICONS.check : ''}</span><span class="task-txt">${formatInline(tm[2])}</span></li>`);
        continue;
      }
      const ulm = line.match(/^[-*]\s+(.+)$/); if (ulm) { if (inOl) { htmlParts.push('</ol>'); inOl = false; } if (!inUl) { htmlParts.push('<ul>'); inUl = true; } htmlParts.push('<li>' + formatInline(ulm[1]) + '</li>'); continue; }
      const olm = line.match(/^\d+\.\s+(.+)$/); if (olm) { if (inUl) { htmlParts.push('</ul>'); inUl = false; } if (!inOl) { htmlParts.push('<ol>'); inOl = true; } htmlParts.push('<li>' + formatInline(olm[1]) + '</li>'); continue; }
      if (!line.trim()) { closeLists(); continue; }
      closeLists();
      htmlParts.push('<p>' + formatInline(line) + '</p>');
    }
    closeLists();
    const rawHtml = htmlParts.join('').replace(/@@BLOCK_(\d+)@@/g, (_, idx) => blocks[Number(idx)] || '');
    return sanitizeHtml(rawHtml);
  }

  function formatInline(str) {
    return str
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/~~(.+?)~~/g, '<del>$1</del>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) => `<a href="${escapeHtml(sanitizeUrl(url))}" target="_blank" rel="noopener noreferrer">${label}</a>`);
  }

  /* ==================== RENDERING (WINDOWED FOR LONG CHATS) ==================== */
  function renderAll() { renderHeader(); renderDrawerList(); renderMessages(); renderAttachments(); renderQueue(); syncQuota(); }
  function renderHeader() {
    const chat = getActiveChat();
    elHeaderTitle.textContent = state.incognito ? 'Fox AI' : (chat.title && chat.title !== 'Новый чат' ? chat.title : 'Fox AI');
    elApp.classList.toggle('incognito', state.incognito);
    const pChip = $('projectActiveChip'), curChat = getActiveChat();
    const curProj = curChat && curChat.projectId ? state.projects.find(p => p.id === curChat.projectId) : null;
    if (pChip) { pChip.classList.toggle('show', !!curProj); if (curProj && $('projectActiveLabel')) $('projectActiveLabel').textContent = 'Проект: ' + curProj.name; }
    $('btnIncognito').classList.toggle('active', state.incognito);
  }
  function getDateGroupLabel(ts) {
    const now = new Date(), startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    if (ts >= startToday) return 'Сегодня';
    if (ts >= startToday - 86400000) return 'Вчера';
    if (ts >= startToday - 86400000 * 7) return 'За 7 дней';
    return 'Ранее';
  }

  function renderDrawerList() {
    const q = state.historyQuery.trim().toLowerCase();
    const filtered = state.chats.filter(c => {
      if (state.folder === 'Архив') { if (!c.archived) return false; }
      else { if (c.archived) return false; }
      if (state.folder === 'Избранное' && !c.favorite) return false;
      else if (!['Все', 'Избранное', 'Архив'].includes(state.folder) && c.folder !== state.folder) return false;
      if (state.contentFilter === 'code' && !c.messages.some(m => (getMsgVersion(m).text || '').includes('```'))) return false;
      if (state.contentFilter === 'files' && !c.messages.some(m => (getMsgVersion(m).attachments || []).length > 0)) return false;
      if (state.contentFilter === 'charts' && !c.messages.some(m => /```(?:chart|mermaid|svg)/i.test(getMsgVersion(m).text || ''))) return false;
      if (!q) return true;
      if ((c.title || '').toLowerCase().includes(q)) return true;
      return c.messages.some(m => (getMsgVersion(m).text || '').toLowerCase().includes(q));
    }).sort((a, b) => {
      if (b.pinned !== a.pinned) return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      if (state.sortBy === 'title') return (a.title || '').localeCompare(b.title || '', 'ru');
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });

    $('bulkBar').classList.toggle('show', state.bulkMode);
    $('bulkCount').textContent = 'Выбрано: ' + state.selectedChatIds.size;
    $('btnSortChats').textContent = state.sortBy === 'date' ? 'По дате ↓' : 'По имени А-Я';
    $('btnBulkMode').classList.toggle('primary', state.bulkMode);

    if (!filtered.length) { elChatList.innerHTML = '<div style="text-align:center;color:var(--text-dim);font-size:13px;padding:24px 8px;">Чаты не найдены</div>'; return; }
    const activeId = state.incognito ? null : state.activeChatId;
    let lastGroup = ''; const html = [];
    for (const c of filtered) {
      const grp = state.sortBy === 'title' ? (c.pinned ? 'Закреплённые' : 'По алфавиту') : (c.pinned ? 'Закреплённые' : getDateGroupLabel(c.updatedAt || c.createdAt || Date.now()));
      if (grp !== lastGroup) { lastGroup = grp; html.push(`<div class="chat-group-label">${grp}</div>`); }
      const pinSvg = c.pinned ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M16 3l5 5-4 4v5l-2 2-4-4-6 6-2-2 6-6-4-4 2-2h5l4-4z"/></svg>' : '';
      const favSvg = c.favorite ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' : '';
      const tag = c.folder && c.folder !== 'Все' ? `<span>${escapeHtml(c.folder)}</span>` : '';
      let snippetHtml = '', matchMsgId = '';
      if (q) {
        const matchMsg = c.messages.find(m => (getMsgVersion(m).text || '').toLowerCase().includes(q));
        if (matchMsg) {
          matchMsgId = matchMsg.id;
          const txt = getMsgVersion(matchMsg).text || '', pos = txt.toLowerCase().indexOf(q);
          const snip = txt.slice(Math.max(0, pos - 24), pos + 64).replace(/\s+/g, ' ');
          snippetHtml = `<div class="chat-item-snippet">…${escapeHtml(snip)}…</div>`;
        }
      }
      const checked = state.selectedChatIds.has(c.id);
      const checkHtml = state.bulkMode ? `<span class="chat-item-check ${checked ? 'checked' : ''}">${checked ? ICONS.check : ''}</span>` : '';
      html.push(`<div class="chat-item ${c.id === activeId ? 'active' : ''}" data-open-chat="${escapeHtml(c.id)}" data-jump-msg="${escapeHtml(matchMsgId)}">${checkHtml}<div class="chat-item-main"><div class="chat-item-title">${pinSvg}${favSvg}<span>${escapeHtml(c.title)}</span></div><div class="chat-item-meta">${tag}<span>${c.messages.length} сообщ.</span></div>${snippetHtml}</div>${state.bulkMode ? '' : `<button class="chat-item-more" data-chat-menu="${escapeHtml(c.id)}" aria-label="Меню чата"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button>`}</div>`);
    }
    elChatList.innerHTML = html.join('');
  }

  const msgRenderCache = new Map();
  let lastRenderedChatId = null;

  function purgeMsgStores(msgId) {
    const safeMid = safeId(msgId);
    const prefixes = ['c_' + safeMid + '_', 'ch_' + safeMid + '_', 'tb_' + safeMid + '_', 'fc_' + safeMid + '_'];
    for (const k of codeStore.keys()) if (k.startsWith(prefixes[0])) codeStore.delete(k);
    for (const k of chartStore.keys()) if (k.startsWith(prefixes[1])) chartStore.delete(k);
    for (const k of tableStore.keys()) if (k.startsWith(prefixes[2])) tableStore.delete(k);
    for (const k of cardStore.keys()) if (k.startsWith(prefixes[3])) cardStore.delete(k);
  }

  function getMsgRenderKey(msg, idx, total, chatId) {
    const v = getMsgVersion(msg);
    const isLast = idx === total - 1;
    const isStreamingThis = state.isStreaming && state.activeGenChatId === chatId && isLast && msg.role !== 'user';
    const attLen = v.attachments ? v.attachments.length : 0;
    return [
      chatId, msg.id, msg.activeVersion || 0, msg.versions.length,
      v.text ? v.text.length + ':' + v.text.slice(0, 32) + ':' + v.text.slice(-32) : '',
      v.think ? v.think.length : 0,
      v.isError ? 1 : 0, v.statusText || '', v.quote || '', attLen,
      isLast ? 1 : 0, isStreamingThis ? 1 : 0,
      state.settings.codeLines ? 1 : 0,
      state.settings.showFollowups ? 1 : 0,
      state.ttsMsgId === msg.id ? 1 : 0,
      isBookmarked(msg.id) ? 1 : 0
    ].join('|');
  }

  function getCachedMessageHtml(msg, idx, total, chatId) {
    const key = getMsgRenderKey(msg, idx, total, chatId);
    const isLast = idx === total - 1;
    const isStreamingThis = state.isStreaming && state.activeGenChatId === chatId && isLast && msg.role !== 'user';
    const cached = msgRenderCache.get(msg.id);
    if (!isStreamingThis && cached && cached.key === key) return { key, html: cached.html };
    purgeMsgStores(msg.id);
    const html = buildMessageHtml(msg, idx, total, chatId);
    if (!isStreamingThis) msgRenderCache.set(msg.id, { key, html });
    else msgRenderCache.delete(msg.id);
    return { key, html };
  }

  function htmlToElement(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function renderMessages(scrollToBottom) {
    const chat = getActiveChat();

    if (!chat.messages.length) {
      codeStore.clear(); chartStore.clear(); tableStore.clear(); cardStore.clear();
      msgRenderCache.clear();
      lastRenderedChatId = chat.id;
      elApp.classList.add('is-welcome');
      const availChests = getAvailableChestsCount();
      elChatContainer.innerHTML = `
        <div class="welcome">
          <div class="fox-stage" id="foxMascotStage" aria-label="Интерактивная 2D-лиса Fox AI">
            <div class="fox-shadow" id="foxShadow"></div>
            <div class="fox-actor" id="foxActor" role="button" tabindex="0" aria-label="Погладить лису Fox AI" title="Нажмите на лису или на любую букву">
              <div class="fox-sprite-wrap" id="foxSpriteWrap" data-pose="sit">
                ${renderFoxSpriteHtml('hero', 'sit')}
                <svg class="fox-z-layer" viewBox="0 0 36 28" fill="none">
                  <text class="fox-z fox-z1" x="6" y="22" font-size="11">z</text>
                  <text class="fox-z fox-z2" x="15" y="14" font-size="14">Z</text>
                  <text class="fox-z fox-z3" x="24" y="8" font-size="10">z</text>
                </svg>
              </div>
            </div>
            <div class="fox-wish-bubble" id="foxWishBubble" hidden></div>
            <div class="fox-word" id="foxWord">
              <span class="fox-letter" data-fl="0">F</span><span class="fox-letter" data-fl="1">o</span><span class="fox-letter" data-fl="2">x</span><span class="fox-letter-gap"></span><span class="fox-letter" data-fl="3">A</span><span class="fox-letter" data-fl="4">I</span>
            </div>
          </div>
          <p class="welcome-sub">${state.incognito ? 'Режим Инкогнито · Чем помочь?' : 'Чем помочь сегодня?'}</p>
          <button type="button" class="ny-inline-caption ny-wish-btn" id="nyCountdownPill" title="Нажми для новогоднего пожелания от Лисы"><span id="nyCountdownText">${getNewYearCountdownText()}</span><span class="ny-wish-hint"> · ✦ Пожелание</span></button>
          <button type="button" class="fox-unified-pill" id="btnOpenWardrobeHero">
            <span class="fox-mood-dot"></span>
            <span id="foxMoodText">Лиса готова</span>
            <span class="fox-unified-sep">·</span>
            <span class="fox-unified-wardrobe">Гардероб</span>
            <span class="chest-count-pill ${availChests > 0 ? 'has-chests' : ''}" id="heroChestBadge">${availChests}</span>
          </button>
          <div class="welcome-chips-strip" id="welcomeGlassCards">
            <button type="button" class="welcome-chip" data-quick-prompt="Придумай 7 оригинальных и небанальных идей подарков на Новый год"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/></svg><span>Подарки</span></button>
            <button type="button" class="welcome-chip" data-quick-prompt="Помоги подвести личные итоги года и составить план на следующий год по шагам"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg><span>План года</span></button>
            <button type="button" class="welcome-chip" data-quick-prompt="Напиши красивый интерактивный мини-сайт в одном HTML для запуска в IDE"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg><span>Сайт в IDE</span></button>
            <button type="button" class="welcome-chip" data-quick-prompt="Объясни сложную тему простыми словами с примерами и мини-тестом"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg><span>Разобрать тему</span></button>
            <button type="button" class="welcome-chip" data-quick="Построй визуализацию (блок chart JSON) и KPI-карточки (блок kpi JSON) по трендам технологий 2026">${ICONS.chart}<span>График и KPI</span></button>
            <button type="button" class="welcome-chip" data-quick="Покажи интерактивную 3D-фигуру (блок 3d JSON) — тор или ДНК — и объясни её геометрию"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M12 22V12"/><path d="M21 7l-9 5-9-5"/></svg><span>3D-модель</span></button>
          </div>
        </div>
      `;
      startFoxMascot();
      return;
    }
    elApp.classList.remove('is-welcome');
    stopFoxMascot();

    const total = chat.messages.length;
    const startIdx = Math.max(0, total - state.visibleWindowCount);
    const slice = chat.messages.slice(startIdx);
    const sameChatDom = lastRenderedChatId === chat.id && !!elChatContainer.querySelector('.msg-wrapper');

    if (!sameChatDom) {
      if (lastRenderedChatId !== chat.id) {
        codeStore.clear(); chartStore.clear(); tableStore.clear(); cardStore.clear();
        msgRenderCache.clear();
      }
      lastRenderedChatId = chat.id;
      const frag = document.createDocumentFragment();
      if (startIdx > 0) {
        const btn = htmlToElement(`<button class="load-older-btn" id="btnLoadOlder">Показать ранние сообщения (скрыто: ${startIdx})</button>`);
        if (btn) frag.appendChild(btn);
      }
      slice.forEach((msg, i) => {
        const { key, html } = getCachedMessageHtml(msg, startIdx + i, total, chat.id);
        const node = htmlToElement(html);
        if (node) { node.dataset.renderKey = key; frag.appendChild(node); }
      });
      elChatContainer.innerHTML = '';
      elChatContainer.appendChild(frag);
    } else {
      const existingOlderBtn = $('btnLoadOlder');
      if (startIdx > 0) {
        const txt = `Показать ранние сообщения (скрыто: ${startIdx})`;
        if (existingOlderBtn) { if (existingOlderBtn.textContent !== txt) existingOlderBtn.textContent = txt; }
        else {
          const btn = htmlToElement(`<button class="load-older-btn" id="btnLoadOlder">${txt}</button>`);
          if (btn) elChatContainer.prepend(btn);
        }
      } else if (existingOlderBtn) {
        existingOlderBtn.remove();
      }

      const existingMap = new Map();
      elChatContainer.querySelectorAll(':scope > .msg-wrapper[data-msg-id]').forEach(el => {
        existingMap.set(el.getAttribute('data-msg-id'), el);
      });
      const keepIds = new Set();
      let anchor = $('btnLoadOlder');

      slice.forEach((msg, i) => {
        const mid = msg.id;
        keepIds.add(mid);
        const key = getMsgRenderKey(msg, startIdx + i, total, chat.id);
        const curNode = existingMap.get(mid);
        if (curNode && curNode.dataset.renderKey === key) {
          const expectedPrev = anchor;
          if (curNode.previousElementSibling !== expectedPrev) {
            if (expectedPrev) expectedPrev.after(curNode);
            else elChatContainer.prepend(curNode);
          }
          anchor = curNode;
        } else {
          const { html } = getCachedMessageHtml(msg, startIdx + i, total, chat.id);
          const fresh = htmlToElement(html);
          if (fresh) {
            fresh.dataset.renderKey = key;
            if (curNode) curNode.replaceWith(fresh);
            else if (anchor) anchor.after(fresh);
            else elChatContainer.prepend(fresh);
            anchor = fresh;
          }
        }
      });

      existingMap.forEach((node, mid) => {
        if (!keepIds.has(mid)) {
          node.remove();
          msgRenderCache.delete(mid);
          purgeMsgStores(mid);
        }
      });
    }

    if (state.searchOpen) runInChatSearch();
    if (scrollToBottom) elChatScroll.scrollTop = elChatScroll.scrollHeight;
    updateChatMinimap(); updateTocPill();
  }

  function buildMessageHtml(msg, idx, total, chatId) {
    const v = getMsgVersion(msg), isUser = msg.role === 'user', isLast = idx === total - 1;
    const isStreamingThis = state.isStreaming && state.activeGenChatId === chatId && isLast && !isUser;
    const parsed = isUser ? { visible: v.text, think: '', isThinkingOpen: false } : parseThinkText(v.text, v.think);
    const mid = escapeHtml(msg.id);

    let thinkHtml = '';
    if (!isUser && isStreamingThis) {
      thinkHtml = `<div class="gen-status-row" id="liveGenStatus"><span class="gen-dot"></span><span id="liveGenStatusText">Подготовка запроса…</span></div>`;
    }

    const quoteHtml = v.quote ? `<div class="msg-quote-ref">${escapeHtml(v.quote)}</div>` : '';
    let attHtml = '';
    if (v.attachments && v.attachments.length) {
      attHtml = '<div class="msg-attachments">' + v.attachments.map((a, aIdx) => {
        const safeImg = a.kind === 'image' ? sanitizeImageDataUrl(a.dataUrl) : '';
        return safeImg
          ? `<img class="msg-att-img" src="${escapeHtml(safeImg)}" alt="${escapeHtml(a.name)}" data-lightbox-ref="${mid}:${aIdx}">`
          : `<button class="msg-att-chip" data-view-file="${mid}:${aIdx}"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><span>${escapeHtml(a.name)}</span></button>`;
      }).join('') + '</div>';
    }

    const bodyContent = isUser
      ? `<div class="md-body">${escapeHtml(v.text || '').replace(/\n/g, '<br>')}</div>`
      : (isStreamingThis
        ? `<div class="md-body stream-fade" id="liveStreamBody"><div class="skeleton-wrap" id="liveSkeleton"><div class="skeleton-line w1"></div><div class="skeleton-line w2"></div><div class="skeleton-line w3"></div></div></div>`
        : (() => {
            if (v.isError) return `<div class="msg-error-card"><span>${escapeHtml(parsed.visible)}</span><button class="code-btn primary" data-regen-msg="${mid}">Повторить</button></div>`;
            const rendered = renderMarkdown(parsed.visible, msg.id, false);
            const msgCodes = Array.from(codeStore.values()).filter(c => c.msgId === safeId(msg.id));
            const hasHtml = msgCodes.some(c => c.lang === 'html' || c.lang === 'htm');
            const hasCssOrJs = msgCodes.some(c => ['css', 'js', 'javascript'].includes(c.lang));
            const bundleBtn = (hasHtml && hasCssOrJs) ? `<button class="bundle-run-btn" data-run-bundle="${mid}">${ICONS.play}<span>Запустить HTML + CSS + JS вместе</span></button>` : '';
            return `<div class="md-body">${rendered}</div>${bundleBtn}`;
          })());

    let branchHtml = '';
    if (msg.versions.length > 1) {
      const cur = (msg.activeVersion || 0) + 1, len = msg.versions.length;
      branchHtml = `<div class="branch-nav"><button class="branch-btn" data-branch-prev="${mid}" ${cur <= 1 ? 'disabled' : ''} aria-label="Предыдущая версия">‹</button><span>${cur} / ${len}</span><button class="branch-btn" data-branch-next="${mid}" ${cur >= len ? 'disabled' : ''} aria-label="Следующая версия">›</button></div>${!isUser ? `<button class="msg-icon-btn" data-diff-msg="${mid}" aria-label="Сравнить версии" title="Сравнить">${ICONS.diff}</button>` : ''}`;
    }

    let actionsHtml = '';
    if (!isStreamingThis) {
      if (isUser) {
        actionsHtml = `<div class="msg-footer">${branchHtml}<button class="msg-icon-btn" data-copy-msg="${mid}" aria-label="Копировать" title="Копировать">${ICONS.copy}</button><button class="msg-icon-btn" data-ctx-msg="${mid}" aria-label="Ещё действия" title="Ещё">${ICONS.more}</button></div>`;
      } else {
        actionsHtml = `<div class="msg-footer">${branchHtml}<button class="msg-icon-btn" data-copy-msg="${mid}" aria-label="Копировать" title="Копировать">${ICONS.copy}</button><button class="msg-icon-btn" data-regen-msg="${mid}" aria-label="Сгенерировать заново" title="Ещё раз">${ICONS.regen}</button>${isLast ? `<button class="msg-icon-btn highlight" data-continue-msg="${mid}" aria-label="Продолжить ответ" title="Продолжить">${ICONS.cont}</button>` : ''}<button class="msg-icon-btn" data-ctx-msg="${mid}" aria-label="Ещё действия" title="Ещё">${ICONS.more}</button></div>`;
      }
    }

    const dynFollowups = (!isUser && !isStreamingThis && !v.isError && state.settings.showFollowups && parsed.visible)
      ? extractFollowupsForMessage(v.text || parsed.visible, parsed.visible)
      : [];
    const followupHtml = dynFollowups.length
      ? '<div class="followup-chips">' + dynFollowups.map(p => `<button class="followup-chip" data-followup="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('') + '</div>' : '';

    const statusBadge = !isUser && v.statusText ? `<span class="status-badge">${escapeHtml(v.statusText)}</span>` : '';
    const headerHtml = isUser ? '' : `<div class="msg-header"><span class="msg-avatar"><img class="fox-avatar-img" src="/fox-avatar.webp" alt="Fox AI"></span><span>Fox AI</span>${statusBadge}</div>`;

    const statsHtml = (!isUser && !isStreamingThis && !v.isError && parsed.visible)
      ? (() => {
          const words = parsed.visible.trim().split(/\s+/).filter(Boolean).length;
          const secStr = v.genMs ? ((v.genMs / 1000).toFixed(1) + ' с · ') : '';
          return `<div class="msg-stats-line">${secStr}${words} сл.</div>`;
        })()
      : '';
    return `<div class="msg-wrapper ${msg.role}" data-msg-id="${mid}"><div class="swipe-reply-indicator">${ICONS.quote}</div><div class="msg-inner">${headerHtml}<div class="msg-bubble">${quoteHtml}${attHtml}${thinkHtml}${bodyContent}</div>${statsHtml}${actionsHtml}${followupHtml}</div></div>`;
  }

  function renderAttachments() {
    if (!state.pendingAttachments.length) { elAttPreview.classList.remove('show'); elAttPreview.innerHTML = ''; return; }
    elAttPreview.classList.add('show');
    elAttPreview.innerHTML = state.pendingAttachments.map((a, idx) => {
      const safeImg = a.kind === 'image' ? sanitizeImageDataUrl(a.dataUrl) : '';
      if (safeImg) {
        return `<div class="att-thumb img-thumb" data-edit-photo="${idx}"><img src="${escapeHtml(safeImg)}" alt="${escapeHtml(a.name)}"><span class="att-edit-badge">Ред.</span><button class="att-remove" data-rm-att="${idx}" aria-label="Удалить">×</button></div>`;
      }
      const rawUrl = String(a.url || a.sourceUrl || a.name || '');
      if (a.kind === 'url' || /^https?:\/\//i.test(rawUrl)) {
        const ytM = rawUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/);
        let host = 'Ссылка';
        try { host = new URL(rawUrl).hostname.replace(/^www\./, ''); } catch {}
        const title = a.title || (ytM ? 'YouTube видео' : a.name || host);
        const iconHtml = ytM
          ? `<span class="att-link-badge">YT</span>`
          : `<span class="att-link-badge web">URL</span>`;
        return `<div class="att-link-card" data-view-pending="${idx}">${iconHtml}<div class="att-link-meta"><span class="att-link-title">${escapeHtml(title)}</span><span class="att-link-host">${escapeHtml(host)}</span></div><button class="att-remove" data-rm-att="${idx}" aria-label="Удалить">×</button></div>`;
      }
      return `<div class="att-thumb file-thumb" data-view-pending="${idx}"><span>${escapeHtml(a.name)}</span><button class="att-remove" data-rm-att="${idx}" aria-label="Удалить">×</button></div>`;
    }).join('');
  }

  function renderQueue() {
    if (!state.queue.length) { elQueueBar.classList.remove('show'); elQueueList.innerHTML = ''; return; }
    elQueueBar.classList.add('show');
    $('queueHead').textContent = `Очередь (${state.queue.length})`;
    elQueueList.innerHTML = state.queue.map((q, idx) => `
      <div class="queue-item">
        <div class="queue-item-meta">
          <span class="queue-item-text">${escapeHtml(q.text || '[Файлы]')}</span>
          <span class="queue-item-sub">${escapeHtml(q.chatTitle || 'Чат')} · ${escapeHtml(q.status || 'Ожидает')}</span>
        </div>
        ${(q.status === 'Ошибка' || q.status === 'Нет сети') ? `<button class="icon-btn" data-retry-queue="${idx}" style="min-width:30px;min-height:30px;width:30px;height:30px;" aria-label="Повторить отправку" title="Повторить">↻</button>` : ''}
        <button class="icon-btn" data-rm-queue="${idx}" style="min-width:30px;min-height:30px;width:30px;height:30px;" aria-label="Удалить из очереди">×</button>
      </div>
    `).join('');
  }

  function setSendButtonState() {
    const stBar = $('composerStatus');
    if (stBar) stBar.classList.toggle('show', state.isStreaming);
    const cBox = document.querySelector('.composer-box');
    if (cBox) cBox.classList.toggle('is-streaming', state.isStreaming);
    if (state.isStreaming) {
      const hasInput = elComposer.value.trim().length > 0 || state.pendingAttachments.length > 0;
      elBtnSend.title = hasInput ? 'Добавить в очередь' : 'Остановить генерацию';
      elBtnSend.setAttribute('aria-label', elBtnSend.title);
      elSendIcon.innerHTML = hasInput ? '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>' : '<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor" stroke="none"/>';
    } else {
      elBtnSend.title = 'Отправить';
      elBtnSend.setAttribute('aria-label', 'Отправить сообщение');
      elSendIcon.innerHTML = '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>';
    }
  }

  /* ==================== GENERATION & CHAT-SCOPED QUEUE (SECTIONS 3.1 & 3.2) ==================== */
  async function handleSendAction() {
    elSlashMenu.classList.remove('open'); elCalcBar.classList.remove('show');
    const text = elComposer.value.trim(), hasPayload = text.length > 0 || state.pendingAttachments.length > 0;
    const targetChat = getActiveChat();

    // Strict registration guard: even if auth overlay was removed via DevTools, refuse to answer and prompt registration
    if (!window.__foxAuthUser) {
      showAuthGate('Чтобы общаться с Fox AI, войдите или зарегистрируйтесь через Яндекс ID.', true);
      showToast('Сначала войдите или зарегистрируйтесь');
      if (hasPayload && targetChat) {
        targetChat.messages.push({ id: uid(), role: 'user', versions: [{ content: text || 'Вложение', attachments: [] }], activeVersion: 0, ts: Date.now() });
        targetChat.messages.push({ id: uid(), role: 'assistant', versions: [{ content: 'Чтобы общаться с Fox AI, необходимо войти или зарегистрироваться через Яндекс ID.\n\nПожалуйста, пройдите регистрацию в окне входа (если окно было скрыто — обновите страницу).' }], activeVersion: 0, ts: Date.now() });
        renderMessages(true);
        elComposer.value = '';
        elComposer.style.height = 'auto';
      }
      return;
    }

    if (state.isStreaming) {
      if (hasPayload) {
        state.queue.push({
          id: uid(), chatId: targetChat.id, isIncognito: state.incognito,
          chatTitle: state.incognito ? 'Инкогнито' : (targetChat.title || 'Новый чат'),
          text, attachments: [...state.pendingAttachments], quote: state.replyQuote, status: 'Ожидает'
        });
        elComposer.value = ''; autoResizeComposer(); saveCurrentDraft();
        state.pendingAttachments = []; clearQuote();
        renderAttachments(); renderQueue(); setSendButtonState();
        haptic(12); showToast('Добавлено в очередь');
      } else if (state.abortController) {
        state.abortController.abort();
      }
      return;
    }

    if (!hasPayload) return;
    if (!navigator.onLine) { showToast('Нет подключения к интернету'); return; }

    if (window.__foxDrawPhotoMode && text) {
      haptic(10);
      elComposer.value = ''; autoResizeComposer(); saveCurrentDraft();
      state.pendingAttachments = []; clearQuote(); renderAttachments();
      updateSmartImproveChip();
      await generateImageInChat(text);
      return;
    }

    if (!canUseQuota()) return;
    haptic(10);

    const payload = { text, attachments: [...state.pendingAttachments], quote: state.replyQuote };
    elComposer.value = ''; autoResizeComposer(); saveCurrentDraft();
    state.pendingAttachments = []; clearQuote(); renderAttachments();
    updateSmartImproveChip();
    await dispatchUserMessage(payload, targetChat);
    if (window.__foxStudyPhotoMode) setStudyPhotoMode(false);
  }

  async function dispatchUserMessage(payload, explicitChat, opts) {
    const chat = explicitChat || getActiveChat();
    if (!chat.messages.length && payload.text) {
      chat.title = payload.text.slice(0, 38) + (payload.text.length > 38 ? '…' : '');
      if (chat.folder === 'Все') chat.folder = autoDetectFolder(payload.text);
    }
    if (!state.incognito) detectMemoryFact(payload.text);
    const userMsg = { id: uid(), role: 'user', activeVersion: 0, versions: [{ text: payload.text, think: '', attachments: payload.attachments || [], quote: payload.quote || null, ts: Date.now() }] };
    const assistantMsg = { id: uid(), role: 'assistant', activeVersion: 0, versions: [{ text: '', think: '', attachments: [], quote: null, ts: Date.now(), isError: false, statusText: '' }] };
    chat.messages.push(userMsg, assistantMsg);
    chat.updatedAt = Date.now();
    saveChats(true);
    renderHeader(); renderDrawerList();
    const ok = await runGeneration(chat, assistantMsg, false);
    if (!ok && opts && opts.fromQueue) {
      const aVer = getMsgVersion(assistantMsg);
      if (aVer && aVer.isError) {
        chat.messages = chat.messages.filter(m => m.id !== userMsg.id && m.id !== assistantMsg.id);
        saveChats(true);
        if (getActiveChat().id === chat.id) renderMessages(false);
        renderDrawerList();
      }
    }
    return ok;
  }

  async function processNextQueueItem() {
    if (state.isStreaming) return;
    while (state.queue.length > 0) {
      const next = state.queue[0];
      const targetChat = next.isIncognito ? state.incognitoChat : state.chats.find(c => c.id === next.chatId);
      if (!targetChat) { state.queue.shift(); renderQueue(); continue; }
      if (!navigator.onLine) { next.status = 'Нет сети'; renderQueue(); return; }
      if (!canUseQuota()) { next.status = 'Лимит исчерпан'; renderQueue(); return; }
      if (next.status === 'Ошибка') return;
      next.status = 'Отправка…'; renderQueue();
      state.queue.shift(); renderQueue();
      let ok = false;
      try {
        ok = await dispatchUserMessage({ text: next.text, attachments: next.attachments, quote: next.quote }, targetChat, { fromQueue: true });
      } catch (err) {
        ok = false;
      }
      if (!ok) {
        next.retries = (next.retries || 0) + 1;
        next.status = !navigator.onLine ? 'Нет сети' : 'Ошибка';
        state.queue.unshift(next);
        renderQueue();
        showToast(next.status === 'Нет сети' ? 'Нет сети — сообщение сохранено в очереди' : 'Ошибка отправки — сообщение возвращено в очередь');
      }
      return;
    }
  }

  async function runGeneration(chat, assistantMsg, isContinue) {
    const genId = uid();
    consumeQuotaOnce(genId);
    const ac = new AbortController();
    state.isStreaming = true;
    document.body.classList.add('is-streaming');
    state.activeGenChatId = chat.id;
    state.abortController = ac;
    $('composerStatusText').textContent = 'Подготовка запроса…';
    startMiniFoxStreaming();
    setSendButtonState();
    if (getActiveChat().id === chat.id) renderMessages(true);

    const ver = getMsgVersion(assistantMsg);
    ver.isError = false;
    const genStartTs = performance.now();
    playUiSound('send');
    let shownVisibleLen = isContinue ? parseThinkText(ver.text, ver.think).visible.length : 0;
    let streamDone = false, rafId = null;

    const updateLiveDom = () => {
      if (getActiveChat().id !== chat.id) { if (!streamDone) rafId = requestAnimationFrame(updateLiveDom); return; }
      const parsed = parseThinkText(ver.text, ver.think);
      const statusEl = $('liveGenStatusText'), compStatus = $('composerStatusText');
      if (parsed.visible) {
        if (statusEl) statusEl.textContent = 'Генерация ответа · ' + ((performance.now() - genStartTs) / 1000).toFixed(1) + ' с';
        if (compStatus) compStatus.textContent = 'Генерация ответа…';
      } else if (parsed.think) {
        if (statusEl) statusEl.textContent = 'Думает · ' + ((performance.now() - genStartTs) / 1000).toFixed(1) + ' с';
        if (compStatus) compStatus.textContent = 'Обработка запроса…';
      }
      const bodyEl = $('liveStreamBody');
      if (bodyEl && parsed.visible && !parsed.isThinkingOpen) {
        const targetLen = parsed.visible.length;
        if (shownVisibleLen < targetLen) {
          const lag = targetLen - shownVisibleLen;
          const step = streamDone ? lag : Math.max(3, Math.ceil(lag * 0.3));
          shownVisibleLen = Math.min(targetLen, shownVisibleLen + step);
          const near = isNearBottom();
          bodyEl.classList.add('streaming-live'); bodyEl.innerHTML = renderMarkdown(parsed.visible.slice(0, shownVisibleLen), assistantMsg.id, true) + '<span class="stream-cursor"></span>';
          const liveCodeBox = bodyEl.querySelector('[data-live-code-scroll="1"]');
          if (liveCodeBox) liveCodeBox.scrollTop = liveCodeBox.scrollHeight;
          if (near) elChatScroll.scrollTop = elChatScroll.scrollHeight;
        }
      }
      if (!streamDone || shownVisibleLen < parsed.visible.length) rafId = requestAnimationFrame(updateLiveDom);
    };

    rafId = requestAnimationFrame(updateLiveDom);

    try {
      const MAX_AUTO_CONT = 2;
      let passContinue = isContinue;
      for (let pass = 0; pass <= MAX_AUTO_CONT; pass++) {
        let passAdded = '';
        const baseTextBeforePass = ver.text || '';
        const resMeta = await streamCompletion(chat, ({ content, reasoning }) => {
          if (reasoning) ver.think = (ver.think || '') + reasoning;
          if (content) {
            if (passContinue) {
              passAdded += content;
              ver.text = mergeContinuationText(baseTextBeforePass, passAdded);
            } else {
              ver.text = (ver.text || '') + content;
            }
          }
        }, ac.signal, passContinue, baseTextBeforePass);

        const truncatedByLen = resMeta && resMeta.finishReason === 'length';
        const unclosedCode = hasUnclosedCodeFence(parseThinkText(ver.text, ver.think).visible);
        if ((truncatedByLen || unclosedCode) && pass < MAX_AUTO_CONT && !ac.signal.aborted) {
          passContinue = true;
          const stEl = $('liveGenStatusText'), cpEl = $('composerStatusText');
          if (stEl) stEl.textContent = 'Дописываю код…';
          if (cpEl) cpEl.textContent = 'Дописываю код…';
          continue;
        }
        break;
      }
      ver.genMs = Math.round(performance.now() - genStartTs);
      ver.statusText = hasUnclosedCodeFence(parseThinkText(ver.text, ver.think).visible) ? 'Не завершён — нажмите «Продолжить»' : 'Ответ готов';
      playUiSound('done');
    } catch (err) {
      if (err && err.name === 'AbortError') {
        ver.statusText = 'Генерация остановлена';
        if (!ver.text) ver.text = '_Генерация остановлена._';
      } else if (err && err.isPartial) {
        ver.statusText = 'Прервано — можно продолжить';
        showToast('Соединение прервано — нажмите «Продолжить»');
      } else {
        ver.statusText = 'Ошибка соединения';
        if (!ver.text) { ver.isError = true; ver.text = (err && err.userMessage) ? err.userMessage : 'Ошибка соединения. Проверьте интернет и повторите запрос.'; }
        else showToast('Соединение прервано — нажмите «Продолжить»');
      }
    } finally {
      streamDone = true;
      if (rafId) cancelAnimationFrame(rafId);
      stopMiniFoxStreaming(!ver.isError);
      if (state.abortController === ac) {
        state.isStreaming = false;
        document.body.classList.remove('is-streaming');
        state.activeGenChatId = null;
        state.abortController = null;
      }
      chat.updatedAt = Date.now();
      saveChats(true);
      setSendButtonState();
      if (getActiveChat().id === chat.id) renderMessages(isNearBottom());
      renderDrawerList();

      const cleanVis = parseThinkText(ver.text, ver.think).visible;
      if (state.settings.autoTts && cleanVis && !ver.isError) speakText(assistantMsg.id, cleanVis);
      if (state.queue.length > 0 && !ver.isError && navigator.onLine) setTimeout(processNextQueueItem, 180);
    }
    return !ver.isError;
  }

  async function regenerateAssistantMessage(msgId) {
    if (state.isStreaming || !navigator.onLine || !canUseQuota()) return;
    haptic(12);
    const chat = getActiveChat(), idx = chat.messages.findIndex(m => m.id === msgId); if (idx === -1) return;
    const msg = chat.messages[idx];
    msg.versions.push({ text: '', think: '', attachments: [], quote: null, ts: Date.now(), isError: false, statusText: '' });
    msg.activeVersion = msg.versions.length - 1; saveChats(true);
    await runGeneration({ ...chat, messages: chat.messages.slice(0, idx) }, msg, false);
    chat.updatedAt = Date.now(); saveChats(true); renderDrawerList();
  }
  async function continueAssistantMessage(msgId) {
    if (state.isStreaming || !navigator.onLine || !canUseQuota()) return;
    haptic(12);
    const chat = getActiveChat(), msg = chat.messages.find(m => m.id === msgId); if (!msg) return;
    await runGeneration(chat, msg, true);
  }
  function editUserMessage(msgId) {
    if (state.isStreaming) return;
    const chat = getActiveChat(), idx = chat.messages.findIndex(m => m.id === msgId); if (idx === -1) return;
    const msg = chat.messages[idx], currentText = getMsgVersion(msg).text || '';
    openDialog('Редактировать сообщение', `<textarea class="field-textarea" id="editMsgTextarea">${escapeHtml(currentText)}</textarea>`, [
      { label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') },
      { label: 'Сохранить', cls: 'btn-primary', onClick: async () => {
        const val = $('editMsgTextarea').value.trim(); closeModal('dialogModal');
        if (!val || !navigator.onLine || !canUseQuota()) return;
        const prevVer = getMsgVersion(msg);
        msg.versions.push({ text: val, think: '', attachments: prevVer.attachments || [], quote: prevVer.quote || null, ts: Date.now() });
        msg.activeVersion = msg.versions.length - 1;
        let nextMsg = chat.messages[idx + 1];
        if (nextMsg && nextMsg.role === 'assistant') { nextMsg.versions.push({ text: '', think: '', attachments: [], quote: null, ts: Date.now(), isError: false, statusText: '' }); nextMsg.activeVersion = nextMsg.versions.length - 1; }
        else { nextMsg = { id: uid(), role: 'assistant', activeVersion: 0, versions: [{ text: '', think: '', attachments: [], quote: null, ts: Date.now(), isError: false, statusText: '' }] }; chat.messages.splice(idx + 1, 0, nextMsg); }
        saveChats(true); await runGeneration({ ...chat, messages: chat.messages.slice(0, idx + 1) }, nextMsg, false);
      } }
    ]);
  }

  /* ==================== PDF.JS, VIDEO FRAMES (CONFIGURABLE), IMAGE RESIZE ==================== */
  function readImageResized(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxSide = 1280; let w = img.width, h = img.height;
          if (w > maxSide || h > maxSide) { const r = Math.min(maxSide / w, maxSide / h); w = Math.round(w * r); h = Math.round(h * r); }
          const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); resolve(c.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = reject; img.src = reader.result;
      };
      reader.onerror = reject; reader.readAsDataURL(file);
    });
  }

  function extractVideoFrames(file) {
    return new Promise((resolve, reject) => {
      if (file.size > MAX_VIDEO_BYTES) { reject(new Error('Видео превышает лимит 50 МБ')); return; }
      const maxFrames = Math.max(2, Math.min(8, Number(state.settings.videoFrames) || 4));
      const url = URL.createObjectURL(file), video = document.createElement('video');
      video.muted = true; video.playsInline = true; video.preload = 'auto'; video.src = url;
      const timeoutId = setTimeout(() => { URL.revokeObjectURL(url); reject(new Error('Превышено время декодирования видео')); }, 25000);
      video.onloadedmetadata = async () => {
        try {
          const dur = isFinite(video.duration) && video.duration > 0 ? video.duration : 2;
          const frames = [], c = document.createElement('canvas'), ctx = c.getContext('2d');
          const scale = Math.min(1, 768 / Math.max(video.videoWidth || 640, video.videoHeight || 360));
          c.width = Math.max(160, Math.round((video.videoWidth || 640) * scale));
          c.height = Math.max(120, Math.round((video.videoHeight || 360) * scale));
          for (let i = 0; i < maxFrames; i++) {
            const t = Math.min(dur - 0.05, Math.max(0.05, (dur / (maxFrames + 1)) * (i + 1)));
            await new Promise((res, rej) => { video.onseeked = res; video.onerror = () => rej(new Error('Ошибка кадра')); video.currentTime = t; });
            ctx.drawImage(video, 0, 0, c.width, c.height);
            frames.push({ kind: 'image', name: `${file.name} (кадр ${i + 1}/${maxFrames})`, dataUrl: c.toDataURL('image/jpeg', 0.78), metaNote: 'Без аудиодорожки' });
          }
          clearTimeout(timeoutId); URL.revokeObjectURL(url); resolve(frames);
        } catch (err) { clearTimeout(timeoutId); URL.revokeObjectURL(url); reject(err); }
      };
      video.onerror = () => { clearTimeout(timeoutId); URL.revokeObjectURL(url); reject(new Error('Не удалось декодировать видео')); };
    });
  }

  async function extractPdfWithPdfJs(file) {
    if (file.size > MAX_PDF_BYTES) throw new Error('PDF превышает лимит 15 МБ');
    const buf = await file.arrayBuffer();
    if (window.pdfjsLib && typeof window.pdfjsLib.getDocument === 'function') {
      try {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
        const totalPages = pdf.numPages;
        let fullText = '', pagesRead = 0;
        for (let p = 1; p <= totalPages; p++) {
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          const pageStr = content.items.map(it => it.str).join(' ').replace(/\s+/g, ' ').trim();
          if (pageStr) fullText += `\n--- Страница ${p} из ${totalPages} ---\n` + pageStr + '\n';
          pagesRead = p;
          if (fullText.length >= MAX_DOC_CHARS * 1.2) break;
        }
        fullText = fullText.trim();
        if (!fullText) return { content: '[В PDF не найден текстовый слой — возможно, это скан.]', metaNote: `${totalPages} стр., текст не найден` };
        const truncated = fullText.length > MAX_DOC_CHARS || pagesRead < totalPages;
        const finalContent = fullText.slice(0, MAX_DOC_CHARS);
        const note = truncated ? `Передана часть документа: стр. 1–${pagesRead} из ${totalPages} (${finalContent.length} симв.)` : `Прочитано полностью: ${totalPages} стр.`;
        return { content: finalContent, metaNote: note };
      } catch (e) {
        if (String(e && e.name) === 'InvalidPDFException') throw new Error('Файл PDF повреждён или защищён паролем');
      }
    }
    // Offline fallback if PDF.js CDN unavailable
    const latin = new TextDecoder('latin1').decode(new Uint8Array(buf)), chunks = [];
    const btRe = /BT([\s\S]*?)ET/g; let m;
    while ((m = btRe.exec(latin)) !== null) {
      const strRe = /\(([^()]*)\)\s*Tj|\[([^\]]+)\]\s*TJ/g; let sm;
      while ((sm = strRe.exec(m[1])) !== null) {
        if (sm[1]) chunks.push(sm[1]);
        else if (sm[2]) { const parts = sm[2].match(/\(([^()]*)\)/g); if (parts) chunks.push(parts.map(x => x.slice(1, -1)).join('')); }
      }
    }
    const cleaned = chunks.join(' ').replace(/\\n/g, '\n').replace(/\\([()\\])/g, '$1').replace(/\s+/g, ' ').trim();
    if (!cleaned) return { content: '[PDF.js недоступен офлайн, текстовый слой не извлечён.]', metaNote: 'Офлайн-разбор: текст не найден' };
    const truncated = cleaned.length > MAX_DOC_CHARS;
    return { content: cleaned.slice(0, MAX_DOC_CHARS), metaNote: truncated ? `Офлайн-разбор: передано ${MAX_DOC_CHARS} из ${cleaned.length} симв.` : 'Офлайн-разбор PDF' };
  }

  async function handleFilesSelected(files, typeHint) {
    closeModal('attachModal');
    for (const file of Array.from(files || [])) {
      if (state.pendingAttachments.length >= MAX_ATTACHMENTS_PER_MSG) {
        showToast(`Максимум ${MAX_ATTACHMENTS_PER_MSG} вложений в одном сообщении`);
        break;
      }
      try {
        const isSvgFile = /\.svg$/i.test(file.name) || file.type === 'image/svg+xml';
        if (!isSvgFile && (typeHint === 'image' || file.type.startsWith('image/'))) {
          if (file.size > MAX_IMAGE_BYTES) throw new Error('Изображение превышает лимит 15 МБ');
          const dataUrl = sanitizeImageDataUrl(await readImageResized(file));
          if (!dataUrl) throw new Error('Повреждённое или неподдерживаемое изображение');
          state.pendingAttachments.push({ kind: 'image', name: file.name.slice(0, 140), dataUrl });
        } else if (typeHint === 'video' || file.type.startsWith('video/')) {
          showToast('Извлечение кадров видео (без аудио)…');
          const frames = await extractVideoFrames(file);
          const room = Math.max(0, MAX_ATTACHMENTS_PER_MSG - state.pendingAttachments.length);
          state.pendingAttachments.push(...frames.slice(0, room));
          showToast(`Извлечено кадров: ${Math.min(frames.length, room)} (аудио не анализируется)`);
        } else if (typeHint === 'pdf' || /\.pdf$/i.test(file.name)) {
          showToast('Обработка PDF…');
          const { content, metaNote } = await extractPdfWithPdfJs(file);
          state.pendingAttachments.push({ kind: 'pdf', name: file.name.slice(0, 140), content, metaNote });
          showToast(metaNote);
        } else if (/\.docx$/i.test(file.name)) {
          showToast('Чтение DOCX…');
          const { content, metaNote } = await extractDocxFile(file);
          state.pendingAttachments.push({ kind: 'text', name: file.name.slice(0, 140), content, metaNote });
          showToast(metaNote);
        } else if (/\.xlsx$/i.test(file.name)) {
          showToast('Чтение XLSX…');
          const { content, metaNote } = await extractXlsxFile(file);
          state.pendingAttachments.push({ kind: 'text', name: file.name.slice(0, 140), content, metaNote });
          showToast(metaNote);
        } else if (/\.csv$/i.test(file.name)) {
          if (file.size > MAX_TEXT_BYTES) throw new Error('CSV превышает лимит 5 МБ');
          const raw = await file.text();
          const md = parseCsvToMarkdown(raw);
          state.pendingAttachments.push({ kind: 'text', name: file.name.slice(0, 140), content: md.slice(0, MAX_DOC_CHARS), metaNote: `CSV · ${raw.split(/\r?\n/).length} строк` });
        } else {
          if (file.size > MAX_TEXT_BYTES) throw new Error('Текстовый файл превышает лимит 5 МБ');
          const raw = await file.text();
          const truncated = raw.length > MAX_DOC_CHARS;
          state.pendingAttachments.push({ kind: 'text', name: file.name.slice(0, 140), content: raw.slice(0, MAX_DOC_CHARS), metaNote: truncated ? `Передано ${MAX_DOC_CHARS} из ${raw.length} симв.` : `${raw.length} симв.` });
        }
      } catch (e) { showToast(e && e.message ? e.message : ('Не удалось обработать: ' + file.name)); }
    }
    renderAttachments(); setSendButtonState();
  }

  /* ==================== SAFE EXPORT & VALIDATED IMPORT (SECTION 4.3) ==================== */
  function exportCurrentChat(ext) {
    const chat = getActiveChat(), lines = ext === 'md' ? ['# ' + chat.title, ''] : [chat.title, '========================', ''];
    for (const m of chat.messages) {
      const v = getMsgVersion(m), parsed = m.role === 'assistant' ? parseThinkText(v.text, '') : { visible: v.text };
      const who = m.role === 'user' ? (state.settings.userName || 'Вы') : 'Fox AI';
      if (ext === 'md') lines.push('### ' + who, '', parsed.visible || '', ''); else lines.push('[' + who + ']', parsed.visible || '', '');
    }
    downloadFile((chat.title || 'fox-ai-chat').replace(/[^\wА-Яа-яЁё-]+/g, '_').slice(0, 40) + '.' + ext, lines.join('\n'), ext === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8');
    closeModal('exportModal'); showToast('Файл .' + ext + ' сохранён');
  }

  function exportBackupJson(selectedOnly) {
    const list = selectedOnly ? state.chats.filter(c => selectedOnly.has(c.id)) : state.chats;
    const payload = { app: 'Fox AI', version: 5, exportedAt: new Date().toISOString(), chats: list, memory: selectedOnly ? [] : state.memory, bookmarks: selectedOnly ? [] : state.bookmarks, prompts: selectedOnly ? [] : state.prompts, theme: state.theme, settings: state.settings };
    downloadFile(`fox-ai-backup-${todayKey()}.json`, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    closeModal('exportModal'); showToast(`Экспортировано чатов: ${list.length}`);
  }

  function openExportSelectedDialog() {
    closeModal('exportModal');
    const chosen = new Set(state.chats.map(c => c.id));
    const listHtml = state.chats.map(c => `<label class="sheet-row-btn" style="cursor:pointer;"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(c.title)}</span><input type="checkbox" checked data-exp-chk="${escapeHtml(c.id)}"></label>`).join('');
    openDialog('Выберите чаты для экспорта', `<div class="sheet-list" style="max-height:46dvh;overflow-y:auto;">${listHtml || 'Нет чатов'}</div>`, [
      { label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') },
      { label: 'Скачать JSON', cls: 'btn-primary', onClick: () => {
        const picked = new Set();
        document.querySelectorAll('[data-exp-chk]:checked').forEach(el => picked.add(el.dataset.expChk));
        closeModal('dialogModal');
        if (!picked.size) { showToast('Не выбрано ни одного чата'); return; }
        exportBackupJson(picked);
      } }
    ]);
  }

  async function restoreBackupJson(file) {
    const inputEl = $('inputBackup');
    if (!file) { if (inputEl) inputEl.value = ''; return; }
    const fname = file.name || 'backup.json';
    try {
      if (file.size > 25 * 1024 * 1024) { showToast(`Файл «${fname}» слишком большой (макс. 25 МБ)`); return; }
      const raw = await file.text();
      let data;
      try { data = JSON.parse(raw); } catch { throw new Error('некорректный JSON'); }
      if (!data || typeof data !== 'object' || !Array.isArray(data.chats)) throw new Error('отсутствует обязательный массив chats');
      if (data.version && (typeof data.version !== 'number' || data.version > 10)) throw new Error('неподдерживаемая версия бэкапа');
      const cleanChats = data.chats.slice(0, MAX_BACKUP_CHATS).map(validateChatStructure).filter(Boolean);
      const cleanMemory = Array.isArray(data.memory) ? data.memory.slice(0, 200).filter(m => m && typeof m.text === 'string' && m.text.trim()).map(m => ({ id: safeId(m.id), text: m.text.trim().slice(0, 500), ts: Number(m.ts) || Date.now(), expiresAt: Number(m.expiresAt) > 0 ? Number(m.expiresAt) : null })) : [];
      const cleanBookmarks = Array.isArray(data.bookmarks) ? data.bookmarks.slice(0, 300).filter(b => b && typeof b.text === 'string' && b.text.trim()).map(b => ({ id: safeId(b.id), msgId: safeId(b.msgId), chatTitle: String(b.chatTitle || 'Fox AI').slice(0, 120), text: b.text.slice(0, 2000), ts: Number(b.ts) || Date.now() })) : [];
      const cleanPrompts = Array.isArray(data.prompts) ? data.prompts.slice(0, 100).filter(p => p && typeof p.title === 'string' && typeof p.text === 'string').map(p => ({ id: safeId(p.id), title: p.title.slice(0, 100), text: p.text.slice(0, 3000) })) : [];
      const totalMsgs = cleanChats.reduce((s, c) => s + c.messages.length, 0);
      const memCount = cleanMemory.length;
      const bmCount = cleanBookmarks.length;

      closeModal('exportModal');
      openDialog('Предпросмотр импорта', `
        <div style="font-size:13.5px;color:var(--text-muted);line-height:1.55;margin-bottom:8px;">
          Найдено в файле:<br>
          • Чатов: <strong style="color:var(--text);">${cleanChats.length}</strong> (сообщений: ${totalMsgs})<br>
          • Фактов памяти: <strong style="color:var(--text);">${memCount}</strong> · Закладок: <strong style="color:var(--text);">${bmCount}</strong>
        </div>
      `, [
        { label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') },
        { label: 'Объединить', cls: 'btn-secondary', onClick: () => {
          const existingIds = new Set(state.chats.map(c => c.id));
          for (const c of cleanChats) { if (existingIds.has(c.id)) c.id = uid(); state.chats.push(c); }
          if (cleanMemory.length) { for (const m of cleanMemory) if (!state.memory.some(x => x.text === m.text)) state.memory.push({ id: uid(), text: m.text, ts: m.ts, expiresAt: m.expiresAt || null }); pruneExpiredMemory(); saveMemory(); }
          if (cleanBookmarks.length) { for (const b of cleanBookmarks) state.bookmarks.push({ id: uid(), msgId: b.msgId, chatTitle: b.chatTitle, text: b.text, ts: b.ts }); saveBookmarks(); }
          if (cleanPrompts.length) { for (const p of cleanPrompts) if (!state.prompts.some(x => x.title === p.title && x.text === p.text)) state.prompts.push({ id: uid(), title: p.title, text: p.text }); savePrompts(); }
          saveChats(true); renderAll(); closeModal('dialogModal'); showToast('Данные объединены');
        } },
        { label: 'Заменить всё', cls: 'btn-primary', onClick: () => {
          state.chats = cleanChats.length ? cleanChats : [createChatObj(false)];
          if (cleanMemory.length) { state.memory = cleanMemory; saveMemory(); }
          if (cleanBookmarks.length) { state.bookmarks = cleanBookmarks; saveBookmarks(); }
          if (cleanPrompts.length) { state.prompts = cleanPrompts; savePrompts(); }
          if (data.settings && typeof data.settings === 'object') { state.settings = sanitizeSettingsObj(data.settings); applySettings(); }
          if (typeof data.theme === 'string') applyTheme(data.theme);
          state.activeChatId = state.chats[0].id;
          saveChats(true); renderAll(); closeModal('dialogModal'); showToast('История заменена');
        } }
      ]);
    } catch (err) {
      showToast(`Ошибка импорта «${fname}»: ` + (err && err.message ? err.message : 'неверный формат'));
    } finally {
      if (inputEl) inputEl.value = '';
    }
  }

  /* ==================== MINI-IDE 2.0 (SEPARATE HTML / CSS / JS + SANDBOX) ==================== */
  let ideAutoTimer = null;
  function splitHtmlToIde(raw, lang) {
    if (lang === 'css') return { html: '', css: raw, js: '' };
    if (lang === 'js' || lang === 'javascript') return { html: '', css: '', js: raw };
    let css = '', js = '', html = raw || '';
    html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_, inner) => { css += (css ? '\n' : '') + inner.trim(); return ''; });
    html = html.replace(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi, (_, inner) => { js += (js ? '\n' : '') + inner.trim(); return ''; });
    return { html: html.trim(), css: css.trim(), js: js.trim() };
  }
  function openMiniIde(code, lang, msgId, explicitBundle) {
    const parts = explicitBundle || splitHtmlToIde(code, lang);
    state.ide = {
      html: parts.html, css: parts.css, js: parts.js, activeFile: 'html',
      origHtml: parts.html, origCss: parts.css, origJs: parts.js,
      darkBg: false, logs: [], msgId: msgId || null, originalBlock: code || ''
    };
    $('ideEditor').value = state.ide.html;
    selectIdeFile('html');
    $('idePreviewStage').classList.remove('dark-stage'); $('ideIframe').classList.remove('dark-frame');
    $('btnIdeBgToggle').textContent = 'Фон: Светлый';
    switchIdeTab('preview'); runIdePreview(); $('ideModal').classList.add('open');
  }
  function selectIdeFile(fileKey) {
    state.ide[state.ide.activeFile] = $('ideEditor').value;
    state.ide.activeFile = fileKey;
    $('ideEditor').value = state.ide[fileKey] || '';
    document.querySelectorAll('[data-ide-file]').forEach(b => b.classList.toggle('primary', b.dataset.ideFile === fileKey));
  }
  function createIdeRunToken() {
    const arr = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(arr);
    else for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
  }
  function buildIdeCombinedHtml(runToken) {
    state.ide[state.ide.activeFile] = $('ideEditor').value;
    const bgCss = state.ide.darkBg ? 'html,body{background:#0a0a0a;color:#f5f5f5;}' : '';
    const tok = JSON.stringify(String(runToken || ''));
    const hook = `<script>(function(){const T=${tok};const s=(l,a)=>{try{parent.postMessage({__foxIde:true,token:T,level:l,msg:a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ').slice(0,2000)},'*');}catch(e){}};['log','warn','error','info'].forEach(f=>{const o=console[f];console[f]=function(...a){s(f,a);if(o)o.apply(console,a);};});window.addEventListener('error',e=>s('error',[e.message+(e.lineno?' (стр. '+e.lineno+')':'')]));window.addEventListener('unhandledrejection',e=>s('error',['Promise: '+(e.reason?.message||e.reason)]));})();<\/script>`;
    const styles = `<style>${bgCss}\n${state.ide.css || ''}</style>`;
    const script = state.ide.js ? `<script>${state.ide.js}<\/script>` : '';
    const rawHtml = state.ide.html || '';
    if (/<html|<body|<!doctype/i.test(rawHtml)) {
      let out = /<head[^>]*>/i.test(rawHtml) ? rawHtml.replace(/<head[^>]*>/i, m => m + hook + styles) : (hook + styles + rawHtml);
      return /<\/body>/i.test(out) ? out.replace(/<\/body>/i, script + '</body>') : (out + script);
    }
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">${hook}${styles}</head><body>${rawHtml}${script}</body></html>`;
  }
  function runIdePreview() {
    state.ide.logs = [];
    state.ide.runToken = createIdeRunToken();
    renderIdeConsole();
    $('ideIframe').srcdoc = buildIdeCombinedHtml(state.ide.runToken);
  }
  function switchIdeTab(tab) {
    document.querySelectorAll('[data-ide-tab]').forEach(b => b.classList.toggle('active', b.dataset.ideTab === tab));
    $('ideBody').classList.toggle('split-mode', tab === 'split');
    $('idePanePreview').classList.toggle('active', tab === 'preview' || tab === 'split');
    $('idePaneCode').classList.toggle('active', tab === 'code' || tab === 'split');
    $('idePaneConsole').classList.toggle('active', tab === 'console');
    $('ideFileTabs').classList.toggle('show', tab === 'code' || tab === 'split');
    $('idePreviewControls').style.display = (tab === 'preview' || tab === 'split') ? 'flex' : 'none';
    $('btnIdeCopy').style.display = (tab === 'code' || tab === 'split') ? 'inline-flex' : 'none';
    $('btnIdeReset').style.display = (tab === 'code' || tab === 'split') ? 'inline-flex' : 'none';
    $('btnIdeSaveToChat').style.display = ((tab === 'code' || tab === 'split') && state.ide.msgId) ? 'inline-flex' : 'none';
    $('btnIdeClearConsole').style.display = tab === 'console' ? 'inline-flex' : 'none';
    if (tab === 'preview' || tab === 'split') runIdePreview();
  }
  function renderIdeConsole() {
    $('ideConsoleBadge').textContent = state.ide.logs.length;
    const list = $('ideConsoleList');
    if (!state.ide.logs.length) { list.innerHTML = '<div style="color:var(--text-dim);text-align:center;padding:24px;">Консоль пуста</div>'; return; }
    list.innerHTML = state.ide.logs.map(l => `<div class="ide-log ${escapeHtml(l.level)}">[${escapeHtml(l.level.toUpperCase())}] ${escapeHtml(l.msg)}</div>`).join('');
  }
  window.addEventListener('message', e => {
    const iframe = $('ideIframe');
    if (!iframe || e.source !== iframe.contentWindow) return;
    if (e.origin !== 'null' && e.origin !== window.location.origin) return;
    const d = e.data;
    if (!d || typeof d !== 'object' || d.__foxIde !== true) return;
    if (!state.ide.runToken || d.token !== state.ide.runToken) return;
    if (state.ide.logs.length >= 300) return;
    const allowedLevels = { log: 1, warn: 1, error: 1, info: 1 };
    const level = allowedLevels[d.level] ? d.level : 'log';
    state.ide.logs.push({ level, msg: String(d.msg || '').slice(0, 2000) });
    renderIdeConsole();
  });

  /* ==================== CONTEXT SHEET, READER, VIEWER, PHOTO EDITOR, TTS ==================== */
  function openContextSheet(msgId) {
    const chat = getActiveChat(), msg = chat.messages.find(m => m.id === msgId); if (!msg) return;
    haptic(16);
    const v = getMsgVersion(msg), cleanText = msg.role === 'assistant' ? (parseThinkText(v.text, '').visible || v.text) : v.text;
    const bm = isBookmarked(msg.id), isSpeaking = state.ttsMsgId === msg.id, box = $('contextActions');
    box.innerHTML = `
      ${msg.role === 'user' ? '<button class="sheet-row-btn" data-ctx="edit"><span>Редактировать сообщение</span></button>' : `<button class="sheet-row-btn" data-ctx="canvas-edit"><span>Редактор текста (Канвас)</span></button><button class="sheet-row-btn" data-ctx="make-podcast"><span>В аудио-подкаст (2 голоса)</span></button><button class="sheet-row-btn" data-ctx="tts"><span>${isSpeaking ? 'Остановить озвучку' : 'Озвучить ответ'}</span></button>`}
      <button class="sheet-row-btn" data-ctx="fork"><span>Ответвить диалог отсюда (Fork)</span></button>
      <button class="sheet-row-btn" data-ctx="bm"><span>${bm ? 'Убрать из закладок' : 'Сохранить в закладки'}</span></button>
      <button class="sheet-row-btn" data-ctx="read"><span>Режим чтения (на весь экран)</span></button>
      <button class="sheet-row-btn" data-ctx="share"><span>Поделиться текстом</span></button>
      <button class="sheet-row-btn" data-ctx="share-card"><span>Карточка для сторис (9:16 / 1:1)</span></button>
      <button class="sheet-row-btn" data-ctx="share-link"><span>Поделиться публичной ссылкой</span></button>
      <button class="sheet-row-btn" data-ctx="export-docx"><span>Скачать Word (.docx)</span></button>
      <button class="sheet-row-btn" data-ctx="select"><span>Копировать часть текста</span></button>
      <button class="sheet-row-btn" data-ctx="quote"><span>Цитировать</span></button>
      <button class="sheet-row-btn" data-ctx="copy"><span>Копировать полностью</span></button>
      <button class="sheet-row-btn" data-ctx="delete" style="border-color:var(--border-strong);font-weight:600;"><span>Удалить сообщение</span></button>
    `;
    box.onclick = e => {
      const btn = e.target.closest('[data-ctx]'); if (!btn) return;
      const act = btn.dataset.ctx; closeModal('contextModal');
      if (act === 'edit') editUserMessage(msg.id);
      else if (act === 'canvas-edit') openCanvasEditor(msg.id);
      else if (act === 'make-podcast') openPodcastForMessage(cleanText);
      else if (act === 'share-card') openStoryCardGenerator(cleanText);
      else if (act === 'tts') speakText(msg.id, cleanText);
      else if (act === 'fork') forkChatAtMessage(msg.id);
      else if (act === 'bm') toggleBookmark(msg);
      else if (act === 'read') openReaderMode(cleanText);
      else if (act === 'share') shareTextNative(cleanText);
      else if (act === 'select') openDialog('Выделить и скопировать фрагмент', `<textarea class="field-textarea" readonly style="min-height:180px;">${escapeHtml(cleanText)}</textarea>`, [{ label: 'Копировать всё', cls: 'btn-secondary', onClick: () => { copyText(cleanText); closeModal('dialogModal'); } }, { label: 'Закрыть', cls: 'btn-primary', onClick: () => closeModal('dialogModal') }]);
      else if (act === 'quote') setQuote(cleanText);
      else if (act === 'copy') copyText(cleanText);
      else if (act === 'delete') { chat.messages = chat.messages.filter(m => m.id !== msgId); saveChats(true); renderMessages(); renderDrawerList(); showToast('Сообщение удалено'); }
    };
    openModal('contextModal');
  }
  function openReaderMode(mdText) { state.readerRawText = mdText || ''; $('readerBody').style.fontSize = state.readerFontSize + 'px'; $('readerBody').innerHTML = renderMarkdown(state.readerRawText, null, false); $('readerModal').classList.add('open'); }
  function renderFileViewerHighlighted() {
    const q = $('fileViewerSearch').value.trim(), raw = state.viewerRawText || '';
    if (!q) { $('fileViewerContent').textContent = raw; return; }
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    $('fileViewerContent').innerHTML = escapeHtml(raw).replace(re, m => `<mark class="search-hit">${m}</mark>`);
  }
  function openFileViewer(name, content) { state.viewerRawText = content || ''; $('fileViewerTitle').textContent = name || 'Файл'; $('fileViewerSearch').value = ''; renderFileViewerHighlighted(); $('btnFileViewerCopy').onclick = () => copyText(state.viewerRawText); openModal('fileViewerModal'); }
  function openPhotoEditor(attIdx) {
    const att = state.pendingAttachments[attIdx]; if (!att || att.kind !== 'image') return;
    const img = new Image();
    img.onload = () => {
      state.photoEdit = { idx: attIdx, img, rot: 0, crop: 'orig', qual: 0.72 };
      document.querySelectorAll('#photoCropSeg [data-crop]').forEach(b => b.classList.toggle('active', b.dataset.crop === 'orig'));
      document.querySelectorAll('#photoQualSeg [data-qual]').forEach(b => b.classList.toggle('active', b.dataset.qual === '0.72'));
      renderPhotoEditorCanvas(); openModal('photoEditorModal');
    };
    const safePeUrl = sanitizeImageDataUrl(att.dataUrl); if (!safePeUrl) { showToast('Некорректное изображение'); return; } img.src = safePeUrl;
  }
  function renderPhotoEditorCanvas() {
    const pe = state.photoEdit; if (!pe.img) return;
    const img = pe.img, swap = (Math.abs(pe.rot) % 180) === 90, rw = swap ? img.height : img.width, rh = swap ? img.width : img.height;
    const tmp = document.createElement('canvas'); tmp.width = rw; tmp.height = rh;
    const tctx = tmp.getContext('2d'); tctx.translate(rw / 2, rh / 2); tctx.rotate((pe.rot * Math.PI) / 180); tctx.drawImage(img, -img.width / 2, -img.height / 2);
    let cw = rw, ch = rh;
    if (pe.crop !== 'orig') { const [ax, ay] = pe.crop.split(':').map(Number), target = ax / ay; if (rw / rh > target) cw = Math.round(rh * target); else ch = Math.round(rw / target); }
    const out = $('photoEditorCanvas'); out.width = cw; out.height = ch;
    out.getContext('2d').drawImage(tmp, Math.round((rw - cw) / 2), Math.round((rh - ch) / 2), cw, ch, 0, 0, cw, ch);
    const dataUrl = out.toDataURL('image/jpeg', pe.qual);
    $('photoSizeLabel').textContent = `~${Math.round((dataUrl.length * 3) / 4 / 1024)} КБ (${cw}×${ch})`;
    pe.resultDataUrl = dataUrl;
  }
  function speakText(msgId, text) {
    if (!window.speechSynthesis) { showToast('Озвучка не поддерживается браузером'); return; }
    try { window.speechSynthesis.cancel(); window.speechSynthesis.resume(); } catch (e) {}
    const clean = (text || '').replace(/```[\s\S]*?```/g, 'Блок кода.').replace(/[#*_`>~]/g, '').trim(); if (!clean) return;
    const utter = new SpeechSynthesisUtterance(clean); utter.lang = 'ru-RU'; utter.rate = Number(state.settings.ttsRate) || 1;
    const ruVoice = (window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : []).find(v => /^ru/i.test(v.lang));
    if (ruVoice) utter.voice = ruVoice;
    utter.onend = utter.onerror = () => { state.ttsMsgId = null; renderMessages(); };
    state.ttsMsgId = msgId; renderMessages(); window.speechSynthesis.speak(utter);
  }
  function toggleTts(msgId, text) {
    if (state.ttsMsgId === msgId) { if (window.speechSynthesis) window.speechSynthesis.cancel(); state.ttsMsgId = null; renderMessages(); return; }
    speakText(msgId, text);
  }

  /* ==================== IN-CHAT SEARCH & SIMPLIFIED GESTURES (SECTION 7.2) ==================== */
  function runInChatSearch() {
    const q = $('chatSearchInput').value.trim();
    elChatContainer.querySelectorAll('mark.search-hit').forEach(m => m.replaceWith(document.createTextNode(m.textContent)));
    state.searchMatches = []; state.searchIdx = -1;
    if (!q) { $('chatSearchCount').textContent = '0/0'; return; }
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const walker = document.createTreeWalker(elChatContainer, NodeFilter.SHOW_TEXT, null);
    const nodes = []; let n;
    while ((n = walker.nextNode())) { if (n.parentElement && !n.parentElement.closest('script,style,button') && re.test(n.nodeValue)) nodes.push(n); re.lastIndex = 0; }
    for (const tn of nodes) {
      const frag = document.createDocumentFragment(); let last = 0, m; re.lastIndex = 0;
      while ((m = re.exec(tn.nodeValue)) !== null) {
        if (m.index > last) frag.appendChild(document.createTextNode(tn.nodeValue.slice(last, m.index)));
        const mark = document.createElement('mark'); mark.className = 'search-hit'; mark.textContent = m[0];
        frag.appendChild(mark); state.searchMatches.push(mark); last = m.index + m[0].length;
      }
      if (last < tn.nodeValue.length) frag.appendChild(document.createTextNode(tn.nodeValue.slice(last)));
      tn.parentNode.replaceChild(frag, tn);
    }
    if (state.searchMatches.length) jumpToSearchHit(0); else $('chatSearchCount').textContent = '0/0';
  }
  function jumpToSearchHit(idx) {
    if (!state.searchMatches.length) return;
    state.searchMatches.forEach(m => m.classList.remove('current'));
    state.searchIdx = (idx + state.searchMatches.length) % state.searchMatches.length;
    const hit = state.searchMatches[state.searchIdx];
    hit.classList.add('current'); hit.scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('chatSearchCount').textContent = (state.searchIdx + 1) + '/' + state.searchMatches.length;
  }

  function setQuote(text) { const clean = (text || '').replace(/\s+/g, ' ').trim().slice(0, 140); if (!clean) return; state.replyQuote = clean; elQuoteBarText.textContent = clean; elQuoteBar.classList.add('show'); haptic(14); elComposer.focus(); }
  function clearQuote() { state.replyQuote = null; elQuoteBar.classList.remove('show'); }

  let touchStartX = 0, touchStartY = 0, swipingMsgEl = null, swipingInner = null, swipingInd = null, edgeSwipe = false, longPressTimer = null;
  document.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0]; touchStartX = t.clientX; touchStartY = t.clientY;
    // Safe non-conflicting zone for drawer edge swipe (14px..36px from left avoids Android system back edge)
    edgeSwipe = touchStartX >= 14 && touchStartX <= 38 && !elDrawer.classList.contains('open');
    const wrapper = e.target.closest('.msg-wrapper');
    if (wrapper && !edgeSwipe && !e.target.closest('pre, .md-table-wrap, .diagram-canvas, .viz-card, .code-window, button')) {
      swipingMsgEl = wrapper; swipingInner = wrapper.querySelector('.msg-inner'); swipingInd = wrapper.querySelector('.swipe-reply-indicator');
      clearTimeout(longPressTimer);
      longPressTimer = setTimeout(() => { if (swipingMsgEl) openContextSheet(swipingMsgEl.dataset.msgId); swipingMsgEl = null; }, 480);
    } else swipingMsgEl = null;
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartX, dy = e.touches[0].clientY - touchStartY;
    if (Math.abs(dx) > 8 || Math.abs(dy) > 8) clearTimeout(longPressTimer);
    if (edgeSwipe && dx > 10 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const w = elDrawer.offsetWidth || 300;
      elDrawer.classList.add('dragging'); elDrawerBackdrop.classList.add('dragging');
      elDrawer.style.transform = `translateX(${Math.min(0, -w + dx)}px)`;
      elDrawerBackdrop.style.visibility = 'visible'; elDrawerBackdrop.style.opacity = Math.min(1, dx / w);
      return;
    }
    if (elDrawer.classList.contains('open') && dx < -10 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const w = elDrawer.offsetWidth || 300;
      elDrawer.classList.add('dragging'); elDrawerBackdrop.classList.add('dragging');
      elDrawer.style.transform = `translateX(${Math.max(-w, dx)}px)`;
      elDrawerBackdrop.style.opacity = Math.max(0, 1 + dx / w);
      return;
    }
    if (swipingMsgEl && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      const clamped = dx > 0 ? Math.min(72, dx * 0.65) : Math.max(-72, dx * 0.65);
      swipingInner.classList.add('swiping'); swipingInner.style.transform = `translateX(${clamped}px)`;
      if (dx > 0) {
        const prog = Math.min(1, clamped / 52);
        swipingInd.style.opacity = prog; swipingInd.style.transform = `translateY(-50%) scale(${0.6 + prog * 0.4})`;
      }
    }
  }, { passive: true });

  document.addEventListener('touchend', e => {
    clearTimeout(longPressTimer);
    const endX = e.changedTouches[0] ? e.changedTouches[0].clientX : touchStartX;
    if (elDrawer.classList.contains('dragging')) {
      const dxD = endX - touchStartX, w = elDrawer.offsetWidth || 300;
      elDrawer.classList.remove('dragging'); elDrawerBackdrop.classList.remove('dragging');
      elDrawer.style.transform = ''; elDrawerBackdrop.style.opacity = ''; elDrawerBackdrop.style.visibility = '';
      if (edgeSwipe && dxD > w * 0.28) openDrawer();
      else if (elDrawer.classList.contains('open') && dxD < -w * 0.25) closeDrawer();
      edgeSwipe = false;
    }
    if (!swipingMsgEl) return;
    swipingInner.classList.remove('swiping'); swipingInner.style.transform = ''; swipingInd.style.opacity = 0;
    if (endX - touchStartX > 64) {
      const msg = getActiveChat().messages.find(m => m.id === swipingMsgEl.dataset.msgId);
      if (msg) setQuote(parseThinkText(getMsgVersion(msg).text, '').visible || getMsgVersion(msg).text);
    } else if (endX - touchStartX < -64) {
      const msg = getActiveChat().messages.find(m => m.id === swipingMsgEl.dataset.msgId);
      if (msg) { haptic(16); toggleBookmark(msg.id); }
    }
    swipingMsgEl = null;
  }, { passive: true });

  elChatContainer.addEventListener('contextmenu', e => { const wrapper = e.target.closest('.msg-wrapper'); if (wrapper) { e.preventDefault(); openContextSheet(wrapper.dataset.msgId); } });

  /* ==================== MODALS, CHAT MENU & BULK ACTIONS (SECTION 8) ==================== */
  function openDrawer() { elDrawer.classList.add('open'); elDrawerBackdrop.classList.add('open'); }
  function closeDrawer() { elDrawer.classList.remove('open'); elDrawerBackdrop.classList.remove('open'); }
  function openModal(id) { $(id).classList.add('open'); }
  function closeModal(id) { $(id).classList.remove('open'); }

  function openDialog(title, bodyHtml, buttons) {
    $('dialogTitle').textContent = title; $('dialogBody').innerHTML = bodyHtml;
    const btnRow = $('dialogBtns'); btnRow.innerHTML = '';
    (Array.isArray(buttons) && buttons.length ? buttons : [{ label: 'Закрыть', cls: 'btn-primary', onClick: () => closeModal('dialogModal') }]).forEach(b => { const btn = document.createElement('button'); btn.className = b.cls || 'btn-secondary'; btn.textContent = b.label; btn.addEventListener('click', b.onClick); btnRow.appendChild(btn); });
    openModal('dialogModal');
  }

  function deleteChatsByIds(idSet) {
    state.chats = state.chats.filter(c => !idSet.has(c.id));
    state.queue = state.queue.filter(q => !idSet.has(q.chatId));
    if (idSet.has(state.activeChatId)) state.activeChatId = (state.chats.find(c => !c.archived) || state.chats[0])?.id || null;
    state.selectedChatIds.clear();
    saveChats(true); renderAll();
  }

  function openChatMenu(chatId) {
    const chat = state.chats.find(c => c.id === chatId); if (!chat) return;
    $('chatMenuTitle').textContent = chat.title;
    const box = $('chatMenuActions'), folderTags = FOLDERS.filter(f => !['Все', 'Избранное', 'Архив'].includes(f));
    box.innerHTML = `
      <button class="sheet-row-btn" data-cm="pin"><span>${chat.pinned ? 'Открепить чат' : 'Закрепить чат'}</span></button>
      <button class="sheet-row-btn" data-cm="fav"><span>${chat.favorite ? 'Убрать из Избранного' : 'В Избранное'}</span></button>
      <button class="sheet-row-btn" data-cm="archive"><span>${chat.archived ? 'Восстановить из архива' : 'Архивировать чат'}</span></button>
      <button class="sheet-row-btn" data-cm="rename"><span>Переименовать</span></button>
      <div style="padding:6px 2px;font-size:12px;color:var(--text-muted);">Папка / тег:</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px;">${['Все', ...folderTags].map(f => `<button class="folder-chip ${chat.folder === f ? 'active' : ''}" data-cm-folder="${f}">${f}</button>`).join('')}</div>
      <button class="sheet-row-btn" data-cm="delete" style="border-color:var(--text);font-weight:600;"><span>Удалить чат</span></button>
    `;
    box.onclick = ev => {
      const act = ev.target.closest('[data-cm]'), fld = ev.target.closest('[data-cm-folder]');
      if (fld) { chat.folder = fld.dataset.cmFolder; saveChats(true); renderDrawerList(); closeModal('chatMenuModal'); showToast('Папка: ' + chat.folder); return; }
      if (!act) return;
      const type = act.dataset.cm; closeModal('chatMenuModal');
      if (type === 'pin') { chat.pinned = !chat.pinned; saveChats(true); renderDrawerList(); }
      else if (type === 'fav') { chat.favorite = !chat.favorite; saveChats(true); renderDrawerList(); }
      else if (type === 'archive') { chat.archived = !chat.archived; saveChats(true); renderAll(); showToast(chat.archived ? 'Чат в архиве' : 'Восстановлено из архива'); }
      else if (type === 'rename') openDialog('Переименовать чат', `<input type="text" class="field-input" id="renameInput" value="${escapeHtml(chat.title)}">`, [{ label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') }, { label: 'Сохранить', cls: 'btn-primary', onClick: () => { const v = $('renameInput').value.trim(); if (v) { chat.title = v; saveChats(true); renderHeader(); renderDrawerList(); } closeModal('dialogModal'); } }]);
      else if (type === 'delete') openDialog('Удалить чат?', `<p style="margin:0 0 8px;font-size:14px;color:var(--text-muted);">Чат «${escapeHtml(chat.title)}» и его ожидающие запросы в очереди будут удалены.</p>`, [{ label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') }, { label: 'Удалить', cls: 'btn-primary', onClick: () => { deleteChatsByIds(new Set([chatId])); closeModal('dialogModal'); showToast('Чат удалён'); } }]);
    };
    openModal('chatMenuModal');
  }

  /* ==================== PWA & OFFLINE SUPPORT (SECTION 11) ==================== */

  function forkChatAtMessage(msgId) {
    const chat = getActiveChat();
    const idx = chat.messages.findIndex(m => m.id === msgId);
    if (idx === -1) return;
    const clonedMsgs = JSON.parse(JSON.stringify(chat.messages.slice(0, idx + 1)));
    const forked = createChatObj(false);
    forked.title = (chat.title || 'Новый чат').replace(/\s*\(ветка\)$/, '') + ' (ветка)';
    forked.folder = chat.folder || 'Все';
    forked.messages = clonedMsgs;
    forked.updatedAt = Date.now();
    state.incognito = false;
    state.chats.unshift(forked);
    state.activeChatId = forked.id;
    state.visibleWindowCount = MSG_WINDOW_STEP;
    saveChats(true);
    renderAll();
    showToast('Создана ветка диалога');
  }

  function updateContextMeter() {
    const chat = getActiveChat();
    const total = chat.messages.length;
    const inWindow = Math.min(total, 16);
    const recent = chat.messages.slice(-16);
    const chars = recent.reduce((s, m) => s + ((getMsgVersion(m).text || '').length), 0);
    const kb = (chars / 1024).toFixed(1);
    const pct = Math.min(100, Math.round((inWindow / 16) * 100));
    if ($('ctxMeterLabel')) $('ctxMeterLabel').textContent = `Контекст: ${inWindow} из ${Math.max(16, total)} сообщ.`;
    if ($('ctxMeterSize')) $('ctxMeterSize').textContent = `~${kb} КБ`;
    if ($('ctxMeterFill')) $('ctxMeterFill').style.width = pct + '%';
  }

  function compressChatToNew() {
    closeModal('headerMoreModal');
    const chat = getActiveChat();
    if (!chat.messages.length) { showToast('Диалог пуст'); return; }
    const digest = chat.messages.slice(-24).map(m => {
      const role = m.role === 'user' ? 'Пользователь' : 'Fox AI';
      const txt = (parseThinkText(getMsgVersion(m).text, '').visible || getMsgVersion(m).text || '').trim().replace(/\s+/g, ' ');
      return `- ${role}: ${txt.slice(0, 260)}${txt.length > 260 ? '…' : ''}`;
    }).join('\n');
    startNewChat();
    elComposer.value = 'Кратко резюмируй контекст нашего прошлого диалога и подтверди, что готов продолжить:\n\n' + digest.slice(0, 3500);
    autoResizeComposer();
    setSendButtonState();
    elComposer.focus();
    showToast('Контекст сжат в новый чат — нажмите отправить');
  }

  function buildPrintableReportHtml(chat) {
    const body = chat.messages.map(m => {
      const v = getMsgVersion(m);
      const isUser = m.role === 'user';
      const txt = isUser ? escapeHtml(v.text || '').replace(/\n/g, '<br>') : renderMarkdown(parseThinkText(v.text, v.think).visible || v.text || '', m.id, false);
      return `<section class="rep-msg ${m.role}"><div class="rep-role">${isUser ? 'Вы' : 'Fox AI'}</div><div class="rep-body">${txt}</div></section>`;
    }).join('');
    return `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>${escapeHtml(chat.title || 'Fox AI')}</title><style>
      body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:780px;margin:0 auto;padding:28px 20px;color:#111;background:#fff;line-height:1.6;}
      h1{font-size:22px;margin:0 0 6px;border-bottom:1px solid #ddd;padding-bottom:10px;}
      .rep-meta{font-size:12px;color:#666;margin-bottom:22px;}
      .rep-msg{margin:0 0 18px;padding:12px 14px;border-radius:12px;border:1px solid #e5e5e5;page-break-inside:avoid;}
      .rep-msg.user{background:#f5f5f5;}
      .rep-role{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#555;margin-bottom:6px;}
      pre{background:#f7f7f7;border:1px solid #e0e0e0;border-radius:8px;padding:10px;overflow-x:auto;font-size:12.5px;}
      table{width:100%;border-collapse:collapse;margin:10px 0;font-size:13px;}
      th,td{border:1px solid #ddd;padding:6px 8px;text-align:left;}
      th{background:#f3f3f3;}
      svg{max-width:100%;height:auto;}
      .code-tools,.code-expand-long-btn,.chart-toolbar,.table-bar button,.bundle-run-btn{display:none!important;}
      @media print{body{padding:0;}.rep-msg{border-color:#ccc;}}
    </style></head><body><h1>${escapeHtml(chat.title || 'Диалог Fox AI')}</h1><div class="rep-meta">Экспорт Fox AI · ${new Date().toLocaleString('ru-RU')} · Сообщений: ${chat.messages.length}</div>${body}</body></html>`;
  }

  function exportChatHtmlReport() {
    const chat = getActiveChat();
    if (!chat.messages.length) { showToast('Нет сообщений для экспорта'); return; }
    downloadFile((chat.title || 'fox-ai-report').replace(/[^a-zа-яё0-9_-]/gi, '_') + '.html', buildPrintableReportHtml(chat), 'text/html;charset=utf-8');
    closeModal('exportModal');
    showToast('HTML-отчёт скачан');
  }

  function exportChatPdfPrint() {
    const chat = getActiveChat();
    if (!chat.messages.length) { showToast('Нет сообщений для печати'); return; }
    closeModal('exportModal');
    const html = buildPrintableReportHtml(chat);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const w = window.open(blobUrl, '_blank', 'noopener,noreferrer');
    if (w) {
      setTimeout(() => { URL.revokeObjectURL(blobUrl); }, 60000);
    } else {
      URL.revokeObjectURL(blobUrl);
      downloadFile('fox-ai-print.html', html, 'text/html;charset=utf-8');
      showToast('Браузер заблокировал окно — сохранён HTML для печати');
    }
  }

  function assertSafeZipUncompressedSize(zip) {
    let total = 0;
    for (const entry of Object.values(zip.files || {})) {
      const uSize = entry && entry._data && Number(entry._data.uncompressedSize);
      if (Number.isFinite(uSize) && uSize > 0) total += uSize;
      if (total > MAX_ZIP_UNCOMPRESSED_BYTES) throw new Error('Архив документа слишком большой после распаковки (лимит 25 МБ)');
    }
  }
  async function extractDocxFile(file) {
    if (file.size > 15 * 1024 * 1024) throw new Error('DOCX слишком большой (макс. 15 МБ)');
    if (typeof window.JSZip === 'undefined') throw new Error('Для чтения .docx нужен интернет (JSZip)');
    const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
    assertSafeZipUncompressedSize(zip);
    const xmlEntry = zip.file('word/document.xml');
    if (!xmlEntry) throw new Error('Повреждённый файл DOCX');
    const xmlStr = await xmlEntry.async('string');
    if (xmlStr.length > MAX_ZIP_UNCOMPRESSED_BYTES) throw new Error('Содержимое DOCX превышает безопасный лимит');
    const doc = new DOMParser().parseFromString(xmlStr, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Error('Повреждённая XML-структура DOCX');
    const paras = Array.from(doc.getElementsByTagName('w:p')).map(p =>
      Array.from(p.getElementsByTagName('w:t')).map(t => t.textContent).join('')
    ).filter(Boolean);
    const full = paras.join('\n');
    const truncated = full.length > MAX_DOC_CHARS;
    return {
      content: full.slice(0, MAX_DOC_CHARS),
      metaNote: `DOCX · ${paras.length} абз.` + (truncated ? ` (обрезано до ${MAX_DOC_CHARS} симв.)` : '')
    };
  }

  async function extractXlsxFile(file) {
    if (file.size > 15 * 1024 * 1024) throw new Error('XLSX слишком большой (макс. 15 МБ)');
    if (typeof window.JSZip === 'undefined') throw new Error('Для чтения .xlsx нужен интернет (JSZip)');
    const zip = await window.JSZip.loadAsync(await file.arrayBuffer());
    assertSafeZipUncompressedSize(zip);
    let shared = [];
    const ssEntry = zip.file('xl/sharedStrings.xml');
    if (ssEntry) {
      const ssDoc = new DOMParser().parseFromString(await ssEntry.async('string'), 'application/xml');
      shared = Array.from(ssDoc.getElementsByTagName('si')).map(si =>
        Array.from(si.getElementsByTagName('t')).map(t => t.textContent).join('')
      );
    }
    const sheetNames = Object.keys(zip.files).filter(n => /^xl\/worksheets\/sheet\d+\.xml$/i.test(n)).sort();
    if (!sheetNames.length) throw new Error('Листы не найдены в XLSX');
    const parts = [];
    for (let sIdx = 0; sIdx < Math.min(sheetNames.length, 4); sIdx++) {
      const sDoc = new DOMParser().parseFromString(await zip.file(sheetNames[sIdx]).async('string'), 'application/xml');
      const rows = Array.from(sDoc.getElementsByTagName('row')).slice(0, 80).map(r =>
        Array.from(r.getElementsByTagName('c')).map(c => {
          const t = c.getAttribute('t');
          const v = c.getElementsByTagName('v')[0]?.textContent || c.getElementsByTagName('t')[0]?.textContent || '';
          return t === 's' ? (shared[Number(v)] || '') : v;
        })
      ).filter(r => r.some(x => String(x).trim() !== ''));
      if (rows.length) {
        const md = rows.map((r, ri) => '| ' + r.map(x => String(x).replace(/\|/g, '/')).join(' | ') + ' |' + (ri === 0 ? '\n| ' + r.map(() => '---').join(' | ') + ' |' : '')).join('\n');
        parts.push(`### Лист ${sIdx + 1}\n` + md);
      }
    }
    const full = parts.join('\n\n');
    const truncated = full.length > MAX_DOC_CHARS;
    return {
      content: full.slice(0, MAX_DOC_CHARS),
      metaNote: `XLSX · листов: ${sheetNames.length}` + (truncated ? ` (обрезано до ${MAX_DOC_CHARS} симв.)` : '')
    };
  }

  function parseCsvToMarkdown(raw) {
    const lines = raw.trim().split(/\r?\n/).slice(0, 80);
    if (!lines.length) return '';
    const sep = lines[0].includes(';') && !lines[0].includes(',') ? ';' : ',';
    const rows = lines.map(l => l.split(sep).map(c => c.trim().replace(/^"|"$/g, '').replace(/\|/g, '/')));
    return rows.map((r, i) => '| ' + r.join(' | ') + ' |' + (i === 0 ? '\n| ' + r.map(() => '---').join(' | ') + ' |' : '')).join('\n');
  }

  const syncChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('foxai_sync_v1') : null;
  const tabId = uid();
  function broadcastSync(kind) {
    if (syncChannel) { try { syncChannel.postMessage({ kind, from: tabId, ts: Date.now() }); } catch (e) {} }
  }
  if (syncChannel) {
    syncChannel.onmessage = async ev => {
      if (!ev.data || ev.data.from === tabId) return;
      const k = ev.data.kind;
      if (k === 'chats' && !state.isStreaming) {
        const fresh = await FoxDB.get('chats');
        if (Array.isArray(fresh) && fresh.length) { state.chats = fresh; renderDrawerList(); if (!state.incognito) renderMessages(false); }
      } else if (k === 'theme') {
        const th = lsGet(LS_KEYS.THEME, 'dark');
        document.documentElement.setAttribute('data-theme', th);
      } else if (k === 'quota') {
        state.quota = lsGet(LS_KEYS.QUOTA, { date: todayKey(), count: 0 });
        syncQuota();
      } else if (k === 'memory') {
        const mem = await FoxDB.get('memory');
        if (Array.isArray(mem)) { state.memory = mem; renderMemoryList(); }
      }
    };
  }


  /* ==================== v16.1 HD 1080p STUDIO 2D FOX ANIMATION ENGINE (60FPS SPRING PHYSICS) ==================== */
  let foxRafId = null;
  let foxState = null;

  function stopFoxMascot() {
    if (foxRafId) { cancelAnimationFrame(foxRafId); foxRafId = null; }
  }

  function startFoxMascot() {
    stopFoxMascot();
    const stage = $('foxMascotStage');
    const actor = $('foxActor');
    const shadow = $('foxShadow');
    const word = $('foxWord');
    const wrap = $('foxSpriteWrap');
    if (!stage || !actor || !word || !wrap) return;

    const letters = Array.from(word.querySelectorAll('.fox-letter'));
    if (!letters.length) return;

    const poseKeys = ['walk1', 'walk2', 'walk3', 'hop', 'sit', 'stretch', 'happy', 'sleep'];
    const imgs = {};
    poseKeys.forEach(k => { imgs[k] = $('hero_fox_' + k); });

    let activePose = 'sit';
    const setPose = pose => {
      const mapped = imgs[pose] ? pose : (pose === 'groom' || pose === 'tilt' || pose === 'wave' ? 'sit' : (pose === 'pet' || pose === 'spin' || pose === 'celebrate' ? 'happy' : 'sit'));
      if (mapped !== activePose) {
        if (imgs[activePose]) imgs[activePose].classList.remove('active');
        if (imgs[mapped]) imgs[mapped].classList.add('active');
        activePose = mapped;
        updateFoxWearableAnchor('hero', mapped);
      }
      wrap.dataset.pose = pose;
    };
    updateFoxWearableAnchor('hero', 'sit');

    const getPerches = () => {
      const sr = stage.getBoundingClientRect();
      return letters.map((el, idx) => {
        const r = el.getBoundingClientRect();
        const ch = el.textContent.trim();
        const isLower = ch === 'o' || ch === 'x';
        const topOffset = isLower ? r.height * 0.27 : r.height * 0.06;
        return { idx, el, x: (r.left - sr.left) + r.width * 0.5, y: (r.top - sr.top) + topOffset };
      });
    };

    const spawnSparks = (x, y, count, withHearts) => {
      for (let i = 0; i < count; i++) {
        if (withHearts && i % 2 === 0) {
          const h = document.createElement('span');
          h.className = 'fox-heart-spark';
          h.textContent = i % 4 === 0 ? '✦' : '♥';
          h.style.color = i % 4 === 0 ? '#fbbf24' : '#f472b6';
          h.style.left = x + 'px';
          h.style.top = (y - 18) + 'px';
          h.style.setProperty('--dx', ((Math.random() - 0.5) * 34).toFixed(1) + 'px');
          stage.appendChild(h);
          setTimeout(() => h.remove(), 860);
          continue;
        }
        const sp = document.createElement('span');
        sp.className = 'fox-spark';
        sp.style.left = x + 'px';
        sp.style.top = y + 'px';
        const ang = -Math.PI * (0.15 + Math.random() * 0.7);
        const dist = 12 + Math.random() * 18;
        sp.style.setProperty('--dx', (Math.cos(ang) * dist).toFixed(1) + 'px');
        sp.style.setProperty('--dy', (Math.sin(ang) * dist).toFixed(1) + 'px');
        stage.appendChild(sp);
        setTimeout(() => sp.remove(), 460);
      }
    };

    const pressLetter = idx => {
      const l = letters[idx];
      if (!l) return;
      l.classList.add('pressed');
      setTimeout(() => l.classList.remove('pressed'), 190);
    };

    let perches = getPerches();
    const startP = perches[1] || perches[0];
    foxState = {
      x: startP.x, y: startP.y,
      curIdx: startP.idx, targetIdx: 3, dir: 1, smoothDir: 1,
      mode: 'walk', modeTimer: 0, modeDuration: 2.0, phase: 0, walkFramePhase: 0,
      hopProgress: 0, hopFromX: startP.x, hopFromY: startP.y, hopToX: startP.x, hopToY: startP.y,
      landSquash: 0, tapCount: 0,
      curRot: 0, curTy: 0, curSx: 1, curSy: 1
    };

    const walkSeq = ['walk1', 'walk2', 'walk3', 'walk2'];

    const NY_WISHES = [
      'Пусть в новом году самые сложные задачи решаются с первой попытки!',
      'В 2027-м тебя ждёт проект, которым будешь реально гордиться ✦',
      'Пусть энергии хватает на идеи, а времени — на отдых!',
      'Новогоднее предсказание: впереди неожиданный крутой поворот к лучшему.',
      'Пусть каждый дедлайн закрывается легко и без ночных авралов!',
      'Желаю в новом году меньше рутины и больше моментов «ого, сработало!»',
      'Пусть рядом будут свои люди, а в голове — только ясные мысли.',
      'Лиса нагадала: в новом году одна давняя мечта точно станет реальностью ✦',
      'Пусть код компилируется чисто, а планы сбываются на 100%!',
      'В новом году тебя ждёт классный прорыв в том, что ты сейчас делаешь.',
      'Пусть каждый месяц приносит хотя бы один повод искренне улыбнуться!',
      'С наступающим! Пусть удача бегает за тобой так же резво, как лиса по буквам.'
    ];

    const syncFoxMoodLabel = (mode) => {
      const mEl = $('foxMoodText');
      if (!mEl) return;
      const labels = {
        walk: 'Лиса гуляет',
        hop: 'Лиса прыгает',
        pounce: 'Лиса охотится',
        zoomies: 'Лиса носится',
        peek: 'Лиса на дозоре',
        stretch: 'Лиса тянется',
        groom: 'Лиса умывается',
        sleep: 'Лиса дремлет',
        ny_firework: 'С Новым годом!',
        happy: 'Лиса рада',
        spin: 'Лиса в восторге',
        tilt: 'Лиса думает',
        sit: 'Лиса готова'
      };
      mEl.textContent = labels[mode] || 'Лиса готова';
    };

    let wishBubbleTimer = null;
    const showFoxWishBubble = (text) => {
      const b = $('foxWishBubble');
      if (!b) return;
      b.textContent = text;
      b.hidden = false;
      b.classList.remove('show');
      void b.offsetWidth;
      b.classList.add('show');
      clearTimeout(wishBubbleTimer);
      wishBubbleTimer = setTimeout(() => {
        b.classList.remove('show');
        setTimeout(() => { b.hidden = true; }, 260);
      }, 4200);
    };

    const triggerNewYearMagic = () => {
      haptic(14);
      foxState.mode = 'ny_firework';
      foxState.modeTimer = 0;
      foxState.modeDuration = 1.65;
      foxState.nyBurstStage = 0;
      actor.classList.remove('is-sleeping');
      pressLetter(foxState.curIdx);
      syncFoxMoodLabel('ny_firework');
      spawnSparks(foxState.x, foxState.y - 10, 12, true);

      const wish = NY_WISHES[Math.floor(Math.random() * NY_WISHES.length)];
      let bonusNote = '';
      try {
        if (!localStorage.getItem('fox_ny_2027_gift_claimed')) {
          localStorage.setItem('fox_ny_2027_gift_claimed', '1');
          const ws = loadWardrobeState();
          ws.bonusChests = (ws.bonusChests || 0) + 1;
          saveWardrobeState(ws);
          const badge = $('heroChestBadge');
          if (badge) {
            const cnt = getAvailableChestsCount();
            badge.textContent = String(cnt);
            badge.classList.toggle('has-chests', cnt > 0);
          }
          bonusNote = ' · Подарок от лисы: +1 сундук в Гардероб!';
          showToast('Новогодний подарок от лисы: +1 сундук в Гардероб!');
        }
      } catch {}
      showFoxWishBubble(wish + bonusNote);
    };

    const pickNextAction = () => {
      perches = getPerches();
      const roll = Math.random();
      if (state.mode === 'deep' && roll < 0.22) {
        foxState.mode = 'tilt'; foxState.modeDuration = 2.6 + Math.random() * 1.2;
      } else if (roll < 0.30) {
        let nextIdx = Math.floor(Math.random() * perches.length);
        if (nextIdx === foxState.curIdx) nextIdx = (foxState.curIdx + 1) % perches.length;
        foxState.targetIdx = nextIdx;
        const distIdx = Math.abs(nextIdx - foxState.curIdx);
        const crossesGap = (foxState.curIdx <= 2 && nextIdx >= 3) || (foxState.curIdx >= 3 && nextIdx <= 2);
        foxState.dir = perches[nextIdx].x >= foxState.x ? 1 : -1;
        if (crossesGap || distIdx >= 2 || Math.random() < 0.36) {
          foxState.mode = 'hop';
          foxState.hopProgress = 0;
          foxState.hopFromX = foxState.x; foxState.hopFromY = foxState.y;
          foxState.hopToX = perches[nextIdx].x; foxState.hopToY = perches[nextIdx].y;
          foxState.modeDuration = 0.56 + distIdx * 0.08;
        } else {
          foxState.mode = 'walk';
          foxState.modeDuration = 1.9;
        }
      } else if (roll < 0.41) {
        let nextIdx = (foxState.curIdx + 2) % perches.length;
        if (nextIdx === foxState.curIdx) nextIdx = (foxState.curIdx + 1) % perches.length;
        foxState.targetIdx = nextIdx;
        foxState.dir = perches[nextIdx].x >= foxState.x ? 1 : -1;
        foxState.mode = 'pounce';
        foxState.hopFromX = foxState.x; foxState.hopFromY = foxState.y;
        foxState.hopToX = perches[nextIdx].x; foxState.hopToY = perches[nextIdx].y;
        foxState.modeDuration = 1.35;
      } else if (roll < 0.49) {
        foxState.mode = 'zoomies';
        foxState.zoomLegs = 2;
        foxState.targetIdx = foxState.curIdx < 2 ? (perches.length - 1) : 0;
        foxState.dir = perches[foxState.targetIdx].x >= foxState.x ? 1 : -1;
        foxState.modeDuration = 3.2;
      } else if (roll < 0.59) {
        foxState.mode = 'peek';
        foxState.peekBaseDir = foxState.dir;
        foxState.modeDuration = 2.4;
      } else if (roll < 0.70) {
        foxState.mode = 'sit'; foxState.modeDuration = 2.4 + Math.random() * 1.4;
      } else if (roll < 0.79) {
        foxState.mode = 'tilt'; foxState.modeDuration = 2.1 + Math.random() * 0.9;
      } else if (roll < 0.87) {
        foxState.mode = 'stretch'; foxState.modeDuration = 2.2 + Math.random() * 0.8;
      } else if (roll < 0.93) {
        foxState.mode = 'groom'; foxState.modeDuration = 2.1 + Math.random() * 1.0;
      } else {
        foxState.mode = 'sleep'; foxState.modeDuration = 4.0 + Math.random() * 2.0;
      }
      const hr = new Date().getHours();
      if ((hr >= 23 || hr < 6) && !['walk', 'hop', 'pounce', 'zoomies'].includes(foxState.mode) && Math.random() < 0.50) {
        foxState.mode = 'sleep'; foxState.modeDuration = 5.2 + Math.random() * 2.4;
      }
      foxState.modeTimer = 0;
      actor.classList.toggle('is-sleeping', foxState.mode === 'sleep');
      syncFoxMoodLabel(foxState.mode);
    };

    const triggerHappy = (celebrateSpin) => {
      haptic(10);
      foxState.tapCount = (foxState.tapCount || 0) + 1;
      const nowD = new Date();
      const isNySeason = (nowD.getMonth() === 11 && nowD.getDate() >= 15) || (nowD.getMonth() === 0 && nowD.getDate() <= 14);
      if (isNySeason && !celebrateSpin && foxState.tapCount % 4 === 0) {
        triggerNewYearMagic();
        return;
      }
      const doSpin = celebrateSpin || (foxState.tapCount % 3 === 0);
      foxState.mode = doSpin ? 'spin' : 'happy';
      foxState.modeTimer = 0;
      foxState.modeDuration = doSpin ? 1.15 : 1.75;
      actor.classList.remove('is-sleeping');
      pressLetter(foxState.curIdx);
      spawnSparks(foxState.x, foxState.y - 6, 8, true);
      syncFoxMoodLabel(foxState.mode);
    };
    window.__triggerFoxCelebrate = () => { if (foxState) triggerHappy(true); };
    window.__triggerFoxNewYear = () => { if (foxState) triggerNewYearMagic(); };

    const goToLetter = idx => {
      perches = getPerches();
      if (!perches[idx]) return;
      haptic(8);
      if (idx === foxState.curIdx) { triggerHappy(false); return; }
      foxState.targetIdx = idx;
      foxState.dir = perches[idx].x >= foxState.x ? 1 : -1;
      foxState.mode = 'hop';
      foxState.hopProgress = 0;
      foxState.hopFromX = foxState.x; foxState.hopFromY = foxState.y;
      foxState.hopToX = perches[idx].x; foxState.hopToY = perches[idx].y;
      foxState.modeDuration = 0.56;
      foxState.modeTimer = 0;
      actor.classList.remove('is-sleeping');
    };

    actor.addEventListener('click', e => { e.stopPropagation(); triggerHappy(false); });
    actor.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); triggerHappy(false); } });
    word.addEventListener('click', e => {
      const fl = e.target.closest('.fox-letter');
      if (fl) goToLetter(Number(fl.dataset.fl));
    });
    if ($('btnOpenWardrobeHero')) {
      $('btnOpenWardrobeHero').addEventListener('click', () => openFoxWardrobe());
    }
    if ($('nyCountdownPill')) {
      $('nyCountdownPill').addEventListener('click', () => triggerNewYearMagic());
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setPose('sit');
      actor.style.transform = `translate3d(${foxState.x.toFixed(1)}px, ${foxState.y.toFixed(1)}px, 0)`;
      if (shadow) shadow.style.transform = `translate3d(${foxState.x.toFixed(1)}px, ${(foxState.y - 2).toFixed(1)}px, 0)`;
      return;
    }

    let lastTs = performance.now();
    const lerp = (a, b, k) => a + (b - a) * Math.min(1, k);

    const tick = now => {
      if (!document.body.contains(stage)) { stopFoxMascot(); return; }
      const dt = Math.min(0.033, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      if (document.hidden) { foxRafId = requestAnimationFrame(tick); return; }

      foxState.phase += dt;
      foxState.modeTimer += dt;
      if (foxState.landSquash > 0) foxState.landSquash = Math.max(0, foxState.landSquash - dt * 5.2);

      // Silky 60fps smooth turn-around interpolation
      foxState.smoothDir = lerp(foxState.smoothDir, foxState.dir, dt * 14);
      const safeDirScale = Math.abs(foxState.smoothDir) < 0.08 ? (foxState.dir * 0.08) : foxState.smoothDir;

      let hopLift = 0, tgtRot = 0, tgtSx = 1, tgtSy = 1, tgtTy = 0;

      if (foxState.mode === 'walk') {
        perches = getPerches();
        const tgt = perches[foxState.targetIdx] || perches[0];
        const dx = tgt.x - foxState.x;
        const speed = 56;
        if (Math.abs(dx) <= speed * dt + 1.5) {
          foxState.x = tgt.x; foxState.y = tgt.y; foxState.curIdx = tgt.idx;
          foxState.landSquash = 0.65;
          pressLetter(tgt.idx);
          pickNextAction();
        } else {
          foxState.dir = dx >= 0 ? 1 : -1;
          foxState.x += Math.sign(dx) * speed * dt;
          let nearest = perches[0], bestD = 9999;
          for (const p of perches) { const d = Math.abs(p.x - foxState.x); if (d < bestD) { bestD = d; nearest = p; } }
          foxState.y = lerp(foxState.y, nearest.y, dt * 15);
          foxState.walkFramePhase += dt * 7.8;
          const frameIdx = Math.floor(foxState.walkFramePhase) % walkSeq.length;
          setPose(walkSeq[frameIdx]);
          const stride = Math.sin(foxState.walkFramePhase * Math.PI * 0.5);
          tgtTy = -Math.abs(stride) * 3.0;
          tgtRot = stride * 2.2;
          tgtSy = 1 + Math.abs(stride) * 0.025;
          tgtSx = 1 - Math.abs(stride) * 0.015;
        }
      } else if (foxState.mode === 'hop') {
        setPose('hop');
        foxState.hopProgress = Math.min(1, foxState.modeTimer / foxState.modeDuration);
        const t = foxState.hopProgress;
        const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        foxState.x = foxState.hopFromX + (foxState.hopToX - foxState.hopFromX) * ease;
        foxState.y = foxState.hopFromY + (foxState.hopToY - foxState.hopFromY) * ease;
        const peak = 32 + Math.min(15, Math.abs(foxState.hopToX - foxState.hopFromX) * 0.14);
        const arc = Math.sin(t * Math.PI);
        hopLift = arc * peak;
        tgtRot = (0.5 - t) * -16;
        tgtSy = 1 + arc * 0.09;
        tgtSx = 1 - arc * 0.05;
        if (t >= 1) {
          foxState.curIdx = foxState.targetIdx;
          foxState.landSquash = 1.0;
          pressLetter(foxState.curIdx);
          spawnSparks(foxState.x, foxState.y - 2, 5, false);
          pickNextAction();
        }
      } else if (foxState.mode === 'sit') {
        setPose('sit');
        const br = Math.sin(foxState.phase * 2.4);
        tgtSy = 1 + br * 0.024; tgtSx = 1 - br * 0.012;
        tgtRot = Math.sin(foxState.phase * 1.1) * 1.2;
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      } else if (foxState.mode === 'tilt') {
        setPose('sit');
        const p = Math.sin(Math.min(1, foxState.modeTimer / foxState.modeDuration) * Math.PI);
        tgtRot = p * 8.5;
        tgtSy = 1 + p * 0.03;
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      } else if (foxState.mode === 'stretch') {
        setPose('stretch');
        const p = Math.sin(Math.min(1, foxState.modeTimer / foxState.modeDuration) * Math.PI);
        tgtSx = 1 + p * 0.075; tgtSy = 1 - p * 0.05; tgtTy = p * 2.5;
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      } else if (foxState.mode === 'groom') {
        setPose('sit');
        const nod = Math.sin(foxState.modeTimer * 6.2);
        tgtRot = nod * 4.5; tgtSy = 1 + Math.abs(nod) * 0.025;
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      } else if (foxState.mode === 'sleep') {
        setPose('sleep');
        const br = Math.sin(foxState.phase * 1.9);
        tgtSy = 1 + br * 0.042; tgtSx = 1 - br * 0.022; tgtTy = 2.5;
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      } else if (foxState.mode === 'happy' || foxState.mode === 'spin') {
        setPose('happy');
        const t = foxState.modeTimer;
        const decay = Math.max(0, 1 - t / foxState.modeDuration);
        const bounce = Math.abs(Math.sin(t * 9.2)) * decay;
        hopLift = bounce * 15;
        tgtRot = Math.sin(t * 14) * 6 * decay;
        tgtSy = 1 + bounce * 0.09;
        if (foxState.mode === 'spin') {
          foxState.smoothDir = Math.cos(t * Math.PI * 3.2) * foxState.dir;
        }
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      } else if (foxState.mode === 'pounce') {
        const t = foxState.modeTimer;
        if (t < 0.62) {
          setPose('stretch');
          const p = Math.min(1, t / 0.62);
          tgtSy = 1 - p * 0.12;
          tgtSx = 1 + p * 0.10;
          tgtTy = p * 3.5;
          tgtRot = Math.sin(t * 22) * 3.5 * p;
        } else {
          setPose('hop');
          const lt = Math.min(1, (t - 0.62) / (foxState.modeDuration - 0.62));
          const ease = lt < 0.5 ? 2 * lt * lt : 1 - Math.pow(-2 * lt + 2, 2) / 2;
          foxState.x = foxState.hopFromX + (foxState.hopToX - foxState.hopFromX) * ease;
          foxState.y = foxState.hopFromY + (foxState.hopToY - foxState.hopFromY) * ease;
          const arc = Math.sin(lt * Math.PI);
          hopLift = arc * 48;
          tgtRot = (0.45 - lt) * -22;
          tgtSy = 1 + arc * 0.13;
          tgtSx = 1 - arc * 0.07;
          if (lt >= 1) {
            foxState.curIdx = foxState.targetIdx;
            foxState.landSquash = 1.0;
            pressLetter(foxState.curIdx);
            spawnSparks(foxState.x, foxState.y - 4, 8, true);
            pickNextAction();
          }
        }
      } else if (foxState.mode === 'zoomies') {
        perches = getPerches();
        const tgt = perches[foxState.targetIdx] || perches[0];
        const dx = tgt.x - foxState.x;
        const speed = 128;
        if (Math.abs(dx) <= speed * dt + 2.5) {
          foxState.x = tgt.x; foxState.y = tgt.y; foxState.curIdx = tgt.idx;
          foxState.landSquash = 0.75;
          pressLetter(tgt.idx);
          spawnSparks(foxState.x, foxState.y - 2, 4, false);
          foxState.zoomLegs = (foxState.zoomLegs || 1) - 1;
          if (foxState.zoomLegs > 0) {
            foxState.targetIdx = tgt.idx === 0 ? (perches.length - 1) : 0;
            foxState.dir = perches[foxState.targetIdx].x >= foxState.x ? 1 : -1;
          } else {
            triggerHappy(false);
          }
        } else {
          foxState.dir = dx >= 0 ? 1 : -1;
          foxState.x += Math.sign(dx) * speed * dt;
          let nearest = perches[0], bestD = 9999;
          for (const p of perches) { const d = Math.abs(p.x - foxState.x); if (d < bestD) { bestD = d; nearest = p; } }
          foxState.y = lerp(foxState.y, nearest.y, dt * 18);
          foxState.walkFramePhase += dt * 14.5;
          const frameIdx = Math.floor(foxState.walkFramePhase) % walkSeq.length;
          setPose(walkSeq[frameIdx]);
          const stride = Math.sin(foxState.walkFramePhase * Math.PI * 0.5);
          tgtTy = -Math.abs(stride) * 5.2;
          tgtRot = stride * 4.5;
          tgtSy = 1 + Math.abs(stride) * 0.05;
          tgtSx = 1 - Math.abs(stride) * 0.03;
        }
      } else if (foxState.mode === 'peek') {
        setPose('sit');
        const t = foxState.modeTimer;
        if (t < 0.75) {
          foxState.dir = -(foxState.peekBaseDir || 1);
          tgtRot = -5.5;
        } else if (t < 1.55) {
          foxState.dir = (foxState.peekBaseDir || 1);
          tgtRot = 6.0;
        } else {
          tgtRot = 0;
          hopLift = Math.sin(((t - 1.55) / (foxState.modeDuration - 1.55)) * Math.PI) * 10;
        }
        tgtSy = 1.03;
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      } else if (foxState.mode === 'ny_firework') {
        setPose(foxState.modeTimer < 0.75 ? 'hop' : 'happy');
        const t = foxState.modeTimer;
        const p = Math.min(1, t / foxState.modeDuration);
        const doubleArc = Math.abs(Math.sin(p * Math.PI * 2));
        hopLift = doubleArc * 38 * (1 - p * 0.35);
        foxState.smoothDir = Math.cos(t * Math.PI * 3.6) * foxState.dir;
        tgtRot = Math.sin(t * 15) * 9 * (1 - p * 0.4);
        tgtSy = 1 + doubleArc * 0.11;
        if (t > 0.45 && foxState.nyBurstStage === 0) {
          foxState.nyBurstStage = 1;
          spawnSparks(foxState.x - 16, foxState.y - 26, 9, true);
        } else if (t > 0.95 && foxState.nyBurstStage === 1) {
          foxState.nyBurstStage = 2;
          spawnSparks(foxState.x + 16, foxState.y - 22, 9, true);
        }
        if (foxState.modeTimer >= foxState.modeDuration) pickNextAction();
      }

      if (foxState.landSquash > 0) {
        const sq = foxState.landSquash * foxState.landSquash;
        tgtSy *= (1 - sq * 0.14);
        tgtSx *= (1 + sq * 0.12);
      }

      // Sub-millisecond spring smoothing on every transform channel
      const sm = dt * 18;
      foxState.curRot = lerp(foxState.curRot, tgtRot, sm);
      foxState.curTy = lerp(foxState.curTy, tgtTy, sm);
      foxState.curSx = lerp(foxState.curSx, tgtSx, sm);
      foxState.curSy = lerp(foxState.curSy, tgtSy, sm);

      actor.style.transform = `translate3d(${foxState.x.toFixed(2)}px, ${(foxState.y - hopLift).toFixed(2)}px, 0) scaleX(${safeDirScale.toFixed(3)})`;
      wrap.style.transform = `translate3d(0, ${foxState.curTy.toFixed(2)}px, 0) rotate(${foxState.curRot.toFixed(2)}deg) scale(${foxState.curSx.toFixed(4)}, ${foxState.curSy.toFixed(4)})`;
      if (shadow) {
        const sScale = Math.max(0.42, 1 - hopLift / 50);
        shadow.style.transform = `translate3d(${foxState.x.toFixed(2)}px, ${(foxState.y - 2).toFixed(2)}px, 0) scaleX(${sScale.toFixed(3)})`;
        shadow.style.opacity = (0.18 * sScale).toFixed(3);
      }

      foxRafId = requestAnimationFrame(tick);
    };
    foxRafId = requestAnimationFrame(tick);
  }

  let miniFoxTimer = null;
  function startMiniFoxStreaming() {
    stopMiniFoxStreaming(false);
    const el = $('streamFoxMini');
    if (!el || state.settings.foxCompanion === false) return;
    el.innerHTML = `<div class="fox-sprite-wrap" style="width:28px;height:24px;">${renderFoxSpriteHtml('mini', 'walk1')}</div>`;
    el.classList.add('show');
    const seq = ['walk1', 'walk2', 'walk3', 'walk2'];
    let fi = 0;
    miniFoxTimer = setInterval(() => {
      fi = (fi + 1) % seq.length;
      const pose = seq[fi];
      seq.forEach(k => { const im = $('mini_fox_' + k); if (im) im.classList.toggle('active', k === pose); });
      updateFoxWearableAnchor('mini', pose);
    }, 150);
  }
  function stopMiniFoxStreaming(showHappy) {
    if (miniFoxTimer) { clearInterval(miniFoxTimer); miniFoxTimer = null; }
    const el = $('streamFoxMini'); if (!el) return;
    if (showHappy && state.settings.foxCompanion !== false) {
      el.innerHTML = `<div class="fox-sprite-wrap" style="width:28px;height:24px;">${renderFoxSpriteHtml('mini', 'happy')}</div>`;
      setTimeout(() => el.classList.remove('show'), 950);
    } else {
      el.classList.remove('show');
    }
  }
  let projDraftFiles = [];
  function saveProjects() { FoxDB.set('projects', state.projects); }
  function renderProjectsList() {
    const box = $('projectsList'); if (!box) return;
    if (!state.projects.length) { box.innerHTML = '<div style="font-size:13px;color:var(--text-dim);text-align:center;padding:16px 8px;">Проектов пока нет — создайте первый выше</div>'; return; }
    const curPid = getActiveChat().projectId || null;
    box.innerHTML = state.projects.map(p => `
      <div class="art-item">
        <div class="art-item-top">
          <span>${escapeHtml(p.name)}${curPid === p.id ? ' · <span style="font-size:11px;color:var(--text-muted);">Активен</span>' : ''}</span>
          <span style="font-size:11.5px;color:var(--text-muted);">Файлов: ${(p.files || []).length}</span>
        </div>
        ${p.instructions ? `<div class="art-item-sub">${escapeHtml(p.instructions)}</div>` : ''}
        <div class="art-item-acts">
          <button class="code-btn primary" data-proj-use="${escapeHtml(p.id)}">Подключить к чату</button>
          <button class="code-btn" data-proj-new="${escapeHtml(p.id)}">Новый чат</button>
          <button class="code-btn" data-proj-del="${escapeHtml(p.id)}">Удалить</button>
        </div>
      </div>`).join('');
  }

  let artFilter = 'all', artifactsCache = [];
  function collectArtifacts() {
    const items = [];
    for (const c of state.chats) {
      if (c.archived) continue;
      for (const m of c.messages) {
        if (m.role !== 'assistant') continue;
        const txt = getMsgVersion(m).text || '';
        const reCode = /```([\w+-]*)[^\n]*\n([\s\S]*?)```/g;
        let match;
        while ((match = reCode.exec(txt)) !== null) {
          const lang = (match[1] || 'code').toLowerCase(), code = match[2].trim();
          if (!code) continue;
          items.push({ id: uid(), kind: ['chart', 'mermaid', 'svg'].includes(lang) ? 'chart' : 'code', lang, code, chatId: c.id, chatTitle: c.title || 'Чат', msgId: m.id, ts: c.updatedAt || 0 });
        }
        const reTbl = /((?:^\|.+\|\s*\n){3,})/gm;
        while ((match = reTbl.exec(txt)) !== null) {
          items.push({ id: uid(), kind: 'table', lang: 'table', code: match[1].trim(), chatId: c.id, chatTitle: c.title || 'Чат', msgId: m.id, ts: c.updatedAt || 0 });
        }
      }
    }
    artifactsCache = items.sort((a, b) => b.ts - a.ts);
    return artifactsCache;
  }
  function renderArtifactsGallery() {
    const all = collectArtifacts();
    const list = artFilter === 'all' ? all : all.filter(x => x.kind === artFilter);
    const box = $('artifactsList');
    if (!list.length) { box.innerHTML = '<div style="font-size:13px;color:var(--text-dim);text-align:center;padding:20px 8px;">Артефактов в этой категории пока нет</div>'; return; }
    box.innerHTML = list.slice(0, 60).map(item => `
      <div class="art-item">
        <div class="art-item-top"><span>${escapeHtml(item.lang.toUpperCase())} · ${escapeHtml(item.chatTitle)}</span><span style="font-size:11px;color:var(--text-dim);">${item.code.split('\n').length} стр.</span></div>
        <div class="art-item-sub">${escapeHtml(item.code.slice(0, 110))}</div>
        <div class="art-item-acts">
          ${['html','htm','css','js','javascript'].includes(item.lang) ? `<button class="code-btn primary" data-art-ide="${item.id}">В Мини-IDE</button>` : ''}
          <button class="code-btn" data-art-jump="${item.id}">К чату</button>
          <button class="code-btn" data-art-copy="${item.id}">Копировать</button>
        </div>
      </div>`).join('');
  }

  let deckFlipped = false, currentStudyCardId = null;
  function saveFlashDeck() { FoxDB.set('flashDeck', state.flashDeck); updateDeckBadge(); }
  function getDueCards() { const now = Date.now(); return state.flashDeck.filter(c => (c.nextReview || 0) <= now); }
  function updateDeckBadge() {
    const b = $('deckDueBadge'); if (!b) return;
    const due = getDueCards().length;
    b.textContent = due > 0 ? `К повторению: ${due}` : `Карточек: ${state.flashDeck.length}`;
  }
  function addCardsToSm2Deck(cards) {
    let added = 0;
    for (const c of cards) {
      const f = String(c.front || '').trim(), b = String(c.back || '').trim();
      if (!f || !b || state.flashDeck.some(x => x.front.toLowerCase() === f.toLowerCase())) continue;
      state.flashDeck.push({ id: uid(), front: f, back: b, interval: 0, reps: 0, ease: 2.5, nextReview: Date.now() });
      added++;
    }
    saveFlashDeck();
    showToast(added > 0 ? `Добавлено в колоду SM-2: ${added}` : 'Эти карточки уже есть в колоде');
  }
  function rateSm2Card(cardId, quality) {
    const card = state.flashDeck.find(c => c.id === cardId); if (!card) return;
    if (quality < 3) { card.reps = 0; card.interval = 1; }
    else {
      if (card.reps === 0) card.interval = 1;
      else if (card.reps === 1) card.interval = 4;
      else card.interval = Math.round(card.interval * (card.ease || 2.5));
      if (quality === 5) card.interval = Math.max(2, Math.round(card.interval * 1.35));
      card.reps = (card.reps || 0) + 1;
    }
    card.ease = Math.max(1.3, (card.ease || 2.5) + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    card.nextReview = Date.now() + card.interval * 86400000;
    deckFlipped = false; saveFlashDeck(); renderDeckModal();
    showToast(`Следующее повторение через ${card.interval} дн.`);
  }
  function renderDeckModal() {
    const area = $('deckStudyArea'), due = getDueCards();
    $('deckModalTitle').textContent = `Колода SM-2 (${due.length} на сегодня · всего ${state.flashDeck.length})`;
    if (!due.length) {
      currentStudyCardId = null;
      area.innerHTML = `<div style="text-align:center;padding:24px 10px;color:var(--text-muted);font-size:13.5px;">${state.flashDeck.length ? 'На сегодня все карточки повторены!' : 'Колода пока пуста. Добавьте карточку ниже или сохраните карточки из ответа ИИ.'}</div>`;
      return;
    }
    const card = due[0]; currentStudyCardId = card.id;
    area.innerHTML = `
      <div class="sm2-card-box" id="sm2FlipZone">
        <div style="font-size:11px;text-transform:uppercase;letter-spacing:.05em;color:var(--text-dim);">${deckFlipped ? 'Ответ' : 'Вопрос · нажмите, чтобы перевернуть'}</div>
        <div style="font-size:15.5px;font-weight:500;color:var(--text);line-height:1.5;">${escapeHtml(deckFlipped ? card.back : card.front)}</div>
      </div>
      ${deckFlipped ? `<div class="sm2-rate-row">
        <button class="code-btn" data-sm2-rate="2" style="height:38px;justify-content:center;">Трудно (1д)</button>
        <button class="code-btn" data-sm2-rate="4" style="height:38px;justify-content:center;">Хорошо</button>
        <button class="code-btn primary" data-sm2-rate="5" style="height:38px;justify-content:center;">Легко</button>
      </div>` : `<button class="code-btn primary" id="btnSm2Reveal" style="width:100%;height:38px;justify-content:center;">Показать ответ</button>`}
      <div style="display:flex;justify-content:flex-end;margin-top:8px;">
        <button class="code-btn" data-sm2-del="${escapeHtml(card.id)}" style="height:28px;font-size:11.5px;">Удалить карточку</button>
      </div>`;
  }

  let diffFileA = null, diffFileB = null, lastDiffSummary = '';
  async function readAnyTextFile(file) {
    if (/\.pdf$/i.test(file.name)) return (await extractPdfWithPdfJs(file)).content;
    if (/\.docx$/i.test(file.name)) return (await extractDocxFile(file)).content;
    if (/\.xlsx$/i.test(file.name)) return (await extractXlsxFile(file)).content;
    if (/\.csv$/i.test(file.name)) return parseCsvToMarkdown(await file.text());
    return (await file.text()).slice(0, MAX_DOC_CHARS);
  }
  function computeLineDiff(textA, textB) {
    const a = textA.split(/\r?\n/), b = textB.split(/\r?\n/), setA = new Set(a), setB = new Set(b);
    const out = []; let added = 0, removed = 0;
    for (let i = 0; i < Math.min(Math.max(a.length, b.length), 300); i++) {
      const la = a[i], lb = b[i];
      if (la === lb && la !== undefined) out.push({ t: 'eq', v: la });
      else {
        if (la !== undefined && !setB.has(la)) { out.push({ t: 'del', v: '- ' + la }); removed++; }
        if (lb !== undefined && !setA.has(lb)) { out.push({ t: 'add', v: '+ ' + lb }); added++; }
      }
    }
    return { lines: out, added, removed };
  }
  function renderFileDiff() {
    if (!diffFileA || !diffFileB) return;
    const d = computeLineDiff(diffFileA.text, diffFileB.text);
    $('diffSummaryLine').textContent = `${diffFileA.name} → ${diffFileB.name} · Добавлено: +${d.added}, удалено: -${d.removed}`;
    const box = $('diffOutputBox'); box.style.display = 'block';
    box.innerHTML = d.lines.slice(0, 180).map(l => `<span class="diff-l-${l.t}">${escapeHtml(l.v)}</span>`).join('') || '<span class="diff-l-eq">Файлы идентичны</span>';
    lastDiffSummary = d.lines.filter(l => l.t !== 'eq').map(l => l.v).slice(0, 120).join('\n');
    $('btnDiffSendAi').style.display = 'inline-flex';
  }

  function isPwaInstalled() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }

  function makePwaIconPng(size) {
    try {
      const c = document.createElement('canvas');
      c.width = size; c.height = size;
      const ctx = c.getContext('2d');
      if (!ctx) return null;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, size, size);
      const s = size / 120;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5.5 * s;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      const pts = [[22,52],[24,18],[50,38],[70,38],[96,18],[98,52],[84,82],[60,100],[36,82]];
      ctx.beginPath();
      ctx.moveTo(pts[0][0] * s, pts[0][1] * s);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] * s, pts[i][1] * s);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(44 * s, 60 * s, 4.5 * s, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(76 * s, 60 * s, 4.5 * s, 0, Math.PI * 2); ctx.fill();
      return c.toDataURL('image/png');
    } catch (e) { return null; }
  }

  function syncPwaUi() {
    const installed = isPwaInstalled();
    const canPrompt = !!state.deferredPwaPrompt && !installed;
    const dismissed = lsGet('foxai_pwa_dismissed', false);
    const banner = $('pwaInstallBanner');
    if (banner) banner.classList.toggle('show', canPrompt && !dismissed);
    const headerBtn = $('btnInstallPwaHeader');
    if (headerBtn) headerBtn.style.display = installed ? 'none' : '';
    const badge = $('pwaSettingsBadge');
    if (badge) badge.textContent = installed ? 'Установлено ✓' : (canPrompt ? 'Установить сейчас' : 'Инструкция');
  }

  function downloadSwFile() {
    const swCode = [
      "const CACHE_NAME = 'fox-ai-static-v4';",
      "self.addEventListener('install', e => { self.skipWaiting(); });",
      "self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });",
      "self.addEventListener('fetch', e => {",
      "  const u = e.request.url;",
      "  if (e.request.method !== 'GET' || u.includes('/api/')) return;",
      "  e.respondWith(fetch(e.request).then(r => { if (r.ok && u.startsWith(self.location.origin)) { const cl = r.clone(); caches.open(CACHE_NAME).then(c => c.put(e.request, cl)); } return r; }).catch(() => caches.match(e.request)));",
      "});"
    ].join('\n');
    downloadFile('sw.js', swCode, 'application/javascript;charset=utf-8');
    showToast('Файл sw.js скачан — положите его рядом с index.html на HTTPS');
  }

  function initPwa() {
    // Static /manifest.webmanifest and /fox-icon-*.png in <head> provide full Android/iOS PWA icon support


    // Безопасная регистрация Service Worker: только реальный same-origin ./sw.js на HTTPS/localhost.
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      fetch('./sw.js', { method: 'HEAD', cache: 'no-store' })
        .then(res => { if (res.ok) return navigator.serviceWorker.register('./sw.js'); })
        .catch(() => { /* SW опционален в однофайловом режиме */ });
    }

    const syncOnline = (forceOnline) => {
      const online = typeof forceOnline === 'boolean' ? forceOnline : navigator.onLine;
      $('offlineBanner').classList.toggle('show', !online);
    };
    window.addEventListener('online', () => { syncOnline(true); showToast('Подключение восстановлено'); state.queue.forEach(q => { if (q.status === 'Нет сети' || q.status === 'Ошибка') q.status = 'Ожидает'; }); renderQueue(); if (state.queue.length && !state.isStreaming) processNextQueueItem(); });
    window.addEventListener('offline', () => syncOnline(false));
    syncOnline();

    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      state.deferredPwaPrompt = e;
      syncPwaUi();
    });
    window.addEventListener('appinstalled', () => {
      state.deferredPwaPrompt = null;
      syncPwaUi();
      showToast('Fox AI установлен как приложение');
    });
    syncPwaUi();
  }

  async function triggerPwaInstall() {
    closeDrawer();
    closeModal('headerMoreModal');
    closeModal('settingsModal');
    if (isPwaInstalled()) {
      showToast('Fox AI уже установлен как приложение');
      return;
    }
    if (state.deferredPwaPrompt) {
      const promptEv = state.deferredPwaPrompt;
      state.deferredPwaPrompt = null;
      try {
        await promptEv.prompt();
        const choice = await promptEv.userChoice;
        if (choice && choice.outcome === 'accepted') showToast('Установка Fox AI запущена');
      } catch (e) {}
      syncPwaUi();
      return;
    }
    const isLocalFile = location.protocol === 'file:' || location.protocol === 'content:';
    const localNote = isLocalFile
      ? '<p style="margin:0 0 10px;padding:10px 12px;border-radius:10px;background:var(--surface-2);font-size:12.5px;color:var(--text-muted);line-height:1.45;">Сейчас файл открыт локально. Для автоматической установки PWA в один клик откройте Fox AI по <strong>HTTPS</strong> (например, GitHub Pages / Netlify) вместе с файлом <code>sw.js</code>.</p>'
      : '';
    openDialog('Установка Fox AI (PWA)', `${localNote}<p style="margin:0 0 8px;font-size:13.5px;color:var(--text-muted);line-height:1.55;"><strong>Android (Chrome):</strong> меню браузера (⋮) → «Установить приложение» или «Добавить на главный экран».<br><br><strong>iPhone / iPad (Safari):</strong> кнопка «Поделиться» → «На экран “Домой”».<br><br><strong>ПК (Chrome / Edge):</strong> значок установки в правой части адресной строки.</p>`, [
      { label: 'Скачать sw.js', cls: 'btn-secondary', onClick: () => { downloadSwFile(); } },
      { label: 'Понятно', cls: 'btn-primary', onClick: () => closeModal('dialogModal') }
    ]);
  }
  function autoResizeComposer() { elComposer.style.height = 'auto'; elComposer.style.height = Math.min(140, elComposer.scrollHeight) + 'px'; }

  /* ==================== EVENT BINDINGS ==================== */
  function bindEvents() {
    if (window.visualViewport) {
      const syncViewport = () => {
        document.documentElement.style.setProperty('--vvh', window.visualViewport.height + 'px');
        if (window.visualViewport.offsetTop > 0) window.scrollTo(0, 0);
        if (document.activeElement === elComposer) setTimeout(() => { elChatScroll.scrollTop = elChatScroll.scrollHeight; }, 40);
      };
      window.visualViewport.addEventListener('resize', syncViewport);
      window.visualViewport.addEventListener('scroll', syncViewport);
      syncViewport();
    }

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open, .full-modal.open, .lightbox.open').forEach(el => el.classList.remove('open'));
        closeDrawer();
        const csb = $('chatSearchBar');
        if (csb && csb.classList.contains('open')) { csb.classList.remove('open'); }
        return;
      }
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (elDrawer.classList.contains('open')) { $('drawerSearch').focus(); }
        else {
          const csb = $('chatSearchBar');
          if (csb) { csb.classList.add('open'); $('chatSearchInput').focus(); }
        }
      } else if (mod && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        createNewChat();
        showToast('Создан новый чат');
      }
    });

    $('btnMenu').addEventListener('click', openDrawer);
    elDrawerBackdrop.addEventListener('click', closeDrawer);
    $('btnHeaderTitle').addEventListener('click', () => { syncSettingsUi(); $('settingsSearch').value = ''; filterSettings('all', ''); openModal('settingsModal'); });
    $('btnHeaderMore').addEventListener('click', () => { $('incognitoMenuLabel').textContent = state.incognito ? 'Выключить Инкогнито' : 'Режим Инкогнито'; updateContextMeter(); syncPwaUi(); openModal('headerMoreModal'); });
    $('btnCompressChat').addEventListener('click', compressChatToNew);
    $('btnStopGenInline').addEventListener('click', () => { if (state.abortController) state.abortController.abort(); });

    $('btnToc').addEventListener('click', () => { closeModal('headerMoreModal'); renderTocList(); openModal('tocModal'); });
    $('tocFilterSeg').addEventListener('click', e => { const b = e.target.closest('[data-toc-tab]'); if (!b) return; state.tocTab = b.dataset.tocTab; $('tocFilterSeg').querySelectorAll('[data-toc-tab]').forEach(x => x.classList.toggle('active', x === b)); renderTocList(); });
    $('tocList').addEventListener('click', e => {
      const btn = e.target.closest('[data-toc-jump]'); if (!btn) return;
      closeModal('tocModal');
      const el = elChatContainer.querySelector(`[data-msg-id="${btn.dataset.tocJump}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('btnNewChatTop').addEventListener('click', startNewChat);
    $('btnNewChatDrawer').addEventListener('click', () => { startNewChat(); closeDrawer(); });
    $('btnThemeToggle').addEventListener('click', () => { haptic(8); const o = ['dark', 'light', 'paper']; applyTheme(o[(o.indexOf(state.theme) + 1) % o.length]); });
    $('btnIncognito').addEventListener('click', () => {
      closeModal('headerMoreModal'); haptic(10);
      state.incognito = !state.incognito;
      if (state.incognito) {
        state.incognitoChat = createChatObj(true);
        state.pendingAttachments = [];
      } else {
        // Section 9: Clear all temporary incognito data, attachments & memory suggestion banner on exit
        state.incognitoChat = null;
        state.pendingAttachments = [];
        state.queue = state.queue.filter(q => !q.isIncognito);
        state.suggestedMemory = null;
        if (elMemSuggestBar) elMemSuggestBar.classList.remove('show');
      }
      renderAll(); restoreCurrentDraft();
      showToast(state.incognito ? 'Режим Инкогнито включён' : 'Временные данные Инкогнито очищены');
    });

    elChatScroll.addEventListener('scroll', () => {
      const distBottom = elChatScroll.scrollHeight - elChatScroll.scrollTop - elChatScroll.clientHeight;
      $('btnScrollBottom').classList.toggle('show', distBottom > 180);
      $('btnScrollTop').classList.toggle('show', elChatScroll.scrollTop > 320);
    }, { passive: true });
    $('btnScrollBottom').addEventListener('click', () => elChatScroll.scrollTo({ top: elChatScroll.scrollHeight, behavior: 'smooth' }));
    $('btnScrollTop').addEventListener('click', () => elChatScroll.scrollTo({ top: 0, behavior: 'smooth' }));

    $('btnChatSearch').addEventListener('click', () => { closeModal('headerMoreModal'); state.searchOpen = !state.searchOpen; $('chatSearchBar').classList.toggle('open', state.searchOpen); if (state.searchOpen) $('chatSearchInput').focus(); else { $('chatSearchInput').value = ''; runInChatSearch(); } });
    $('btnSearchClose').addEventListener('click', () => { state.searchOpen = false; $('chatSearchBar').classList.remove('open'); $('chatSearchInput').value = ''; runInChatSearch(); });
    $('chatSearchInput').addEventListener('input', runInChatSearch);
    $('btnSearchPrev').addEventListener('click', () => jumpToSearchHit(state.searchIdx - 1));
    $('btnSearchNext').addEventListener('click', () => jumpToSearchHit(state.searchIdx + 1));

    // Drawer tools: search, sort, bulk select, folders
    $('drawerSearch').addEventListener('input', e => { state.historyQuery = e.target.value; renderDrawerList(); });
    $('btnSortChats').addEventListener('click', () => { state.sortBy = state.sortBy === 'date' ? 'title' : 'date'; renderDrawerList(); });
    $('btnBulkMode').addEventListener('click', () => { state.bulkMode = !state.bulkMode; state.selectedChatIds.clear(); renderDrawerList(); });
    $('btnBulkDelete').addEventListener('click', () => {
      if (!state.selectedChatIds.size) return;
      openDialog('Удалить выбранные чаты?', `<p style="margin:0 0 8px;font-size:14px;color:var(--text-muted);">Будет удалено чатов: ${state.selectedChatIds.size}.</p>`, [
        { label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') },
        { label: 'Удалить', cls: 'btn-primary', onClick: () => { deleteChatsByIds(new Set(state.selectedChatIds)); state.bulkMode = false; closeModal('dialogModal'); showToast('Выбранные чаты удалены'); } }
      ]);
    });
    $('btnBulkArchive').addEventListener('click', () => {
      if (!state.selectedChatIds.size) return;
      const toArch = state.folder !== 'Архив';
      state.chats.forEach(c => { if (state.selectedChatIds.has(c.id)) c.archived = toArch; });
      state.selectedChatIds.clear(); state.bulkMode = false; saveChats(true); renderAll();
      showToast(toArch ? 'Перемещено в архив' : 'Восстановлено из архива');
    });
    $('btnBulkFolder').addEventListener('click', () => {
      if (!state.selectedChatIds.size) return;
      const tags = ['Все', 'Код', 'Учёба', 'Идеи', 'Работа'];
      openDialog('Переместить в папку', `<div style="display:flex;flex-wrap:wrap;gap:6px;">${tags.map(t => `<button class="folder-chip" data-bulk-set-fld="${t}">${t}</button>`).join('')}</div>`, [{ label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') }]);
      $('dialogBody').onclick = ev => {
        const b = ev.target.closest('[data-bulk-set-fld]'); if (!b) return;
        state.chats.forEach(c => { if (state.selectedChatIds.has(c.id)) c.folder = b.dataset.bulkSetFld; });
        state.selectedChatIds.clear(); state.bulkMode = false; saveChats(true); renderDrawerList(); closeModal('dialogModal'); showToast('Перемещено в папку: ' + b.dataset.bulkSetFld);
      };
    });

    $('folderChips').addEventListener('click', e => { const btn = e.target.closest('.folder-chip'); if (!btn) return; state.folder = btn.dataset.folder; $('folderChips').querySelectorAll('.folder-chip').forEach(b => b.classList.toggle('active', b === btn)); renderDrawerList(); });
    elChatList.addEventListener('click', e => {
      const more = e.target.closest('[data-chat-menu]'); if (more) { e.stopPropagation(); openChatMenu(more.dataset.chatMenu); return; }
      const item = e.target.closest('[data-open-chat]'); if (!item) return;
      const cid = item.dataset.openChat;
      if (state.bulkMode) {
        if (state.selectedChatIds.has(cid)) state.selectedChatIds.delete(cid); else state.selectedChatIds.add(cid);
        renderDrawerList(); return;
      }
      saveCurrentDraft(); state.incognito = false; state.activeChatId = cid; state.visibleWindowCount = MSG_WINDOW_STEP;
      saveChats(); renderAll(); restoreCurrentDraft(); closeDrawer();
      const jumpMid = item.dataset.jumpMsg;
      if (jumpMid && state.historyQuery.trim()) {
        setTimeout(() => {
          state.searchOpen = true; $('chatSearchBar').classList.add('open'); $('chatSearchInput').value = state.historyQuery.trim(); runInChatSearch();
          const el = elChatContainer.querySelector(`[data-msg-id="${jumpMid}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
      }
    });

    $('btnDrawerFilters').addEventListener('click', () => {
      haptic(8);
      $('drawerFiltersPanel').classList.toggle('open');
    });
    $('modeActiveChip').addEventListener('click', () => { haptic(8); setMode('fast'); });

    const fmtLabels = { short: 'Кратко', steps: 'По шагам', table: 'Таблицей' };
    const setFormatPreset = fmt => {
      state.formatPreset = fmt || 'default';
      document.querySelectorAll('#formatPresetSeg [data-fmt]').forEach(b => b.classList.toggle('active', b.dataset.fmt === state.formatPreset));
      const fc = $('formatActiveChip');
      if (fc) {
        fc.classList.toggle('show', state.formatPreset !== 'default');
        if ($('formatActiveLabel') && fmtLabels[state.formatPreset]) $('formatActiveLabel').textContent = fmtLabels[state.formatPreset];
      }
    };
    $('formatPresetSeg').addEventListener('click', e => { const b = e.target.closest('[data-fmt]'); if (b) { haptic(8); setFormatPreset(b.dataset.fmt); } });
    $('formatActiveChip').addEventListener('click', () => { haptic(8); setFormatPreset('default'); });

    $('contentFilterRow').addEventListener('click', e => {
      const b = e.target.closest('[data-cfilter]');
      if (!b) return;
      haptic(8);
      state.contentFilter = b.dataset.cfilter;
      document.querySelectorAll('#contentFilterRow [data-cfilter]').forEach(x => x.classList.toggle('active', x.dataset.cfilter === state.contentFilter));
      renderDrawerList();
    });

    elComposer.addEventListener('paste', e => {
      const items = e.clipboardData && e.clipboardData.items ? Array.from(e.clipboardData.items) : [];
      const files = items.filter(it => it.kind === 'file').map(it => it.getAsFile()).filter(Boolean);
      if (files.length) {
        e.preventDefault();
        handleFilesSelected(files, 'auto');
        showToast(`Вставлено файлов из буфера: ${files.length}`);
      }
    });

    let dragDepth = 0;
    const dropOv = $('dropOverlay');
    window.addEventListener('dragenter', e => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) {
        e.preventDefault();
        dragDepth++;
        dropOv.classList.add('show');
      }
    });
    window.addEventListener('dragover', e => {
      if (e.dataTransfer && Array.from(e.dataTransfer.types || []).includes('Files')) e.preventDefault();
    });
    window.addEventListener('dragleave', () => {
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) dropOv.classList.remove('show');
    });
    window.addEventListener('drop', e => {
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
        e.preventDefault();
        dragDepth = 0;
        dropOv.classList.remove('show');
        handleFilesSelected(e.dataTransfer.files, 'auto');
      }
    });

    $('btnInstallPwa').addEventListener('click', triggerPwaInstall);
    $('btnInstallPwaHeader').addEventListener('click', triggerPwaInstall);
    $('btnPwaBannerInstall').addEventListener('click', triggerPwaInstall);
    $('btnPwaBannerClose').addEventListener('click', () => { lsSet('foxai_pwa_dismissed', true); $('pwaInstallBanner').classList.remove('show'); });
    $('btnOpenSettings').addEventListener('click', () => { closeDrawer(); syncSettingsUi(); $('settingsSearch').value = ''; filterSettings('all', ''); openModal('settingsModal'); });

    // 8-Category Settings + Search
    $('settingsSearch').addEventListener('input', e => filterSettings('all', e.target.value));
    $('settingsRootList').addEventListener('click', e => {
      const row = e.target.closest('[data-scat]');
      if (row) { haptic(8); openSettingsCategory(row.dataset.scat, row.dataset.scatTitle); }
    });
    $('btnSettingsBack').addEventListener('click', () => { haptic(8); openSettingsRoot(); });
    $('swSetIncognito').addEventListener('click', () => {
      $('btnIncognito').click();
      setSwitch($('swSetIncognito'), state.incognito);
    });
    $('btnSetOpenArchive').addEventListener('click', () => {
      closeModal('settingsModal');
      state.folder = 'Архив';
      document.querySelectorAll('.folder-chip').forEach(c => c.classList.toggle('active', c.dataset.folder === 'Архив'));
      $('drawerFiltersPanel').classList.add('open');
      renderDrawerList();
      openDrawer();
    });
    $('btnSetManageChats').addEventListener('click', () => {
      closeModal('settingsModal');
      $('drawerFiltersPanel').classList.add('open');
      openDrawer();
    });
    
    $('swFoxCompanion').addEventListener('click', () => { haptic(8); state.settings.foxCompanion = state.settings.foxCompanion === false; applySettings(); });

    const selPop = $('selAskPop'); let lastSelectedQuote = '';
    const checkSelectionPop = () => {
      const sel = window.getSelection ? window.getSelection() : null, txt = sel ? sel.toString().trim() : '';
      if (!txt || txt.length < 4 || !sel.rangeCount) { selPop.classList.remove('show'); return; }
      const range = sel.getRangeAt(0), container = range.commonAncestorContainer.nodeType === 1 ? range.commonAncestorContainer : range.commonAncestorContainer.parentElement;
      if (!container || !container.closest('.msg-wrapper.assistant .md-body')) { selPop.classList.remove('show'); return; }
      const rect = range.getBoundingClientRect();
      if (!rect || (rect.width === 0 && rect.height === 0)) { selPop.classList.remove('show'); return; }
      lastSelectedQuote = txt.slice(0, 500);
      selPop.style.left = Math.max(96, Math.min(window.innerWidth - 96, rect.left + rect.width / 2)) + 'px';
      selPop.style.top = Math.max(58, rect.top - 8) + 'px';
      selPop.classList.add('show');
    };
    document.addEventListener('mouseup', () => setTimeout(checkSelectionPop, 20));
    document.addEventListener('touchend', () => setTimeout(checkSelectionPop, 60));
    elChatScroll.addEventListener('scroll', () => selPop.classList.remove('show'), { passive: true });
    $('btnSelAsk').addEventListener('click', () => { selPop.classList.remove('show'); if (lastSelectedQuote) { setQuote(lastSelectedQuote); elComposer.focus(); } window.getSelection()?.removeAllRanges(); });
    $('btnSelSimple').addEventListener('click', () => { selPop.classList.remove('show'); if (lastSelectedQuote) { setQuote(lastSelectedQuote); elComposer.value = 'Объясни этот фрагмент максимально просто и на примере:'; autoResizeComposer(); setSendButtonState(); elComposer.focus(); } window.getSelection()?.removeAllRanges(); });

    $('btnSetProjects').addEventListener('click', () => { closeModal('settingsModal'); renderProjectsList(); openModal('projectsModal'); });
    $('btnProjAddFiles').addEventListener('click', () => $('inputProjFiles').click());
    $('inputProjFiles').addEventListener('change', async e => {
      for (const f of Array.from(e.target.files || []).slice(0, 5 - projDraftFiles.length)) {
        try { projDraftFiles.push({ name: f.name, content: (await readAnyTextFile(f)).slice(0, 12000) }); } catch (err) { showToast('Ошибка файла: ' + f.name); }
      }
      $('projDraftFilesCount').textContent = 'Файлов: ' + projDraftFiles.length; e.target.value = '';
    });
    $('btnProjCreate').addEventListener('click', () => {
      const name = $('projNameInput').value.trim(); if (!name) { showToast('Введите название проекта'); return; }
      state.projects.unshift({ id: uid(), name, instructions: $('projInstrInput').value.trim(), files: projDraftFiles.slice(0, 5), ts: Date.now() });
      saveProjects(); projDraftFiles = []; $('projNameInput').value = ''; $('projInstrInput').value = ''; $('projDraftFilesCount').textContent = 'Файлов: 0';
      renderProjectsList(); showToast('Проект создан');
    });
    $('projectsList').addEventListener('click', e => {
      const u = e.target.closest('[data-proj-use]'); if (u) { getActiveChat().projectId = u.dataset.projUse; saveChats(true); renderHeader(); closeModal('projectsModal'); showToast('Проект подключён к чату'); return; }
      const n = e.target.closest('[data-proj-new]'); if (n) { closeModal('projectsModal'); startNewChat(); getActiveChat().projectId = n.dataset.projNew; saveChats(true); renderHeader(); showToast('Открыт новый чат в проекте'); return; }
      const d = e.target.closest('[data-proj-del]'); if (d) { state.projects = state.projects.filter(p => p.id !== d.dataset.projDel); state.chats.forEach(c => { if (c.projectId === d.dataset.projDel) delete c.projectId; }); saveProjects(); saveChats(true); renderProjectsList(); renderHeader(); showToast('Проект удалён'); }
    });
    $('projectActiveChip').addEventListener('click', () => { delete getActiveChat().projectId; saveChats(true); renderHeader(); showToast('Проект отвязан от чата'); });

    $('btnSetArtifacts').addEventListener('click', () => { closeModal('settingsModal'); artFilter = 'all'; document.querySelectorAll('#artFilterSeg [data-art-tab]').forEach(b => b.classList.toggle('active', b.dataset.artTab === 'all')); renderArtifactsGallery(); openModal('artifactsModal'); });
    $('artFilterSeg').addEventListener('click', e => { const b = e.target.closest('[data-art-tab]'); if (!b) return; artFilter = b.dataset.artTab; document.querySelectorAll('#artFilterSeg [data-art-tab]').forEach(x => x.classList.toggle('active', x.dataset.artTab === artFilter)); renderArtifactsGallery(); });
    $('artifactsList').addEventListener('click', e => {
      const ideBtn = e.target.closest('[data-art-ide]'); if (ideBtn) { const it = artifactsCache.find(x => x.id === ideBtn.dataset.artIde); if (it) { closeModal('artifactsModal'); openIde(it.code, it.lang, it.msgId); } return; }
      const jmp = e.target.closest('[data-art-jump]'); if (jmp) { const it = artifactsCache.find(x => x.id === jmp.dataset.artJump); if (it) { closeModal('artifactsModal'); state.incognito = false; state.activeChatId = it.chatId; renderAll(); } return; }
      const cp = e.target.closest('[data-art-copy]'); if (cp) { const it = artifactsCache.find(x => x.id === cp.dataset.artCopy); if (it) copyText(it.code); }
    });

    $('btnSetDeck').addEventListener('click', () => { closeModal('settingsModal'); deckFlipped = false; renderDeckModal(); openModal('deckModal'); });
    $('deckStudyArea').addEventListener('click', e => {
      if (e.target.closest('#sm2FlipZone') || e.target.closest('#btnSm2Reveal')) { deckFlipped = !deckFlipped; renderDeckModal(); return; }
      const r = e.target.closest('[data-sm2-rate]'); if (r && currentStudyCardId) { rateSm2Card(currentStudyCardId, Number(r.dataset.sm2Rate)); return; }
      const del = e.target.closest('[data-sm2-del]'); if (del) { state.flashDeck = state.flashDeck.filter(c => c.id !== del.dataset.sm2Del); deckFlipped = false; saveFlashDeck(); renderDeckModal(); }
    });
    $('btnDeckAddCard').addEventListener('click', () => {
      const f = $('deckNewFront').value.trim(), b = $('deckNewBack').value.trim();
      if (!f || !b) { showToast('Заполните вопрос и ответ'); return; }
      addCardsToSm2Deck([{ front: f, back: b }]); $('deckNewFront').value = ''; $('deckNewBack').value = ''; renderDeckModal();
    });

    const openDiffModal = () => { closeModal('settingsModal'); closeModal('attachModal'); openModal('diffFilesModal'); };
    $('btnSetFileDiff').addEventListener('click', openDiffModal);
    $('btnAttachDiff').addEventListener('click', openDiffModal);
    $('btnPickDiffA').addEventListener('click', () => $('inputDiffA').click());
    $('btnPickDiffB').addEventListener('click', () => $('inputDiffB').click());
    $('inputDiffA').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { diffFileA = { name: f.name, text: await readAnyTextFile(f) }; $('btnPickDiffA').textContent = 'A: ' + f.name.slice(0, 18); renderFileDiff(); } catch (err) { showToast('Ошибка файла A'); } e.target.value = ''; });
    $('inputDiffB').addEventListener('change', async e => { const f = e.target.files[0]; if (!f) return; try { diffFileB = { name: f.name, text: await readAnyTextFile(f) }; $('btnPickDiffB').textContent = 'B: ' + f.name.slice(0, 18); renderFileDiff(); } catch (err) { showToast('Ошибка файла B'); } e.target.value = ''; });
    $('btnDiffSendAi').addEventListener('click', () => {
      if (!diffFileA || !diffFileB) return;
      closeModal('diffFilesModal');
      elComposer.value = `Сравни две версии файла («${diffFileA.name}» и «${diffFileB.name}») и разбери ключевые изменения:\n\n\`\`\`diff\n${(lastDiffSummary || 'Файлы идентичны').slice(0, 4500)}\n\`\`\``;
      autoResizeComposer(); setSendButtonState(); elComposer.focus(); showToast('Diff подготовлен — нажмите отправить');
    });

    $('btnSetOpenIde').addEventListener('click', () => {
      closeModal('settingsModal');
      openIde('<h1>Fox AI</h1>\n<p>Готово к работе</p>', 'html', null);
    });
    $('btnManualFullscreen').addEventListener('click', toggleManualFullscreen);
    $('setThemeSeg').addEventListener('click', e => { const b = e.target.closest('[data-set-theme]'); if (b) { haptic(8); applyTheme(b.dataset.setTheme); } });
    $('setFontFamilySeg').addEventListener('click', e => { const b = e.target.closest('[data-set-ff]'); if (b) { haptic(8); state.settings.fontFamily = b.dataset.setFf; applySettings(); } });
    $('setFontSeg').addEventListener('click', e => { const b = e.target.closest('[data-set-font]'); if (b) { haptic(8); state.settings.font = b.dataset.setFont; applySettings(); } });
    $('setRadiusSeg').addEventListener('click', e => { const b = e.target.closest('[data-set-radius]'); if (b) { haptic(8); state.settings.radius = b.dataset.setRadius; applySettings(); } });
    $('setDensitySeg').addEventListener('click', e => { const b = e.target.closest('[data-set-density]'); if (b) { haptic(8); state.settings.density = b.dataset.setDensity; applySettings(); } });
    $('setToneSeg').addEventListener('click', e => { const b = e.target.closest('[data-set-tone]'); if (b) { haptic(8); state.settings.tone = b.dataset.setTone; applySettings(); } });
    $('setTtsRateSeg').addEventListener('click', e => { const b = e.target.closest('[data-set-rate]'); if (b) { haptic(8); state.settings.ttsRate = Number(b.dataset.setRate); applySettings(); } });
    $('setVideoFramesSeg').addEventListener('click', e => { const b = e.target.closest('[data-set-vframes]'); if (b) { haptic(8); state.settings.videoFrames = Number(b.dataset.setVframes); applySettings(); } });
    $('setUserName').addEventListener('input', e => { state.settings.userName = e.target.value; applySettings(); });
    $('setCustomPrompt').addEventListener('input', e => { state.settings.customPrompt = e.target.value; applySettings(); });

    const bindSwitch = (id, key, rerender) => { $(id).addEventListener('click', () => { haptic(8); state.settings[key] = !state.settings[key]; applySettings(); if (rerender) renderMessages(); }); };
    bindSwitch('swFollowups', 'showFollowups', true);
    bindSwitch('swCodeLines', 'codeLines', true);
    bindSwitch('swAutoMem', 'autoMemory', false);
    bindSwitch('swHaptic', 'haptic', false);
    bindSwitch('swAutoTts', 'autoTts', false);
    bindSwitch('swEnterSend', 'enterToSend', false);

    $('btnSetPrompts').addEventListener('click', () => { closeModal('settingsModal'); renderPromptsList(); openModal('promptsModal'); });
    $('btnSetBookmarks').addEventListener('click', () => { closeModal('settingsModal'); renderBookmarksList(); openModal('bookmarksModal'); });
    $('btnSetFilesLib').addEventListener('click', () => { closeModal('settingsModal'); $('filesLibSearch').value = ''; renderFilesLibrary(); openModal('filesLibModal'); });
    $('btnSetMemory').addEventListener('click', () => { closeModal('settingsModal'); renderMemoryList(); openModal('memoryModal'); });
    $('btnSetExport').addEventListener('click', () => { closeModal('settingsModal'); openModal('exportModal'); });
    $('btnSetClearAll').addEventListener('click', () => {
      closeModal('settingsModal');
      openDialog('Очистить всю историю?', '<p style="margin:0 0 8px;font-size:14px;color:var(--text-muted);">Все сохранённые чаты будут удалены.</p>', [
        { label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') },
        { label: 'Очистить', cls: 'btn-primary', onClick: () => { state.chats = [createChatObj(false)]; state.activeChatId = state.chats[0].id; state.queue = []; saveChats(true); renderAll(); closeModal('dialogModal'); showToast('История очищена'); } }
      ]);
    });

    // Files Library events
    $('filesLibSearch').addEventListener('input', renderFilesLibrary);
    $('filesLibList').addEventListener('click', e => {
      const openBtn = e.target.closest('[data-flib-open]');
      if (openBtn) {
        const [cid, mid, aidx] = openBtn.dataset.flibOpen.split(':');
        const msg = state.chats.find(c => c.id === cid)?.messages.find(m => m.id === mid);
        const att = msg && getMsgVersion(msg).attachments?.[Number(aidx)];
        if (att) {
          closeModal('filesLibModal');
          if (att.kind === 'image') { const su = sanitizeImageDataUrl(att.dataUrl); if (su) { $('lightboxImg').src = su; $('lightbox').classList.add('open'); } }
          else openFileViewer(att.name, (att.metaNote ? `[${att.metaNote}]\n\n` : '') + (att.content || ''));
        }
        return;
      }
      const delBtn = e.target.closest('[data-flib-del]');
      if (delBtn) {
        const [cid, mid, aidx] = delBtn.dataset.flibDel.split(':');
        const msg = state.chats.find(c => c.id === cid)?.messages.find(m => m.id === mid);
        if (msg) { getMsgVersion(msg).attachments.splice(Number(aidx), 1); saveChats(true); renderFilesLibrary(); renderMessages(); showToast('Вложение удалено'); }
      }
    });

    $('bookmarksList').addEventListener('click', e => {
      const read = e.target.closest('[data-bm-read]'); if (read) { const b = state.bookmarks.find(x => x.id === read.dataset.bmRead); if (b) { closeModal('bookmarksModal'); openReaderMode(b.text); } return; }
      const cp = e.target.closest('[data-bm-copy]'); if (cp) { const b = state.bookmarks.find(x => x.id === cp.dataset.bmCopy); if (b) copyText(b.text); return; }
      const dl = e.target.closest('[data-bm-del]'); if (dl) { state.bookmarks = state.bookmarks.filter(x => x.id !== dl.dataset.bmDel); saveBookmarks(); renderBookmarksList(); renderMessages(); }
    });

    $('btnAddPrompt').addEventListener('click', () => {
      let cmd = $('newPromptCmd').value.trim(); const txt = $('newPromptText').value.trim();
      if (!cmd || !txt) { showToast('Заполните команду и текст'); return; }
      if (!cmd.startsWith('/')) cmd = '/' + cmd;
      state.prompts.unshift({ id: uid(), cmd, text: txt }); savePrompts();
      $('newPromptCmd').value = ''; $('newPromptText').value = ''; renderPromptsList(); showToast('Команда добавлена');
    });
    $('promptsList').addEventListener('click', e => { const dl = e.target.closest('[data-del-prompt]'); if (!dl) return; state.prompts = state.prompts.filter(p => p.id !== dl.dataset.delPrompt); savePrompts(); renderPromptsList(); });
    elSlashMenu.addEventListener('click', e => { const item = e.target.closest('[data-use-prompt]'); if (!item) return; const p = state.prompts.find(x => x.id === item.dataset.usePrompt); if (p) { elComposer.value = p.text; elSlashMenu.classList.remove('open'); autoResizeComposer(); setSendButtonState(); elComposer.focus(); } });

    $('btnCalcCopy').addEventListener('click', () => { if (state.calcVal) copyText(state.calcVal); });
    $('btnCalcInsert').addEventListener('click', () => { if (state.calcVal) { elComposer.value = state.calcVal; elCalcBar.classList.remove('show'); autoResizeComposer(); elComposer.focus(); } });
    $('btnClearQueue').addEventListener('click', () => { state.queue = []; renderQueue(); showToast('Очередь очищена'); });

    $('btnMemAccept').addEventListener('click', () => { if (state.suggestedMemory) addMemoryFact(state.suggestedMemory); state.suggestedMemory = null; elMemSuggestBar.classList.remove('show'); });
    $('btnMemDismiss').addEventListener('click', () => { state.suggestedMemory = null; elMemSuggestBar.classList.remove('show'); });
    $('btnAddMemory').addEventListener('click', () => { const inp = $('newMemoryInput'); const ttlEl = $('newMemoryTtl'); if (inp.value.trim()) { addMemoryFact(inp.value.trim(), ttlEl ? Number(ttlEl.value) : 0); inp.value = ''; } });
    $('memoryList').addEventListener('click', e => { const del = e.target.closest('[data-del-mem]'); if (!del) return; state.memory = state.memory.filter(m => m.id !== del.dataset.delMem); saveMemory(); renderMemoryList(); });

    $('btnExportPdf').addEventListener('click', exportChatPdfPrint);
    $('btnExportHtml').addEventListener('click', exportChatHtmlReport);
    $('btnExportMd').addEventListener('click', () => exportCurrentChat('md'));
    $('btnExportTxt').addEventListener('click', () => exportCurrentChat('txt'));
    $('btnBackupJson').addEventListener('click', () => exportBackupJson(null));
    $('btnExportSelected').addEventListener('click', openExportSelectedDialog);
    $('btnRestoreJson').addEventListener('click', () => $('inputBackup').click());
    $('inputBackup').addEventListener('change', e => { if (e.target.files[0]) restoreBackupJson(e.target.files[0]); e.target.value = ''; });

    elComposer.addEventListener('input', () => { autoResizeComposer(); setSendButtonState(); updateSlashMenu(); updateLocalCalc(); saveCurrentDraft(); if (foxState && elComposer.value.trim()) { if (foxState.mode === 'sleep') { foxState.mode = 'sit'; foxState.modeTimer = 0; foxState.modeDuration = 2.0; $('foxActor')?.classList.remove('is-sleeping'); } foxState.dir = foxState.x > 110 ? -1 : 1; } });
    elComposer.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && (state.settings.enterToSend || window.innerWidth > 768)) { e.preventDefault(); handleSendAction(); } });
    elBtnSend.addEventListener('click', handleSendAction);
    $('btnQuoteClose').addEventListener('click', clearQuote);
    $('btnModeFast').addEventListener('click', () => { haptic(8); setMode('fast'); });
    $('btnModeDeep').addEventListener('click', () => { haptic(8); setMode('deep'); });

    $('btnAttach').addEventListener('click', () => openModal('attachModal'));
    $('pickPhoto').addEventListener('click', () => $('inputPhoto').click());
    $('pickCamera').addEventListener('click', () => $('inputCamera').click());
    $('pickVideo').addEventListener('click', () => $('inputVideo').click());
    $('pickPdf').addEventListener('click', () => $('inputPdf').click());
    $('pickCode').addEventListener('click', () => $('inputCode').click());
    $('pickAnyFile').addEventListener('click', () => $('inputCode').click());
    $('inputPhoto').addEventListener('change', e => { handleFilesSelected(e.target.files, 'image'); e.target.value = ''; });
    $('inputCamera').addEventListener('change', e => { handleFilesSelected(e.target.files, 'image'); e.target.value = ''; });
    $('inputVideo').addEventListener('change', e => { handleFilesSelected(e.target.files, 'video'); e.target.value = ''; });
    $('inputPdf').addEventListener('change', e => { handleFilesSelected(e.target.files, 'pdf'); e.target.value = ''; });
    $('inputCode').addEventListener('change', e => { handleFilesSelected(e.target.files, 'text'); e.target.value = ''; });

    elAttPreview.addEventListener('click', e => {
      const rm = e.target.closest('[data-rm-att]'); if (rm) { state.pendingAttachments.splice(Number(rm.dataset.rmAtt), 1); renderAttachments(); setSendButtonState(); return; }
      const editPhoto = e.target.closest('[data-edit-photo]'); if (editPhoto) { openPhotoEditor(Number(editPhoto.dataset.editPhoto)); return; }
      const vp = e.target.closest('[data-view-pending]'); if (vp) { const a = state.pendingAttachments[Number(vp.dataset.viewPending)]; if (a) openFileViewer(a.name, (a.metaNote ? `[${a.metaNote}]\n\n` : '') + (a.content || '')); }
    });

    $('fileViewerSearch').addEventListener('input', renderFileViewerHighlighted);
    $('btnPhotoRotL').addEventListener('click', () => { state.photoEdit.rot -= 90; renderPhotoEditorCanvas(); });
    $('btnPhotoRotR').addEventListener('click', () => { state.photoEdit.rot += 90; renderPhotoEditorCanvas(); });
    $('photoCropSeg').addEventListener('click', e => { const b = e.target.closest('[data-crop]'); if (!b) return; state.photoEdit.crop = b.dataset.crop; $('photoCropSeg').querySelectorAll('[data-crop]').forEach(x => x.classList.toggle('active', x === b)); renderPhotoEditorCanvas(); });
    $('photoQualSeg').addEventListener('click', e => { const b = e.target.closest('[data-qual]'); if (!b) return; state.photoEdit.qual = Number(b.dataset.qual); $('photoQualSeg').querySelectorAll('[data-qual]').forEach(x => x.classList.toggle('active', x === b)); renderPhotoEditorCanvas(); });
    $('btnPhotoApply').addEventListener('click', () => { const pe = state.photoEdit; if (pe.idx >= 0 && state.pendingAttachments[pe.idx] && pe.resultDataUrl) { state.pendingAttachments[pe.idx].dataUrl = pe.resultDataUrl; renderAttachments(); showToast('Фото обновлено'); } closeModal('photoEditorModal'); });

    elQueueList.addEventListener('click', e => {
      const retry = e.target.closest('[data-retry-queue]');
      if (retry) {
        const idx = Number(retry.dataset.retryQueue);
        if (state.queue[idx]) { state.queue[idx].status = 'Ожидает'; renderQueue(); if (!state.isStreaming) processNextQueueItem(); }
        return;
      }
      const rm = e.target.closest('[data-rm-queue]');
      if (rm) { state.queue.splice(Number(rm.dataset.rmQueue), 1); renderQueue(); }
    });

    // Delegated clicks inside chat container
    elChatContainer.addEventListener('click', e => {
      if (e.target.id === 'btnLoadOlder') { state.visibleWindowCount += MSG_WINDOW_STEP; renderMessages(false); return; }
      const quick = e.target.closest('[data-quick]'); if (quick) { elComposer.value = quick.dataset.quick; autoResizeComposer(); handleSendAction(); return; }
      const followup = e.target.closest('[data-followup]'); if (followup) { elComposer.value = followup.dataset.followup; autoResizeComposer(); handleSendAction(); return; }
      const lbRef = e.target.closest('[data-lightbox-ref]');
      if (lbRef) {
        const [mid, aIdx] = lbRef.dataset.lightboxRef.split(':');
        const msg = findMsg(mid);
        const att = msg && getMsgVersion(msg).attachments && getMsgVersion(msg).attachments[Number(aIdx)];
        const safeUrl = att ? sanitizeImageDataUrl(att.dataUrl) : '';
        if (safeUrl) { $('lightboxImg').src = safeUrl; $('lightbox').classList.add('open'); }
        return;
      }
      const lb = e.target.closest('[data-lightbox]'); if (lb) { const safeUrl = sanitizeImageDataUrl(lb.dataset.lightbox); if (safeUrl) { $('lightboxImg').src = safeUrl; $('lightbox').classList.add('open'); } return; }

      const vizTip = e.target.closest('[data-viz-tip]');
      if (vizTip) { const card = vizTip.closest('[data-chart-card]'); const tipEl = card && $('chartTip_' + card.dataset.chartCard); if (tipEl) { tipEl.textContent = vizTip.dataset.vizTip; tipEl.classList.add('show'); haptic(6); } return; }
      const chType = e.target.closest('[data-chart-type]');
      if (chType) { const [chId, type] = chType.dataset.chartType.split(':'), entry = chartStore.get(chId), body = $('chartBody_' + chId); if (entry && body) { entry.type = type; body.innerHTML = renderChartSvg(entry.cfg, entry.type, entry.sorted); $('chartTabs_' + chId)?.querySelectorAll('.viz-pill').forEach(b => b.classList.toggle('active', b === chType)); haptic(6); } return; }
      const chSort = e.target.closest('[data-chart-sort]');
      if (chSort) { const chId = chSort.dataset.chartSort, entry = chartStore.get(chId), body = $('chartBody_' + chId); if (entry && body) { entry.sorted = !entry.sorted; body.innerHTML = renderChartSvg(entry.cfg, entry.type, entry.sorted); showToast(entry.sorted ? 'По убыванию' : 'Исходный порядок'); } return; }
      const dlPng = e.target.closest('[data-dl-chart-png]'); if (dlPng) { exportChartPng(dlPng.dataset.dlChartPng); return; }
      const dlCh = e.target.closest('[data-dl-chart]'); if (dlCh) { const body = $('chartBody_' + dlCh.dataset.dlChart); if (body) { downloadFile('fox-ai-chart.svg', body.innerHTML, 'image/svg+xml;charset=utf-8'); showToast('График сохранён (.svg)'); } return; }
      const dlCsv = e.target.closest('[data-dl-csv]'); if (dlCsv) { const csv = tableStore.get(dlCsv.dataset.dlCsv); if (csv) { downloadFile('fox-ai-table.csv', '\uFEFF' + csv, 'text/csv;charset=utf-8'); showToast('Таблица сохранена (.csv)'); } return; }

      const fcFlip = e.target.closest('[data-fc-flip]');
      if (fcFlip) { const id = fcFlip.dataset.fcFlip, st = cardStore.get(id); if (st) { st.flipped = !st.flipped; const cur = st.cards[st.idx]; $('fcSide_' + id).textContent = st.flipped ? 'Ответ · нажмите, чтобы вернуть' : 'Вопрос · нажмите, чтобы перевернуть'; $('fcTxt_' + id).textContent = st.flipped ? (cur.back || '') : (cur.front || ''); haptic(6); } return; }
      const fcNav = e.target.closest('[data-fc-nav]');
      if (fcNav) { const [id, d] = fcNav.dataset.fcNav.split(':'), st = cardStore.get(id); if (st) { st.idx = (st.idx + Number(d) + st.cards.length) % st.cards.length; st.flipped = false; $('fcSide_' + id).textContent = 'Вопрос · нажмите, чтобы перевернуть'; $('fcTxt_' + id).textContent = st.cards[st.idx].front || ''; $('fcMeta_' + id).textContent = `${st.idx + 1} / ${st.cards.length} · Знаю ${st.known.size}`; } return; }
      const fcMark = e.target.closest('[data-fc-mark]');
      if (fcMark) { const [id, ok] = fcMark.dataset.fcMark.split(':'), st = cardStore.get(id); if (st) { if (ok === '1') st.known.add(st.idx); else st.known.delete(st.idx); st.idx = (st.idx + 1) % st.cards.length; st.flipped = false; $('fcSide_' + id).textContent = 'Вопрос · нажмите, чтобы перевернуть'; $('fcTxt_' + id).textContent = st.cards[st.idx].front || ''; $('fcMeta_' + id).textContent = `${st.idx + 1} / ${st.cards.length} · Знаю ${st.known.size}`; haptic(10); } return; }

      const thSort = e.target.closest('th[data-sort-col]');
      if (thSort) {
        const col = Number(thSort.dataset.sortCol), tbl = thSort.closest('table'), tbody = tbl?.querySelector('tbody');
        if (tbody) {
          const dir = thSort.dataset.dir === 'asc' ? 'desc' : 'asc';
          tbl.querySelectorAll('th').forEach(th => { th.dataset.dir = ''; const sp = th.querySelector('.sort-ind'); if (sp) sp.textContent = ''; });
          thSort.dataset.dir = dir; const sp = thSort.querySelector('.sort-ind'); if (sp) sp.textContent = dir === 'asc' ? '↑' : '↓';
          const rows = Array.from(tbody.querySelectorAll('tr'));
          rows.sort((a, b) => {
            const av = (a.children[col]?.textContent || '').trim(), bv = (b.children[col]?.textContent || '').trim();
            const an = parseFloat(av.replace(/[^\d.-]/g, '')), bn = parseFloat(bv.replace(/[^\d.-]/g, ''));
            const cmp = (!isNaN(an) && !isNaN(bn)) ? (an - bn) : av.localeCompare(bv, 'ru');
            return dir === 'asc' ? cmp : -cmp;
          });
          rows.forEach(r => tbody.appendChild(r)); haptic(6);
        }
        return;
      }

      const taskEl = e.target.closest('[data-toggle-task]');
      if (taskEl) {
        const [mid, tidxStr] = taskEl.dataset.toggleTask.split(':'), targetIdx = Number(tidxStr);
        const msg = getActiveChat().messages.find(m => safeId(m.id) === mid);
        if (msg) {
          const ver = getMsgVersion(msg); let seen = 0;
          ver.text = (ver.text || '').replace(/^([-*]\s+\[)([ xX])(\]\s+)/gm, (full, p1, ch, p3) => seen++ === targetIdx ? (p1 + (ch.toLowerCase() === 'x' ? ' ' : 'x') + p3) : full);
          saveChats(true); renderMessages(); haptic(8);
        }
        return;
      }

      const qOpt = e.target.closest('[data-qopt]');
      if (qOpt) {
        const [qid, qi, oi] = qOpt.dataset.qopt.split(':'), qBox = elChatContainer.querySelector(`[data-qitem="${qid}:${qi}"]`);
        if (!qBox || qBox.dataset.answered) return;
        qBox.dataset.answered = '1';
        const correctIdx = Number(qBox.dataset.ans), chosen = Number(oi);
        qBox.querySelectorAll('.quiz-opt').forEach((b, idx) => { if (idx === correctIdx) b.classList.add('correct'); else if (idx === chosen) b.classList.add('wrong'); });
        const exp = $(`qexp_${qid}_${qi}`); if (exp) exp.classList.add('show');
        const card = elChatContainer.querySelector(`[data-quiz="${qid}"]`);
        if (card) {
          const totalQ = card.querySelectorAll('[data-qitem]').length; let score = 0;
          card.querySelectorAll('[data-qitem]').forEach(qb => { if (qb.dataset.answered && !qb.querySelector('.quiz-opt.wrong')) score++; });
          const scEl = $('qscore_' + qid); if (scEl) scEl.textContent = `${score} / ${totalQ}`;
        }
        haptic(chosen === correctIdx ? 14 : 6); return;
      }

      const runBundle = e.target.closest('[data-run-bundle]');
      if (runBundle) {
        const mid = safeId(runBundle.dataset.runBundle), blocks = Array.from(codeStore.values()).filter(c => c.msgId === mid);
        openMiniIde('', 'html', null, {
          html: blocks.filter(c => c.lang === 'html' || c.lang === 'htm').map(c => c.code).join('\n'),
          css: blocks.filter(c => c.lang === 'css').map(c => c.code).join('\n'),
          js: blocks.filter(c => c.lang === 'js' || c.lang === 'javascript').map(c => c.code).join('\n')
        });
        return;
      }

      const saveDeckBtn = e.target.closest('[data-save-deck]'); if (saveDeckBtn) { const fc = cardStore.get(saveDeckBtn.dataset.saveDeck); if (fc && fc.cards) addCardsToSm2Deck(fc.cards); return; }
      const expLong = e.target.closest('[data-expand-long]'); if (expLong) { const cw = $('cw_' + expLong.dataset.expandLong); if (cw) { const nowCollapsed = cw.classList.toggle('long-collapsed'); expLong.textContent = nowCollapsed ? 'Развернуть полностью' : 'Свернуть код'; } return; }
      const foldCode = e.target.closest('[data-fold-code]'); if (foldCode) { $('cw_' + foldCode.dataset.foldCode)?.classList.toggle('collapsed'); return; }
      const vf = e.target.closest('[data-view-file]');
      if (vf) { const [mid, aidx] = vf.dataset.viewFile.split(':'), msg = getActiveChat().messages.find(m => m.id === mid), att = msg && getMsgVersion(msg).attachments?.[Number(aidx)]; if (att) openFileViewer(att.name, (att.metaNote ? `[${att.metaNote}]\n\n` : '') + (att.content || '')); return; }

      const copyCodeBtn = e.target.closest('[data-copy-code]'); if (copyCodeBtn) { const item = codeStore.get(copyCodeBtn.dataset.copyCode); if (item) copyText(item.code, copyCodeBtn); return; }
      const dlCodeBtn = e.target.closest('[data-dl-code]'); if (dlCodeBtn) { const item = codeStore.get(dlCodeBtn.dataset.dlCode); if (item) { const extMap = { javascript:'js', typescript:'ts', python:'py', html:'html', css:'css', svg:'svg', mermaid:'mmd', json:'json', sql:'sql', diff:'diff', kotlin:'kt' }; downloadFile('fox-ai-code.' + (extMap[item.lang] || item.lang || 'txt'), item.code); showToast('Код скачан'); } return; }
      const expandCodeBtn = e.target.closest('[data-expand-code]'); if (expandCodeBtn) { const item = codeStore.get(expandCodeBtn.dataset.expandCode); if (item) openFileViewer(item.lang.toUpperCase() + ' · Код', item.code); return; }
      const wrapBtn = e.target.closest('[data-wrap-code]'); if (wrapBtn) { $('pre_' + wrapBtn.dataset.wrapCode)?.classList.toggle('wrap'); return; }
      const ideBtn = e.target.closest('[data-open-ide]'); if (ideBtn) { const item = codeStore.get(ideBtn.dataset.openIde); if (item) openMiniIde(item.code, item.lang, item.msgId); return; }

      const chat = getActiveChat(), findMsg = id => chat.messages.find(m => m.id === id);
      const ctxMsg = e.target.closest('[data-ctx-msg]'); if (ctxMsg) { openContextSheet(ctxMsg.dataset.ctxMsg); return; }
      const copyMsg = e.target.closest('[data-copy-msg]'); if (copyMsg) { const m = findMsg(copyMsg.dataset.copyMsg); if (m) copyText(parseThinkText(getMsgVersion(m).text, '').visible || getMsgVersion(m).text, copyMsg); return; }
      const quoteMsg = e.target.closest('[data-quote-msg]'); if (quoteMsg) { const m = findMsg(quoteMsg.dataset.quoteMsg); if (m) setQuote(parseThinkText(getMsgVersion(m).text, '').visible || getMsgVersion(m).text); return; }
      const editMsg = e.target.closest('[data-edit-msg]'); if (editMsg) { editUserMessage(editMsg.dataset.editMsg); return; }
      const regenMsg = e.target.closest('[data-regen-msg]'); if (regenMsg) { regenerateAssistantMessage(regenMsg.dataset.regenMsg); return; }
      const contMsg = e.target.closest('[data-continue-msg]'); if (contMsg) { continueAssistantMessage(contMsg.dataset.continueMsg); return; }
      const ttsMsg = e.target.closest('[data-tts-msg]'); if (ttsMsg) { const m = findMsg(ttsMsg.dataset.ttsMsg); if (m) toggleTts(m.id, parseThinkText(getMsgVersion(m).text, '').visible); return; }
      const bmMsg = e.target.closest('[data-bm-msg]'); if (bmMsg) { const m = findMsg(bmMsg.dataset.bmMsg); if (m) toggleBookmark(m); return; }
      const readMsg = e.target.closest('[data-read-msg]'); if (readMsg) { const m = findMsg(readMsg.dataset.readMsg); if (m) openReaderMode(parseThinkText(getMsgVersion(m).text, '').visible || getMsgVersion(m).text); return; }
      const shareMsg = e.target.closest('[data-share-msg]'); if (shareMsg) { const m = findMsg(shareMsg.dataset.shareMsg); if (m) shareTextNative(parseThinkText(getMsgVersion(m).text, '').visible || getMsgVersion(m).text); return; }
      const diffMsg = e.target.closest('[data-diff-msg]'); if (diffMsg) { const m = findMsg(diffMsg.dataset.diffMsg); if (m) openBranchDiff(m); return; }
      const bPrev = e.target.closest('[data-branch-prev]'); if (bPrev) { const m = findMsg(bPrev.dataset.branchPrev); if (m && m.activeVersion > 0) { m.activeVersion--; saveChats(true); renderMessages(); } return; }
      const bNext = e.target.closest('[data-branch-next]'); if (bNext) { const m = findMsg(bNext.dataset.branchNext); if (m && m.activeVersion < m.versions.length - 1) { m.activeVersion++; saveChats(true); renderMessages(); } return; }
    });

    $('btnReaderClose').addEventListener('click', () => $('readerModal').classList.remove('open'));
    $('btnReaderDec').addEventListener('click', () => { state.readerFontSize = Math.max(12, state.readerFontSize - 2); $('readerBody').style.fontSize = state.readerFontSize + 'px'; });
    $('btnReaderInc').addEventListener('click', () => { state.readerFontSize = Math.min(26, state.readerFontSize + 2); $('readerBody').style.fontSize = state.readerFontSize + 'px'; });
    $('btnReaderCopy').addEventListener('click', () => copyText(state.readerRawText));

    // Mini-IDE 2.0 events
    $('btnIdeClose').addEventListener('click', () => $('ideModal').classList.remove('open'));
    document.querySelectorAll('[data-ide-tab]').forEach(btn => btn.addEventListener('click', () => switchIdeTab(btn.dataset.ideTab)));
    $('ideFileTabs').addEventListener('click', e => { const b = e.target.closest('[data-ide-file]'); if (b) selectIdeFile(b.dataset.ideFile); });
    $('ideEditor').addEventListener('input', () => { state.ide[state.ide.activeFile] = $('ideEditor').value; clearTimeout(ideAutoTimer); ideAutoTimer = setTimeout(runIdePreview, 420); });
    $('btnIdeMobile').addEventListener('click', () => { $('ideIframe').classList.add('mobile-mode'); $('btnIdeMobile').classList.add('primary'); $('btnIdeDesktop').classList.remove('primary'); });
    $('btnIdeDesktop').addEventListener('click', () => { $('ideIframe').classList.remove('mobile-mode'); $('btnIdeDesktop').classList.add('primary'); $('btnIdeMobile').classList.remove('primary'); });
    $('btnIdeBgToggle').addEventListener('click', () => { state.ide.darkBg = !state.ide.darkBg; $('idePreviewStage').classList.toggle('dark-stage', state.ide.darkBg); $('ideIframe').classList.toggle('dark-frame', state.ide.darkBg); $('btnIdeBgToggle').textContent = state.ide.darkBg ? 'Фон: Тёмный' : 'Фон: Светлый'; runIdePreview(); });
    $('btnIdeReload').addEventListener('click', runIdePreview);
    $('btnIdeCopy').addEventListener('click', () => copyText($('ideEditor').value));
    $('btnIdeReset').addEventListener('click', () => { state.ide.html = state.ide.origHtml; state.ide.css = state.ide.origCss; state.ide.js = state.ide.origJs; $('ideEditor').value = state.ide[state.ide.activeFile]; runIdePreview(); showToast('Исходный код восстановлен'); });
    $('btnIdeClearConsole').addEventListener('click', () => { state.ide.logs = []; renderIdeConsole(); });
    $('btnIdeSaveToChat').addEventListener('click', () => {
      const combined = buildIdeCombinedHtml(), msg = getActiveChat().messages.find(m => safeId(m.id) === state.ide.msgId);
      if (msg && state.ide.originalBlock) {
        const ver = getMsgVersion(msg);
        if (ver.text && ver.text.includes(state.ide.originalBlock)) {
          ver.text = ver.text.replace(state.ide.originalBlock, combined);
          state.ide.originalBlock = combined;
          saveChats(true); renderMessages();
          showToast('Правки сохранены в сообщение');
          return;
        }
      }
      if (msg) {
        openDialog('Обновить код в чате', '<p style="margin:0 0 8px;font-size:13.5px;color:var(--text-muted);line-height:1.5;">Исходный фрагмент кода изменился и не совпал точно. Вы можете добавить обновлённый HTML новой версией в эту же ветку сообщения или скопировать его в буфер обмена.</p>', [
          { label: 'Скопировать HTML', cls: 'btn-secondary', onClick: () => { copyText(combined); closeModal('dialogModal'); showToast('HTML скопирован в буфер обмена'); } },
          { label: 'Добавить новой версией', cls: 'btn-primary', onClick: () => {
            const fenced = '```html\n' + combined + '\n```';
            msg.versions.push({ text: fenced, think: '', attachments: [], quote: null, ts: Date.now(), isError: false, statusText: 'Обновлено из Мини-IDE' });
            msg.activeVersion = msg.versions.length - 1;
            state.ide.originalBlock = combined;
            saveChats(true); renderMessages();
            closeModal('dialogModal');
            showToast('Код добавлен новой версией в сообщение');
          } }
        ]);
        return;
      }
      copyText(combined);
      showToast('Исходное сообщение не найдено — HTML скопирован в буфер');
    });
    $('btnIdeDownload').addEventListener('click', () => { downloadFile('fox-ai-project.html', buildIdeCombinedHtml(), 'text/html;charset=utf-8'); showToast('Проект скачан (.html)'); });

    document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => closeModal(b.dataset.closeModal)));
    document.querySelectorAll('.modal-backdrop').forEach(bd => bd.addEventListener('click', e => { if (e.target === bd) bd.classList.remove('open'); }));
    $('lightbox').addEventListener('click', () => $('lightbox').classList.remove('open'));
  }

  function setMode(mode) {
    state.mode = mode;
    $('btnModeFast').classList.toggle('active', mode === 'fast');
    $('btnModeDeep').classList.toggle('active', mode === 'deep');
    const chip = $('modeActiveChip');
    if (chip) chip.classList.toggle('show', mode === 'deep');
  }
  function startNewChat() {
    saveCurrentDraft();
    if (state.isStreaming && state.abortController) state.abortController.abort();
    state.visibleWindowCount = MSG_WINDOW_STEP;
    if (state.incognito) state.incognitoChat = createChatObj(true);
    else { const chat = createChatObj(false); state.chats.unshift(chat); state.activeChatId = chat.id; saveChats(true); }
    state.pendingAttachments = []; clearQuote(); renderAll(); restoreCurrentDraft();
  }


  /* ==================== YANDEX ID SERVER AUTH (v7.0, HTTPONLY COOKIE + CSRF) ==================== */
  window.__foxAuthUser = null;

  function getYandexAuth() {
    return window.__foxAuthUser ? { user: window.__foxAuthUser } : null;
  }

  function renderAvatarInto(el, name, avatarUrl) {
    if (!el) return;
    const initial = ((name || 'П').trim().charAt(0) || 'П').toUpperCase();
    el.innerHTML = '';
    if (avatarUrl && /^https:\/\//.test(avatarUrl)) {
      const img = document.createElement('img');
      img.src = avatarUrl;
      img.alt = name || 'Аватар';
      img.referrerPolicy = 'no-referrer';
      img.onerror = () => { el.textContent = initial; };
      el.appendChild(img);
    } else {
      el.textContent = initial;
    }
  }

  function setAuthGateStatus(msg, isError) {
    const st = $('authGateStatus');
    if (!st) return;
    st.textContent = msg || '';
    st.classList.toggle('error', !!isError);
  }

  function showAuthGate(msg, isError) {
    const gate = $('authGate');
    if (gate) gate.classList.remove('hidden');
    const btn = $('btnYandexLogin');
    if (btn) btn.disabled = false;
    const txt = $('btnYandexLoginText');
    if (txt) txt.textContent = 'Войти с Яндекс ID';
    setAuthGateStatus(msg || '', !!isError);
  }

  function hideAuthGate() {
    const gate = $('authGate');
    if (gate) gate.classList.add('hidden');
    if (window.__foxAuthUser && typeof window.__foxMaybeShowTgPromo === 'function') {
      window.__foxMaybeShowTgPromo();
    }
  }

  function syncYandexAuthUi() {
    const u = window.__foxAuthUser;
    const card = $('yaAccountCard');
    if (!u) {
      if (card) card.classList.add('hidden');
      return;
    }
    const displayName = (state.settings.userName && state.settings.userName.trim()) ? state.settings.userName.trim() : (u.displayName || 'Пользователь');
    if ($('profileName')) $('profileName').textContent = displayName;
    renderAvatarInto($('profileAvatar'), displayName, u.avatarUrl);
    if (card) {
      card.classList.remove('hidden');
      if ($('yaAccountName')) $('yaAccountName').textContent = u.displayName || displayName;
      if ($('yaAccountSub')) $('yaAccountSub').textContent = u.email || (u.login ? '@' + u.login : 'Яндекс ID');
      renderAvatarInto($('yaAccountAvatar'), u.displayName || displayName, u.avatarUrl);
    }
  }

  function bindYandexAuthEvents() {
    const btnLogin = $('btnYandexLogin');
    if (btnLogin && !btnLogin.dataset.boundYa) {
      btnLogin.dataset.boundYa = '1';
      btnLogin.addEventListener('click', () => {
        btnLogin.disabled = true;
        const txt = $('btnYandexLoginText');
        if (txt) txt.textContent = 'Переход в Яндекс ID…';
        setAuthGateStatus('', false);
        const savedRef = (() => { try { return sessionStorage.getItem('fox_pending_ref') || ''; } catch { return ''; } })(); window.location.assign('/api/auth/login' + (savedRef ? ('?ref=' + encodeURIComponent(savedRef)) : ''));
      });
    }
    const btnLogout = $('btnYandexLogout');
    if (btnLogout && !btnLogout.dataset.boundYa) {
      btnLogout.dataset.boundYa = '1';
      btnLogout.addEventListener('click', () => {
        openDialog(
          'Выйти из Яндекс ID?',
          '<p style="font-size:13.5px;color:var(--text-muted);line-height:1.5;margin:0;">Сессия на сервере будет закрыта, и вы вернётесь на экран входа. Локальные чаты останутся на устройстве.</p>',
          [
            { label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') },
            { label: 'Выйти', cls: 'btn-danger', onClick: async () => {
              closeModal('dialogModal');
              closeModal('settingsModal');
              closeDrawer();
              try { await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }); } catch {}
              window.__foxAuthUser = null;
              syncYandexAuthUi();
              showAuthGate('Вы вышли из аккаунта', false);
            } }
          ]
        );
      });
    }
  }

  async function initYandexAuth() {
    bindYandexAuthEvents();
    const params = new URLSearchParams(window.location.search || '');
    const authErr = params.get('auth_error');
    if (authErr) {
      try { window.history.replaceState(null, '', window.location.pathname); } catch {}
      const errMap = {
        access_denied: 'Вход отменён. Нажмите кнопку выше, чтобы войти через Яндекс ID.',
        invalid_state: 'Проверка безопасности не пройдена. Попробуйте войти снова.',
        server_config: 'На сервере не завершена настройка ключей Яндекс ID.'
      };
      showAuthGate(errMap[authErr] || ('Ошибка входа Яндекс ID: ' + authErr), true);
      return false;
    }

    try {
      const res = await fetch('/api/auth/me', { method: 'GET', credentials: 'same-origin', cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && data.authenticated && data.user) {
          window.__foxAuthUser = data.user;
          window.__foxReferral = data.referral || { count: 0, bonusReq: 0, bonusImg: 0 };
          window.__foxIsAdmin = !!data.isAdmin;
          if (typeof syncAdminPanelUi === 'function') syncAdminPanelUi();
          window.__foxImageQuota = data.imageQuota || { used: 0, limit: 3, remaining: 3 };
          if (typeof updateReferralUi === 'function') updateReferralUi();
          if (data.quota) {
            if (Number.isFinite(data.quota.limit) && data.quota.limit >= 50) DAILY_LIMIT = data.quota.limit;
            if (Number.isFinite(data.quota.used)) {
              state.quota.count = Math.min(DAILY_LIMIT, data.quota.used);
              lsSet(LS_KEYS.QUOTA, state.quota);
            }
            syncQuota();
          }
          syncYandexAuthUi();
          hideAuthGate();
          return true;
        }
      }
    } catch {}

    window.__foxAuthUser = null;
    syncYandexAuthUi();
    showAuthGate('', false);
    return false;
  }

  /* ==================== CONSOLE & DEVTOOLS PROTECTION (v6.3) ==================== */
  (function initConsoleGuard() {
    if (window.__foxConsoleGuard) return;
    window.__foxConsoleGuard = true;
    // Block DevTools & View-Source keyboard shortcuts (keep Ctrl+C/V/A/Z working)
    document.addEventListener('keydown', function(e) {
      const k = (e.key || '').toLowerCase();
      const code = e.code || '';
      const ctrl = e.ctrlKey || e.metaKey;
      const shift = e.shiftKey;
      const alt = e.altKey;
      const isF12 = k === 'f12' || code === 'F12' || e.keyCode === 123;
      const isInspect = (ctrl && shift && (k === 'i' || k === 'j' || k === 'c' || k === 'k' || k === 'e' || code === 'KeyI' || code === 'KeyJ' || code === 'KeyC' || code === 'KeyK'))
        || (e.metaKey && alt && (k === 'i' || k === 'j' || k === 'c' || k === 'u' || code === 'KeyI' || code === 'KeyJ' || code === 'KeyC' || code === 'KeyU'));
      const isViewSource = ctrl && !shift && !alt && (k === 'u' || code === 'KeyU');
      if (isF12 || isInspect || isViewSource) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    }, true);

    // Block browser context menu everywhere except editable inputs (message bubbles already use custom sheet)
    document.addEventListener('contextmenu', function(e) {
      const t = e.target;
      if (t && (t.closest('textarea, input, [contenteditable="true"]') || t.closest('.msg-wrapper'))) return;
      e.preventDefault();
    }, true);

    // Silence browser console output in production
    try {
      const noop = function() {};
      if (window.console) {
        ['log', 'info', 'warn', 'error', 'debug', 'trace', 'dir', 'dirxml', 'table', 'group', 'groupCollapsed', 'groupEnd'].forEach(fn => {
          try { window.console[fn] = noop; } catch {}
        });
        try { if (typeof window.console.clear === 'function') window.console.clear(); } catch {}
      }
    } catch {}

    // Desktop DevTools open detector (docked panel threshold; skips mobile touch keyboards & automated headless checks)
    const isDesktopPointer = () => {
      try { return window.matchMedia && window.matchMedia('(pointer: fine)').matches && !navigator.webdriver; } catch { return false; }
    };
    const checkDevToolsOpen = () => {
      if (!isDesktopPointer()) return;
      const wDiff = (window.outerWidth || 0) - (window.innerWidth || 0);
      const hDiff = (window.outerHeight || 0) - (window.innerHeight || 0);
      const isOpen = (window.outerWidth > 0 && window.innerWidth > 0) && (wDiff > 200 || hDiff > 220);
      const blk = document.getElementById('devtoolsBlocker');
      if (blk) blk.classList.toggle('active', isOpen);
    };
    window.addEventListener('resize', checkDevToolsOpen, { passive: true });
    setInterval(checkDevToolsOpen, 1500);
  })();


  /* ==================== FOX AI v8.0 VISUAL & UX SUITE (15 FEATURES) ==================== */
  // Feature 6: Safe zero-eval recursive math parser for ```calc widgets
  function evalSafeCalcFormula(expr, vars) {
    const s = String(expr || '').replace(/\s+/g, '');
    if (!s || s.length > 300) return NaN;
    let pos = 0;
    const peek = () => s[pos] || '';
    const consume = ch => { if (s[pos] === ch) { pos++; return true; } return false; };
    const FUNCS = {
      pow: (a, b) => Math.pow(a, b),
      sqrt: a => Math.sqrt(a),
      abs: a => Math.abs(a),
      round: a => Math.round(a),
      floor: a => Math.floor(a),
      ceil: a => Math.ceil(a),
      min: (...a) => Math.min(...a),
      max: (...a) => Math.max(...a),
      log: a => Math.log(a)
    };
    function parseExpr() {
      let val = parseTerm();
      while (peek() === '+' || peek() === '-') {
        const op = s[pos++];
        const r = parseTerm();
        val = op === '+' ? val + r : val - r;
      }
      return val;
    }
    function parseTerm() {
      let val = parsePow();
      while (peek() === '*' || peek() === '/') {
        const op = s[pos++];
        const r = parsePow();
        val = op === '*' ? val * r : (r === 0 ? NaN : val / r);
      }
      return val;
    }
    function parsePow() {
      let base = parseUnary();
      if (peek() === '^') { pos++; base = Math.pow(base, parsePow()); }
      return base;
    }
    function parseUnary() {
      if (consume('+')) return parseUnary();
      if (consume('-')) return -parseUnary();
      return parsePrimary();
    }
    function parsePrimary() {
      if (consume('(')) { const v = parseExpr(); consume(')'); return v; }
      const numM = s.slice(pos).match(/^\d+(?:\.\d+)?/);
      if (numM) { pos += numM[0].length; return parseFloat(numM[0]); }
      const idM = s.slice(pos).match(/^[a-zA-Z_][a-zA-Z0-9_]*/);
      if (idM) {
        pos += idM[0].length;
        if (consume('(')) {
          const args = [];
          if (peek() !== ')') {
            args.push(parseExpr());
            while (consume(',')) args.push(parseExpr());
          }
          consume(')');
          const fn = FUNCS[idM[0].toLowerCase()];
          return fn ? fn(...args) : NaN;
        }
        return Object.prototype.hasOwnProperty.call(vars, idM[0]) ? Number(vars[idM[0]]) : NaN;
      }
      return NaN;
    }
    try {
      const res = parseExpr();
      return (pos === s.length && Number.isFinite(res)) ? res : NaN;
    } catch { return NaN; }
  }

  // Feature 2: Contextual Fox Mood Indicator
  function updateFoxMood(customMsg) {
    const el = $('foxMoodText');
    if (!el) return;
    if (customMsg) { el.textContent = customMsg; return; }
    const hr = new Date().getHours();
    if (state.mode === 'deep') el.textContent = 'Глубокий фокус · режим анализа';
    else if (hr >= 23 || hr < 6) el.textContent = 'Ночной режим · тихая работа';
    else el.textContent = 'Лиса готова к работе';
  }

  // Feature 4: Chat Minimap / Timeline Scrubber
  function updateChatMinimap() {
    const mm = $('chatMinimap');
    if (!mm) return;
    const chat = getActiveChat();
    const msgs = chat ? chat.messages : [];
    if (msgs.length < 4) { mm.classList.remove('show'); mm.innerHTML = ''; return; }
    const bmIds = new Set(state.bookmarks.map(b => b.msgId));
    const slice = msgs.slice(-28);
    mm.innerHTML = slice.map(m => {
      const v = getMsgVersion(m);
      const isCode = m.role === 'assistant' && /```/.test(v.text || '');
      const isBm = bmIds.has(m.id);
      const cls = isBm ? 'bm' : (isCode ? 'code' : (m.role === 'user' ? 'user' : ''));
      const title = escapeHtml((v.text || '').replace(/\s+/g, ' ').slice(0, 48));
      return `<button type="button" class="mm-dot ${cls}" data-mm-jump="${escapeHtml(m.id)}" title="${title}" aria-label="${title || 'Сообщение'}"></button>`;
    }).join('');
    mm.classList.add('show');
  }

  // Feature 11: Floating TOC Pill for Long Answers
  function updateTocPill() {
    const wrap = $('tocPillWrap'), dd = $('tocDropdown'), lbl = $('tocPillLabel');
    if (!wrap || !dd || !lbl) return;
    const chat = getActiveChat();
    const lastAssist = chat ? [...chat.messages].reverse().find(m => m.role === 'assistant') : null;
    if (!lastAssist) { wrap.classList.remove('show'); dd.classList.remove('open'); return; }
    const domEl = elChatContainer.querySelector(`[data-msg-id="${CSS.escape(lastAssist.id)}"]`);
    const heads = domEl ? Array.from(domEl.querySelectorAll('.md-body h1, .md-body h2, .md-body h3')) : [];
    if (heads.length < 2) { wrap.classList.remove('show'); dd.classList.remove('open'); return; }
    heads.forEach((h, i) => { h.dataset.tocIdx = String(i); });
    lbl.textContent = `Разделы (${heads.length})`;
    dd.innerHTML = heads.map((h, i) => `<button type="button" class="toc-item" data-toc-go="${i}">${escapeHtml(h.textContent.trim().slice(0, 64))}</button>`).join('');
    wrap.classList.add('show');
  }

  // Feature 15: Activity Dashboard & 49-day Heatmap
  function renderActivityDashboard() {
    const heat = $('actHeatmap');
    if (!heat) return;
    const countsByDay = new Map();
    let totalMsgs = 0;
    for (const c of state.chats) {
      for (const m of (c.messages || [])) {
        totalMsgs++;
        const ts = Number(getMsgVersion(m).ts || c.updatedAt || Date.now());
        const d = new Date(ts);
        const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        countsByDay.set(key, (countsByDay.get(key) || 0) + 1);
      }
    }
    let streak = 0;
    const now = new Date();
    for (let i = 0; i < 60; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if ((countsByDay.get(key) || 0) > 0) streak++;
      else if (i > 0) break;
    }
    if ($('actStatChats')) $('actStatChats').textContent = String(state.chats.length);
    if ($('actStatMsgs')) $('actStatMsgs').textContent = String(totalMsgs);
    if ($('actStatDeck')) $('actStatDeck').textContent = String((state.flashDeck || []).length);
    if ($('actStreakLabel')) $('actStreakLabel').textContent = `Серия: ${streak} дн.`;
    const cells = [];
    for (let i = 48; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const cnt = countsByDay.get(key) || 0;
      const lvl = cnt === 0 ? '' : (cnt <= 2 ? 'l1' : (cnt <= 6 ? 'l2' : 'l3'));
      cells.push(`<div class="act-cell ${lvl}" title="${key}: ${cnt} сообщ."></div>`);
    }
    heat.innerHTML = cells.join('');
  }

  // Feature 17: Share Answer as Styled PNG Card
  async function shareMessageAsPngCard(msgId) {
    const msg = findMsg(msgId);
    if (!msg) return;
    const v = getMsgVersion(msg);
    const raw = (msg.role === 'assistant' ? (parseThinkText(v.text, '').visible || v.text) : v.text) || '';
    const clean = raw.replace(/```[\s\S]*?```/g, '[блок кода]').replace(/[#*_`>]/g, '').trim().slice(0, 900);
    const cs = getComputedStyle(document.documentElement);
    const bg = cs.getPropertyValue('--bg').trim() || '#000000';
    const surface = cs.getPropertyValue('--surface').trim() || '#0d0d0d';
    const border = cs.getPropertyValue('--border-strong').trim() || '#2a2a2a';
    const textCol = cs.getPropertyValue('--text').trim() || '#f5f5f5';
    const mutedCol = cs.getPropertyValue('--text-muted').trim() || '#a0a0a0';

    const W = 1080, pad = 72, cardW = W - pad * 2;
    const c = document.createElement('canvas');
    const ctx = c.getContext('2d');
    ctx.font = '400 32px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const words = clean.split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > cardW - 96 && cur) { lines.push(cur); cur = w; }
      else cur = test;
      if (lines.length >= 22) break;
    }
    if (cur && lines.length < 22) lines.push(cur);
    const H = Math.max(540, 260 + lines.length * 48 + 110);
    c.width = W; c.height = H;

    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = surface; ctx.strokeStyle = border; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(pad, pad, cardW, H - pad * 2, 32); ctx.fill(); ctx.stroke();

    ctx.fillStyle = textCol;
    ctx.font = '700 34px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const isWin = document.body.classList.contains('winter-mode');
    if (isWin) {
      ctx.strokeStyle = 'rgba(125,211,252,0.45)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(pad + 10, pad + 10, cardW - 20, H - pad * 2 - 20, 26); ctx.stroke();
      ctx.fillStyle = 'rgba(251,191,36,0.75)';
      for (let sx = pad + 60; sx < W - pad - 40; sx += 90) { ctx.beginPath(); ctx.arc(sx, pad + 26, 3.5, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.fillStyle = textCol;
    ctx.fillText(isWin ? 'Fox AI · Winter Edition' : 'Fox AI', pad + 48, pad + 78);
    ctx.fillStyle = mutedCol;
    ctx.font = '500 22px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillText(new Date().toLocaleDateString('ru-RU'), W - pad - 170, pad + 76);

    ctx.strokeStyle = border; ctx.beginPath(); ctx.moveTo(pad + 48, pad + 112); ctx.lineTo(W - pad - 48, pad + 112); ctx.stroke();

    ctx.fillStyle = textCol;
    ctx.font = '400 31px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    lines.forEach((ln, idx) => ctx.fillText(ln, pad + 48, pad + 178 + idx * 48));

    c.toBlob(async blob => {
      if (!blob) return;
      const file = new File([blob], 'fox-ai-card.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Fox AI' }); return; } catch {}
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'fox-ai-card.png'; a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('Карточка fox-ai-card.png сохранена');
    }, 'image/png');
  }

  // Feature 5: Fullscreen Viz/SVG Zoom Viewer
  const vizZoomState = { scale: 1, tx: 0, ty: 0, dragging: false, sx: 0, sy: 0, svgMarkup: '' };
  function applyVizZoomTransform() {
    const inner = $('vizZoomInner');
    if (inner) inner.style.transform = `translate(${vizZoomState.tx}px, ${vizZoomState.ty}px) scale(${vizZoomState.scale})`;
    if ($('btnVizZoomReset')) $('btnVizZoomReset').textContent = Math.round(vizZoomState.scale * 100) + '%';
  }
  function openVizZoom(svgEl) {
    if (!svgEl) return;
    vizZoomState.scale = 1; vizZoomState.tx = 0; vizZoomState.ty = 0;
    vizZoomState.svgMarkup = svgEl.outerHTML;
    $('vizZoomInner').innerHTML = sanitizeSvg(vizZoomState.svgMarkup);
    applyVizZoomTransform();
    $('vizZoomModal').classList.add('open');
  }

  // Feature 12: Zen / Focus Mode
  function toggleZenMode(force) {
    const on = typeof force === 'boolean' ? force : !document.body.classList.contains('zen-mode');
    document.body.classList.toggle('zen-mode', on);
    if ($('zenMenuStatus')) $('zenMenuStatus').textContent = on ? 'Вкл' : 'Выкл';
    closeModal('headerMenuModal');
  }

  function bindV8VisualEvents() {
    // Accent buttons (Feature 13)
    document.querySelectorAll('[data-set-accent]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.settings.accent = btn.dataset.setAccent;
        applySettings();
      });
    });

    // Zen Mode triggers (Feature 12)
    if ($('btnMenuZen')) $('btnMenuZen').addEventListener('click', () => { closeModal('headerMoreModal'); toggleZenMode(); });
    if ($('btnZenExit')) $('btnZenExit').addEventListener('click', () => toggleZenMode(false));
    document.addEventListener('keydown', e => { if (e.altKey && (e.key === 'z' || e.key === 'Z' || e.key === 'я' || e.key === 'Я')) { e.preventDefault(); toggleZenMode(); } });

    // Mini-IDE Tablet button (Feature 16)
    if ($('btnIdeTablet')) {
      $('btnIdeTablet').addEventListener('click', () => {
        $('ideIframe').classList.remove('mobile-frame');
        $('ideIframe').classList.add('tablet-frame');
        $('btnIdeTablet').classList.add('primary');
        $('btnIdeMobile').classList.remove('primary');
        $('btnIdeDesktop').classList.remove('primary');
      });
    }
    if ($('btnIdeMobile')) $('btnIdeMobile').addEventListener('click', () => { $('ideIframe').classList.remove('tablet-frame'); if ($('btnIdeTablet')) $('btnIdeTablet').classList.remove('primary'); });
    if ($('btnIdeDesktop')) $('btnIdeDesktop').addEventListener('click', () => { $('ideIframe').classList.remove('tablet-frame'); if ($('btnIdeTablet')) $('btnIdeTablet').classList.remove('primary'); });

    // Voice Input with Animated Wave (Feature 9)
    const micBtn = $('btnVoiceInput');
    if (micBtn) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      let rec = null, isRec = false;
      micBtn.addEventListener('click', () => {
        if (!SR) { showToast('Голосовой ввод не поддерживается этим браузером'); return; }
        if (isRec && rec) { try { rec.stop(); } catch {} return; }
        rec = new SR();
        rec.lang = 'ru-RU'; rec.interimResults = true; rec.continuous = false;
        const baseText = elComposer.value ? (elComposer.value.trimEnd() + ' ') : '';
        rec.onstart = () => { isRec = true; micBtn.classList.add('recording'); haptic(12); };
        rec.onresult = ev => {
          let spoken = '';
          for (let i = 0; i < ev.results.length; i++) spoken += ev.results[i][0].transcript;
          elComposer.value = baseText + spoken;
          autoResizeComposer(); setSendButtonState();
        };
        rec.onerror = () => { isRec = false; micBtn.classList.remove('recording'); };
        rec.onend = () => { isRec = false; micBtn.classList.remove('recording'); };
        try { rec.start(); } catch { showToast('Не удалось запустить микрофон'); }
      });
    }

    // Minimap Jump (Feature 4)
    if ($('chatMinimap')) {
      $('chatMinimap').addEventListener('click', e => {
        const dot = e.target.closest('[data-mm-jump]');
        if (!dot) return;
        const target = elChatContainer.querySelector(`[data-msg-id="${CSS.escape(dot.dataset.mmJump)}"]`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    // Floating TOC Pill (Feature 11)
    if ($('btnTocToggle')) $('btnTocToggle').addEventListener('click', () => $('tocDropdown').classList.toggle('open'));
    if ($('tocDropdown')) {
      $('tocDropdown').addEventListener('click', e => {
        const it = e.target.closest('[data-toc-go]');
        if (!it) return;
        const h = elChatContainer.querySelector(`[data-toc-idx="${CSS.escape(it.dataset.tocGo)}"]`);
        if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
        $('tocDropdown').classList.remove('open');
      });
    }

    // Viz Zoom Modal Controls & Drag (Feature 5)
    if ($('btnVizZoomIn')) $('btnVizZoomIn').addEventListener('click', () => { vizZoomState.scale = Math.min(4, vizZoomState.scale + 0.35); applyVizZoomTransform(); });
    if ($('btnVizZoomOut')) $('btnVizZoomOut').addEventListener('click', () => { vizZoomState.scale = Math.max(0.5, vizZoomState.scale - 0.35); applyVizZoomTransform(); });
    if ($('btnVizZoomReset')) $('btnVizZoomReset').addEventListener('click', () => { vizZoomState.scale = 1; vizZoomState.tx = 0; vizZoomState.ty = 0; applyVizZoomTransform(); });
    if ($('btnVizZoomClose')) $('btnVizZoomClose').addEventListener('click', () => $('vizZoomModal').classList.remove('open'));
    if ($('btnVizZoomSvg')) $('btnVizZoomSvg').addEventListener('click', () => { if (vizZoomState.svgMarkup) downloadFile('fox-ai-diagram.svg', vizZoomState.svgMarkup, 'image/svg+xml;charset=utf-8'); });
    if ($('btnVizZoomPng')) $('btnVizZoomPng').addEventListener('click', () => {
      const svgEl = $('vizZoomInner').querySelector('svg');
      if (!svgEl) return;
      const xml = new XMLSerializer().serializeToString(svgEl);
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas'); c.width = Math.max(800, img.width * 2); c.height = Math.max(500, img.height * 2);
        const ctx = c.getContext('2d'); ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#000'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(b => { if (!b) return; const u = URL.createObjectURL(b); const a = document.createElement('a'); a.href = u; a.download = 'fox-ai-diagram.png'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); });
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(xml)));
    });
    const zStage = $('vizZoomStage');
    if (zStage) {
      zStage.addEventListener('pointerdown', e => { vizZoomState.dragging = true; vizZoomState.sx = e.clientX - vizZoomState.tx; vizZoomState.sy = e.clientY - vizZoomState.ty; });
      window.addEventListener('pointermove', e => { if (!vizZoomState.dragging) return; vizZoomState.tx = e.clientX - vizZoomState.sx; vizZoomState.ty = e.clientY - vizZoomState.sy; applyVizZoomTransform(); });
      window.addEventListener('pointerup', () => { vizZoomState.dragging = false; });
    }

    // Interactive ```calc slider updates (Feature 6)
    elChatContainer.addEventListener('input', e => {
      const sl = e.target.closest('.calc-slider');
      if (!sl) return;
      const cid = sl.dataset.calcId, vid = sl.dataset.calcVar;
      const store = window.__foxCalcStore && window.__foxCalcStore.get(cid);
      if (!store) return;
      const val = Number(sl.value);
      store.vars[vid] = val;
      const inpDef = store.inputs.find(x => String(x.id) === vid);
      const card = sl.closest('.calc-card');
      const lblEl = card && card.querySelector(`[data-calc-val="${CSS.escape(vid)}"]`);
      if (lblEl) lblEl.textContent = val + (inpDef && inpDef.unit ? ' ' + inpDef.unit : '');
      store.outputs.forEach((out, oi) => {
        const resEl = card && card.querySelector(`[data-calc-out="${oi}"]`);
        if (!resEl) return;
        const r = evalSafeCalcFormula(out.formula || '0', store.vars);
        const fmt = Number.isFinite(r) ? (Math.round(r * 100) / 100).toLocaleString('ru-RU') : '—';
        resEl.textContent = fmt + (out.unit ? ' ' + out.unit : '');
      });
    });

    // Interactive ```stepper & Viz Zoom button clicks (Features 5, 8)
    elChatContainer.addEventListener('click', e => {
      const zBtn = e.target.closest('[data-viz-zoom]');
      if (zBtn) {
        const card = zBtn.closest('.viz-card, .diagram-card');
        const svgEl = card ? card.querySelector('svg') : null;
        if (svgEl) openVizZoom(svgEl);
        return;
      }
      const stNav = e.target.closest('[data-stepper-nav]');
      if (stNav) {
        const [sid, delta] = stNav.dataset.stepperNav.split(':');
        const st = window.__foxStepperStore && window.__foxStepperStore.get(sid);
        if (!st) return;
        st.idx = Math.max(0, Math.min(st.steps.length - 1, st.idx + Number(delta)));
        const cur = st.steps[st.idx] || {};
        const sCard = stNav.closest(".stepper-card"); if (sCard && sCard.querySelector('[data-st-role="meta"]')) sCard.querySelector('[data-st-role="meta"]').textContent = `Шаг ${st.idx + 1} из ${st.steps.length}`;
        if (sCard && sCard.querySelector('[data-st-role="fill"]')) sCard.querySelector('[data-st-role="fill"]').style.width = `${Math.round(((st.idx + 1) / st.steps.length) * 100)}%`;
        if (sCard && sCard.querySelector('[data-st-role="num"]')) sCard.querySelector('[data-st-role="num"]').textContent = `Шаг ${st.idx + 1}` + (st.done.has(st.idx) ? ' · выполнено' : '');
        if (sCard && sCard.querySelector('[data-st-role="title"]')) sCard.querySelector('[data-st-role="title"]').textContent = cur.title || '';
        if (sCard && sCard.querySelector('[data-st-role="desc"]')) sCard.querySelector('[data-st-role="desc"]').textContent = cur.desc || '';
        return;
      }
      const stDone = e.target.closest('[data-stepper-done]');
      if (stDone) {
        const sid = stDone.dataset.stepperDone;
        const st = window.__foxStepperStore && window.__foxStepperStore.get(sid);
        if (!st) return;
        st.done.add(st.idx);
        haptic(14);
        if (st.idx < st.steps.length - 1) st.idx++;
        const cur = st.steps[st.idx] || {};
        const sCard = stDone.closest(".stepper-card"); if (sCard && sCard.querySelector('[data-st-role="meta"]')) sCard.querySelector('[data-st-role="meta"]').textContent = `Шаг ${st.idx + 1} из ${st.steps.length}`;
        if (sCard && sCard.querySelector('[data-st-role="fill"]')) sCard.querySelector('[data-st-role="fill"]').style.width = `${Math.round(((st.idx + 1) / st.steps.length) * 100)}%`;
        if (sCard && sCard.querySelector('[data-st-role="num"]')) sCard.querySelector('[data-st-role="num"]').textContent = `Шаг ${st.idx + 1}` + (st.done.has(st.idx) ? ' · выполнено' : '');
        if (sCard && sCard.querySelector('[data-st-role="title"]')) sCard.querySelector('[data-st-role="title"]').textContent = cur.title || '';
        if (sCard && sCard.querySelector('[data-st-role="desc"]')) sCard.querySelector('[data-st-role="desc"]').textContent = cur.desc || '';
        if (st.done.size >= st.steps.length) { showToast('Все шаги выполнены!'); updateFoxMood('Отличная работа!'); }
      }
    });

    // Context Menu -> Share PNG Card (Feature 17)
    if ($('contextActions')) {
      $('contextActions').addEventListener('click', e => {
        const btn = e.target.closest('[data-ctx="share-card"]');
        if (!btn) return;
        const mid = state.contextMsgId;
        closeModal('contextModal');
        if (mid) shareMessageAsPngCard(mid);
      });
    }

    // Swipe-down to dismiss bottom sheets (Feature 3)
    let shStartY = 0, shEl = null, shModal = null;
    document.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      const handle = e.target.closest('.sheet-handle, .sheet-title, .settings-header');
      if (!handle) return;
      const sheet = handle.closest('.sheet');
      const modal = sheet && sheet.closest('.modal-backdrop.open');
      if (sheet && modal && sheet.scrollTop <= 2) {
        shEl = sheet; shModal = modal; shStartY = e.touches[0].clientY;
        shEl.classList.add('sheet-dragging');
      }
    }, { passive: true });
    document.addEventListener('touchmove', e => {
      if (!shEl || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - shStartY;
      if (dy > 0) shEl.style.transform = `translateY(${Math.min(320, dy)}px)`;
    }, { passive: true });
    document.addEventListener('touchend', e => {
      if (!shEl) return;
      const dy = (e.changedTouches[0] ? e.changedTouches[0].clientY : shStartY) - shStartY;
      shEl.classList.remove('sheet-dragging');
      shEl.style.transform = '';
      if (dy > 95 && shModal) shModal.classList.remove('open');
      shEl = null; shModal = null;
    }, { passive: true });

    // Refresh Activity Dashboard when Settings opens (Feature 15)
    if ($('btnOpenSettings')) $('btnOpenSettings').addEventListener('click', () => setTimeout(renderActivityDashboard, 30));
  }


  /* ==================== CLOUD SYNC CLIENT (v9.0, /api/sync) ==================== */
  function bindCloudSyncEvents() {
    const stEl = $('cloudSyncStatus');
    const btnPush = $('btnCloudPush');
    const btnPull = $('btnCloudPull');
    if (btnPush && !btnPush.dataset.boundSync) {
      btnPush.dataset.boundSync = '1';
      btnPush.addEventListener('click', async () => {
        btnPush.disabled = true;
        if (stEl) stEl.textContent = 'Сохранение…';
        try {
          const payload = {
            version: 9,
            updatedAt: Date.now(),
            chats: state.chats.slice(0, 120).map(c => ({
              ...c,
              messages: (c.messages || []).map(m => ({
                ...m,
                versions: (m.versions || []).map(v => ({
                  ...v,
                  attachments: (v.attachments || []).filter(a => a.kind !== 'image')
                }))
              }))
            })),
            memory: state.memory.slice(0, 200),
            bookmarks: state.bookmarks.slice(0, 300),
            prompts: state.prompts.slice(0, 100),
            projects: (state.projects || []).slice(0, 20),
            flashDeck: (state.flashDeck || []).slice(0, 300),
            theme: state.theme,
            settings: state.settings
          };
          const res = await fetch('/api/sync', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(() => ({}));
          if (res.status === 401) { showAuthGate('Сессия истекла — войдите снова', true); return; }
          if (!res.ok) {
            if (stEl) stEl.textContent = 'Не подключено';
            showToast(data.message || 'Облачная синхронизация недоступна');
            return;
          }
          if (stEl) stEl.textContent = 'Синхронизировано';
          showToast('История сохранена в облако');
        } catch {
          if (stEl) stEl.textContent = 'Ошибка сети';
          showToast('Не удалось сохранить в облако');
        } finally {
          btnPush.disabled = false;
        }
      });
    }
    if (btnPull && !btnPull.dataset.boundSync) {
      btnPull.dataset.boundSync = '1';
      btnPull.addEventListener('click', async () => {
        btnPull.disabled = true;
        if (stEl) stEl.textContent = 'Загрузка…';
        try {
          const res = await fetch('/api/sync', { method: 'GET', credentials: 'same-origin', cache: 'no-store' });
          const data = await res.json().catch(() => ({}));
          if (res.status === 401) { showAuthGate('Сессия истекла — войдите снова', true); return; }
          if (!res.ok) {
            if (stEl) stEl.textContent = 'Не подключено';
            showToast(data.message || 'Облачная синхронизация недоступна');
            return;
          }
          if (!data.snapshot || !Array.isArray(data.snapshot.chats)) {
            if (stEl) stEl.textContent = 'Облако пусто';
            showToast('В облаке пока нет сохранённой копии');
            return;
          }
          const snap = data.snapshot;
          const cleanChats = snap.chats.slice(0, MAX_BACKUP_CHATS).map(validateChatStructure).filter(Boolean);
          if (cleanChats.length) { state.chats = cleanChats; state.activeChatId = cleanChats[0].id; }
          if (Array.isArray(snap.memory)) { state.memory = snap.memory.slice(0, 200).filter(m => m && typeof m.text === 'string').map(m => ({ id: safeId(m.id), text: m.text.slice(0, 500), ts: Number(m.ts) || Date.now(), expiresAt: Number(m.expiresAt) > 0 ? Number(m.expiresAt) : null })); pruneExpiredMemory(); saveMemory(); }
          if (Array.isArray(snap.bookmarks)) { state.bookmarks = snap.bookmarks.slice(0, 300).filter(b => b && typeof b.text === 'string').map(b => ({ id: safeId(b.id), msgId: safeId(b.msgId), chatTitle: String(b.chatTitle || 'Fox AI').slice(0, 120), text: b.text.slice(0, 2000), ts: Number(b.ts) || Date.now() })); saveBookmarks(); }
          if (Array.isArray(snap.prompts)) { state.prompts = snap.prompts.slice(0, 100).filter(p => p && typeof p.title === 'string' && typeof p.text === 'string').map(p => ({ id: safeId(p.id), title: p.title.slice(0, 100), text: p.text.slice(0, 3000) })); savePrompts(); }
          if (snap.settings && typeof snap.settings === 'object') { state.settings = sanitizeSettingsObj(snap.settings); applySettings(); }
          if (typeof snap.theme === 'string') applyTheme(snap.theme);
          saveChats(true);
          renderAll();
          renderActivityDashboard();
          if (stEl) stEl.textContent = 'Загружено';
          showToast(`Загружено чатов из облака: ${cleanChats.length}`);
        } catch {
          if (stEl) stEl.textContent = 'Ошибка сети';
          showToast('Не удалось загрузить из облака');
        } finally {
          btnPull.disabled = false;
        }
      });
    }
  }


  /* ==================== FOX AI v11.0 NEW YEAR & VISUAL ENGINE ==================== */
  // 13. Subtle Web Audio UI Sounds (zero external MP3s, soft & unobtrusive)
  let _audioCtx = null;
  function playUiSound(kind) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!_audioCtx) _audioCtx = new AC();
      if (_audioCtx.state === 'suspended') _audioCtx.resume().catch(() => {});
      const now = _audioCtx.currentTime;
      const osc = _audioCtx.createOscillator();
      const gain = _audioCtx.createGain();
      osc.connect(gain); gain.connect(_audioCtx.destination);
      if (kind === 'send') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(520, now); osc.frequency.exponentialRampToValueAtTime(760, now + 0.06);
        gain.gain.setValueAtTime(0.03, now); gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.07);
        osc.start(now); osc.stop(now + 0.08);
      } else if (kind === 'done') {
        osc.type = 'triangle'; osc.frequency.setValueAtTime(660, now); osc.frequency.setValueAtTime(880, now + 0.07);
        gain.gain.setValueAtTime(0.025, now); gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
        osc.start(now); osc.stop(now + 0.23);
      } else if (kind === 'spark') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(980, now); osc.frequency.exponentialRampToValueAtTime(1320, now + 0.08);
        gain.gain.setValueAtTime(0.02, now); gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.09);
        osc.start(now); osc.stop(now + 0.1);
      }
    } catch {}
  }

  // 10. Micro-particles burst (bookmarks, code copy, fox pet, quiz win, New Year fireworks)
  function spawnSparkBurst(x, y, count = 12, winterColors = false) {
    const cx = Number.isFinite(x) ? x : window.innerWidth / 2;
    const cy = Number.isFinite(y) ? y : window.innerHeight / 2;
    const palette = winterColors
      ? ['#fbbf24', '#7dd3fc', '#ffffff', '#f59e0b']
      : ['var(--accent)', 'var(--text)', 'var(--text-muted)'];
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'fox-spark';
      dot.style.left = cx + 'px';
      dot.style.top = cy + 'px';
      dot.style.background = palette[i % palette.length];
      document.body.appendChild(dot);
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 26 + Math.random() * 42;
      requestAnimationFrame(() => {
        dot.style.transform = `translate(${Math.round(Math.cos(ang) * dist)}px, ${Math.round(Math.sin(ang) * dist)}px) scale(0.2)`;
        dot.style.opacity = '0';
      });
      setTimeout(() => dot.remove(), 700);
    }
  }

  function syncWinterMode() {
    const on = state.settings.winterMode !== false;
    document.body.classList.toggle('winter-mode', on);
    const sw = $('swWinterMode');
    if (sw) { sw.classList.toggle('on', on); sw.setAttribute('aria-checked', String(on)); }
  }

  // 5. New Year Countdown & NYE Firework Burst
  function getNewYearCountdownText() {
    const nowUtcMs = Date.now();
    const mskOffsetMs = 3 * 3600 * 1000;
    const mskNow = new Date(nowUtcMs + mskOffsetMs);
    const y = mskNow.getUTCFullYear(), mo = mskNow.getUTCMonth(), da = mskNow.getUTCDate();
    const targetYear = (mo === 0 && da <= 2) ? y : (y + 1);
    const targetUtcMs = Date.UTC(targetYear, 0, 1, 0, 0, 0) - mskOffsetMs;
    const diff = targetUtcMs - nowUtcMs;
    if (diff <= 0) return `С Новым ${y} годом!`;
    const totalSec = Math.floor(diff / 1000);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `До Нового года: ${d} дн. ${String(h).padStart(2, '0')} ч. ${String(m).padStart(2, '0')} мин. ${String(s).padStart(2, '0')} сек. (МСК)`;
  }
  function initNewYearCountdown() {
    const update = () => {
      const el = $('nyCountdownText');
      if (el) el.textContent = getNewYearCountdownText();
    };
    update();
    setInterval(update, 1000);
    // Celebratory subtle burst on Dec 31 / Jan 1
    const now = new Date();
    if ((now.getMonth() === 11 && now.getDate() === 31) || (now.getMonth() === 0 && now.getDate() === 1)) {
      setTimeout(() => spawnSparkBurst(window.innerWidth * 0.5, window.innerHeight * 0.3, 22, true), 900);
    }
  }

  function bindV11VisualEvents() {
    // Only 1 toggle: Winter Mode
    const swWin = $('swWinterMode');
    if (swWin) {
      swWin.addEventListener('click', () => {
        state.settings.winterMode = !(state.settings.winterMode !== false);
        applySettings();
        syncWinterMode();
      });
    }

    // 14 & 2. Delegated Welcome Glass Prompt Cards + Fox Sparkles
    if (elChatContainer) {
      elChatContainer.addEventListener('click', e => {
        const card = e.target.closest('[data-quick-prompt]');
        if (card) {
          elComposer.value = card.dataset.quickPrompt;
          autoResizeComposer(); setSendButtonState();
          elComposer.focus();
          return;
        }
        if (e.target.closest('#foxActor')) {
          spawnSparkBurst(e.clientX, e.clientY, 14, document.body.classList.contains('winter-mode'));
          playUiSound('spark');
        }
      });
    }
    document.addEventListener('click', e => {
      if (e.target.closest('[data-copy-code], [data-ctx="bm"]')) {
        spawnSparkBurst(e.clientX, e.clientY, 10, document.body.classList.contains('winter-mode'));
        playUiSound('spark');
      }
    });

    // 12. Auto-hide Topbar on scroll down, reveal on scroll up
    let lastScrollTop = 0;
    if (elChatScroll) {
      elChatScroll.addEventListener('scroll', () => {
        const st = elChatScroll.scrollTop;
        if (st > 90 && st > lastScrollTop + 14) document.body.classList.add('topbar-hidden');
        else if (st < lastScrollTop - 10 || st <= 40) document.body.classList.remove('topbar-hidden');
        lastScrollTop = st;
      }, { passive: true });
    }

    syncWinterMode();
    initNewYearCountdown();
  }


  /* ==================== FOX AI v12.0 GROWTH & POWER FEATURES ==================== */
  window.__foxDrawPhotoMode = false;
  window.__foxStudyPhotoMode = false;
  window.__foxAutoSyncDisabled = false;
  let _autoSyncTimer = null;

  function setDrawPhotoMode(on) {
    window.__foxDrawPhotoMode = !!on;
    if (on) setStudyPhotoMode(false);
    if ($('drawActiveChip')) $('drawActiveChip').classList.toggle('show', window.__foxDrawPhotoMode);
    if (elComposer) elComposer.placeholder = window.__foxDrawPhotoMode ? 'Опишите картинку, которую нужно нарисовать…' : 'Спросите Fox AI…';
  }
  function setStudyPhotoMode(on) {
    window.__foxStudyPhotoMode = !!on;
    if (on) setDrawPhotoMode(false);
    if ($('studyActiveChip')) $('studyActiveChip').classList.toggle('show', window.__foxStudyPhotoMode);
  }

  // Feature 2: Free Image Generation via /api/image
  async function generateImageInChat(promptText) {
    const chat = getActiveChat();
    if (!chat.messages.length) chat.title = ('Фото: ' + promptText).slice(0, 38);
    const userMsg = { id: uid(), role: 'user', activeVersion: 0, versions: [{ text: 'Нарисуй: ' + promptText, think: '', attachments: [], quote: null, ts: Date.now() }] };
    const assistMsg = { id: uid(), role: 'assistant', activeVersion: 0, versions: [{ text: 'Генерирую изображение…', think: '', attachments: [], quote: null, ts: Date.now(), isError: false, statusText: 'Рисую…' }] };
    chat.messages.push(userMsg, assistMsg);
    chat.updatedAt = Date.now();
    setDrawPhotoMode(false);
    saveChats(true);
    renderMessages(true);
    renderDrawerList();
    playUiSound('send');

    const ver = getMsgVersion(assistMsg);
    try {
      const res = await fetch('/api/image', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptText })
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) { showAuthGate('Сессия истекла — войдите снова', true); ver.isError = true; ver.text = 'Требуется вход через Яндекс ID.'; }
      else if (!res.ok || !data.dataUrl) {
        ver.isError = true;
        ver.text = data.message || 'Не удалось сгенерировать изображение. Попробуйте позже.';
        ver.statusText = 'Ошибка генерации';
      } else {
        const safeUrl = sanitizeImageDataUrl(data.dataUrl);
        ver.text = 'Готово! Нажмите на изображение, чтобы открыть его на весь экран или скачать.';
        ver.attachments = safeUrl ? [{ kind: 'image', name: 'fox-ai-image.jpg', dataUrl: safeUrl, metaNote: 'Сгенерировано в Fox AI' }] : [];
        ver.statusText = 'Изображение готово';
        if (data.imageQuota) window.__foxImageQuota = data.imageQuota;
        try { localStorage.setItem('fox_img_gen_count', String((Number(localStorage.getItem('fox_img_gen_count')) || 0) + 1)); } catch {}
        playUiSound('done');
      }
    } catch {
      ver.isError = true;
      ver.text = 'Ошибка сети при генерации изображения.';
      ver.statusText = 'Ошибка';
    }
    chat.updatedAt = Date.now();
    saveChats(true);
    renderMessages(true);
    renderDrawerList();
  }

  // Feature 6: Link Reader (/api/fetch-url)
  function openReadLinkDialog() {
    closeModal('attachModal');
    openDialog(
      'Разобрать веб-страницу',
      '<input type="url" id="inpFetchUrl" class="field-input" placeholder="https://example.com/article" style="width:100%;">',
      [
        { label: 'Отмена', cls: 'btn-secondary', onClick: () => closeModal('dialogModal') },
        { label: 'Загрузить', cls: 'btn-primary', onClick: async () => {
          const rawUrl = ($('inpFetchUrl') ? $('inpFetchUrl').value : '').trim();
          if (!rawUrl) return;
          closeModal('dialogModal');
          showToast('Читаю страницу…');
          try {
            const res = await fetch('/api/fetch-url', {
              method: 'POST',
              credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url: rawUrl })
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.content) { showToast(data.message || 'Не удалось прочитать ссылку'); return; }
            state.pendingAttachments.push({ kind: 'text', name: (data.title || 'Страница').slice(0, 80) + '.txt', content: data.content, metaNote: data.url });
            renderAttachments(); setSendButtonState();
            if (!elComposer.value.trim()) { elComposer.value = 'Сделай краткую выжимку и главные тезисы этой страницы'; autoResizeComposer(); setSendButtonState(); }
            showToast('Текст страницы добавлен к сообщению');
          } catch { showToast('Ошибка загрузки ссылки'); }
        } }
      ]
    );
  }

  // Feature 5: Public Share Links (Redis /api/share with serverless #share= fallback)
  async function createPublicShareLink(payload) {
    try {
      const res = await fetch('/api/share', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.id && data.persisted) {
        return `${window.location.origin}/?share=${encodeURIComponent(data.id)}`;
      }
    } catch {}
    // Fallback: self-contained URL hash share (works even without Redis!)
    const compact = JSON.stringify(payload).slice(0, 12000);
    const b64 = btoa(unescape(encodeURIComponent(compact))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `${window.location.origin}/#share=${b64}`;
  }

  async function checkAndRenderPublicShare() {
    const params = new URLSearchParams(window.location.search || '');
    const shareId = params.get('share');
    const hashShare = (window.location.hash || '').startsWith('#share=') ? window.location.hash.slice(7) : '';
    if (!shareId && !hashShare) return false;
    let item = null;
    if (shareId) {
      try {
        const res = await fetch('/api/share?id=' + encodeURIComponent(shareId));
        if (res.ok) { const d = await res.json(); item = d.item; }
      } catch {}
    } else if (hashShare) {
      try {
        const padded = hashShare.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((hashShare.length + 3) % 4);
        item = JSON.parse(decodeURIComponent(escape(atob(padded))));
      } catch {}
    }
    if (!item) return false;
    $('publicShareTitle').textContent = item.title || 'Fox AI';
    const body = $('publicShareBody');
    if (item.kind === 'ide' && item.ide) {
      if ($('publicShareBadge')) $('publicShareBadge').textContent = 'Мини-приложение · Сделано в Fox AI';
      const combined = `<!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${item.ide.css || ''}</style></head><body>${item.ide.html || ''}${item.ide.js ? '<script>' + item.ide.js + '<\/script>' : ''}</body></html>`;
      body.style.padding = '0';
      body.innerHTML = '<iframe id="publicShareFrame" sandbox="allow-scripts" style="width:100%;height:100%;min-height:82dvh;border:none;background:#fff;display:block;"></iframe>';
      $('publicShareFrame').srcdoc = combined;
    } else {
      body.style.padding = '18px 16px';
      if ($('publicShareBadge')) $('publicShareBadge').textContent = 'Ответ · Сделано в Fox AI';
      body.innerHTML = `<div class="md-body" style="max-width:720px;margin:0 auto;">${renderMarkdown(String(item.text || ''), 'pub_share', false)}</div>`;
    }
    $('publicShareModal').classList.add('open');
    return true;
  }

  // Feature 7: Silent Background Cloud Sync (auto-disables cleanly if Redis not configured)
  function scheduleSilentCloudSync() {
    if (window.__foxAutoSyncDisabled || !window.__foxAuthUser || state.incognito) return;
    clearTimeout(_autoSyncTimer);
    _autoSyncTimer = setTimeout(async () => {
      if (window.__foxAutoSyncDisabled || !window.__foxAuthUser || state.incognito) return;
      try {
        const payload = {
          version: 12,
          updatedAt: Date.now(),
          chats: state.chats.slice(0, 80).map(c => ({
            ...c,
            messages: (c.messages || []).map(m => ({
              ...m,
              versions: (m.versions || []).map(v => ({ ...v, attachments: (v.attachments || []).filter(a => a.kind !== 'image') }))
            }))
          })),
          memory: state.memory.slice(0, 200),
          bookmarks: state.bookmarks.slice(0, 300),
          prompts: state.prompts.slice(0, 100),
          theme: state.theme,
          settings: state.settings
        };
        const res = await fetch('/api/sync', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (res.status === 503) { window.__foxAutoSyncDisabled = true; return; }
        if (res.ok && $('cloudSyncStatus')) $('cloudSyncStatus').textContent = 'Авто-синк активен';
      } catch {}
    }, 15000);
  }

  // Feature 10: Referral UI Helper
  function updateReferralUi() {
    const r = window.__foxReferral || { count: 0, bonusReq: 0, bonusImg: 0 };
    const iq = window.__foxImageQuota || { used: 0, limit: 3, remaining: 3 };
    if ($('refStatsLabel')) {
      $('refStatsLabel').textContent = r.count > 0
        ? `Друзей: ${r.count} (+${r.bonusReq} запр., +${r.bonusImg} фото)`
        : `Фото сегодня: ${iq.remaining}/${iq.limit} · +10 запр. за друга`;
    }
  }

  // Feature 11: Fox Achievements Strip inside Activity Dashboard
  function renderFoxAchievements() {
    const box = $('foxAchievements');
    if (!box) return;
    const hasChats = state.chats.some(c => (c.messages || []).length >= 2);
    const hasCode = state.chats.some(c => (c.messages || []).some(m => /```/.test(getMsgVersion(m).text || '')));
    const hasDeck = (state.flashDeck || []).length >= 5;
    const hasImg = (Number(localStorage.getItem('fox_img_gen_count')) || 0) >= 1;
    const streakTxt = $('actStreakLabel') ? $('actStreakLabel').textContent : '';
    const streakNum = parseInt((streakTxt.match(/\d+/) || ['0'])[0], 10);
    const list = [
      { label: 'Первый шаг', ok: hasChats },
      { label: 'Строитель кода', ok: hasCode },
      { label: 'Знаток SM-2', ok: hasDeck },
      { label: 'Серия 3+ дн.', ok: streakNum >= 3 },
      { label: 'Художник', ok: hasImg }
    ];
    box.innerHTML = list.map(a => `<span class="fox-ach-pill ${a.ok ? 'unlocked' : ''}">${escapeHtml(a.label)}</span>`).join('');
  }

  // Feature 12: Real Valid Word (.docx) Export using JSZip
  async function exportMessageToDocx(msgId) {
    const msg = findMsg(msgId);
    if (!msg) return;
    if (typeof window.JSZip === 'undefined') { showToast('Для экспорта .docx нужен интернет (JSZip)'); return; }
    const v = getMsgVersion(msg);
    const raw = (msg.role === 'assistant' ? (parseThinkText(v.text, '').visible || v.text) : v.text) || '';
    const escXml = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const paras = raw.split(/\r?\n/).map(line => `<w:p><w:r><w:t xml:space="preserve">${escXml(line)}</w:t></w:r></w:p>`).join('');
    const docXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:rPr><w:b/></w:rPr><w:t>Fox AI</w:t></w:r></w:p>${paras}</w:body></w:document>`;
    const ctXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`;
    const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;
    const zip = new window.JSZip();
    zip.file('[Content_Types].xml', ctXml);
    zip.file('_rels/.rels', relsXml);
    zip.file('word/document.xml', docXml);
    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'fox-ai-answer.docx'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Файл fox-ai-answer.docx сохранён');
  }

  function bindV12Features() {
    // Capture ?ref= param from URL before login
    const p = new URLSearchParams(window.location.search || '');
    const ref = p.get('ref');
    if (ref) { try { sessionStorage.setItem('fox_pending_ref', ref.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64)); } catch {} }

    if ($('btnModeDrawPhoto')) $('btnModeDrawPhoto').addEventListener('click', () => { closeModal('attachModal'); setDrawPhotoMode(true); elComposer.focus(); });
    if ($('drawActiveChip')) $('drawActiveChip').addEventListener('click', () => setDrawPhotoMode(false));

    if ($('btnModeStudyPhoto')) $('btnModeStudyPhoto').addEventListener('click', () => { closeModal('attachModal'); setStudyPhotoMode(true); if ($('inputPhoto')) $('inputPhoto').click(); });
    if ($('studyActiveChip')) $('studyActiveChip').addEventListener('click', () => setStudyPhotoMode(false));

    if ($('btnReadLink')) $('btnReadLink').addEventListener('click', () => openReadLinkDialog());

    if ($('btnIdeShareLink')) {
      $('btnIdeShareLink').addEventListener('click', async () => {
        state.ide[state.ide.activeFile] = $('ideEditor').value;
        const url = await createPublicShareLink({ kind: 'ide', title: 'Мини-проект Fox AI', ide: { html: state.ide.html, css: state.ide.css, js: state.ide.js } });
        try { await navigator.clipboard.writeText(url); showToast('Публичная ссылка скопирована!'); } catch { showToast(url); }
      });
    }

    if ($('btnCopyRefLink')) {
      $('btnCopyRefLink').addEventListener('click', async () => {
        const uidVal = window.__foxAuthUser && window.__foxAuthUser.id ? window.__foxAuthUser.id : '';
        const url = uidVal ? `${window.location.origin}/?ref=${encodeURIComponent(uidVal)}` : window.location.origin;
        try { await navigator.clipboard.writeText(url); showToast('Реферальная ссылка скопирована!'); } catch { showToast(url); }
      });
    }

    if ($('btnPublicShareTry')) {
      $('btnPublicShareTry').addEventListener('click', () => {
        $('publicShareModal').classList.remove('open');
        try { window.history.replaceState(null, '', '/'); } catch {}
      });
    }

    if ($('contextActions')) {
      $('contextActions').addEventListener('click', async e => {
        const sl = e.target.closest('[data-ctx="share-link"]');
        if (sl) {
          const mid = state.contextMsgId; closeModal('contextModal');
          const msg = findMsg(mid); if (!msg) return;
          const v = getMsgVersion(msg);
          const url = await createPublicShareLink({ kind: 'answer', title: getActiveChat().title || 'Ответ Fox AI', text: parseThinkText(v.text, '').visible || v.text });
          try { await navigator.clipboard.writeText(url); showToast('Публичная ссылка скопирована!'); } catch { showToast(url); }
          return;
        }
        const dx = e.target.closest('[data-ctx="export-docx"]');
        if (dx) {
          const mid = state.contextMsgId; closeModal('contextModal');
          if (mid) exportMessageToDocx(mid);
        }
      });
    }

    if ($('btnOpenSettings')) $('btnOpenSettings').addEventListener('click', () => setTimeout(() => { renderFoxAchievements(); renderFoxEvolution(); updateReferralUi(); }, 40));
    checkAndRenderPublicShare();
  }


  /* ==================== FOX AI v13.0 SUITE (AUDIO, SLIDES/PPTX, SMART IMPROVE, DYNAMIC FOLLOWUPS, PROMOS/ADMIN) ==================== */
  function extractFollowupsForMessage(rawText, visibleText) {
    const m = String(rawText || '').match(/\[\[FOLLOWUPS:\s*([\s\S]*?)\]\]/i);
    if (m && m[1]) {
      const items = m[1].split('|').map(x => x.trim().replace(/^[-•*\d.)\s]+/, '').slice(0, 64)).filter(x => x.length >= 3);
      if (items.length) return items.slice(0, 3);
    }
    // Smart topic-aware fallback when older message has no [[FOLLOWUPS:...]]
    const vis = String(visibleText || '');
    if (vis.length < 40) return [];
    if (/```/.test(vis)) return ['Объясни этот код', 'Оптимизируй решение', 'Добавь обработку ошибок'];
    if (/\$|\d+\s*[=+\-*/]/.test(vis)) return ['Покажи похожий пример', 'Проверь решение', 'Объясни формулу проще'];
    return ['Подробнее по теме', 'Приведи пример', 'Сделай краткий вывод'];
  }

  // Feature 5: Render Slide Stage HTML & Export Real .pptx via JSZip
  function renderSlideStageHtml(sl, idx, total) {
    if (!sl) return '';
    const layout = sl.layout || 'bullets';
    const kicker = `<div class="deck-slide-kicker">Слайд ${idx + 1} / ${total}</div>`;
    const title = `<div class="deck-slide-title">${escapeHtml(sl.title || '')}</div>`;
    if (layout === 'cover' || layout === 'quote') {
      return `${kicker}${title}${sl.subtitle ? `<p class="deck-slide-sub">${escapeHtml(sl.subtitle)}</p>` : ''}`;
    }
    if (layout === 'stats' && Array.isArray(sl.stats) && sl.stats.length) {
      const boxes = sl.stats.slice(0, 4).map(st => `<div class="deck-stat-box"><div class="deck-stat-val">${escapeHtml(st.value || '')}</div><div class="deck-stat-lbl">${escapeHtml(st.label || '')}</div></div>`).join('');
      return `${kicker}${title}<div class="deck-stats">${boxes}</div>`;
    }
    if (layout === 'two-col') {
      const L = (Array.isArray(sl.left) ? sl.left : []).slice(0, 5).map(x => `<div>• ${escapeHtml(x)}</div>`).join('');
      const R = (Array.isArray(sl.right) ? sl.right : []).slice(0, 5).map(x => `<div>• ${escapeHtml(x)}</div>`).join('');
      return `${kicker}${title}<div class="deck-two-col"><div class="deck-col-box"><div class="deck-col-head">${escapeHtml(sl.leftTitle || 'Часть 1')}</div>${L}</div><div class="deck-col-box"><div class="deck-col-head">${escapeHtml(sl.rightTitle || 'Часть 2')}</div>${R}</div></div>`;
    }
    const bullets = (Array.isArray(sl.bullets) ? sl.bullets : []).slice(0, 6).map(b => `<li>${escapeHtml(b)}</li>`).join('');
    return `${kicker}${title}${sl.subtitle ? `<p class="deck-slide-sub" style="margin-bottom:6px;">${escapeHtml(sl.subtitle)}</p>` : ''}${bullets ? `<ul class="deck-bullets">${bullets}</ul>` : ''}`;
  }

  async function exportDeckToPptx(deck) {
    if (typeof window.JSZip === 'undefined') { showToast('Для экспорта .pptx нужен интернет'); return; }
    const escX = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const bgMap = { dark: '0F172A', ocean: '08203E', warm: 'FAF6EE', light: 'FFFFFF' };
    const fgMap = { dark: 'F8FAFC', ocean: 'EEF6FF', warm: '1C1917', light: '0F172A' };
    const bgHex = bgMap[deck.theme] || '0F172A';
    const fgHex = fgMap[deck.theme] || 'F8FAFC';

    const zip = new window.JSZip();
    const slides = deck.slides || [];
    const slideOverrides = slides.map((_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('');
    zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>${slideOverrides}</Types>`);
    zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>`);

    const sldIdLst = slides.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 1}"/>`).join('');
    const prsRels = slides.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`).join('');
    zip.file('ppt/presentation.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldIdLst>${sldIdLst}</p:sldIdLst><p:sldSz cx="9144000" cy="5143500"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`);
    zip.file('ppt/_rels/presentation.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${prsRels}</Relationships>`);

    slides.forEach((sl, idx) => {
      const bodyLines = [];
      if (sl.subtitle) bodyLines.push(sl.subtitle);
      if (Array.isArray(sl.bullets)) sl.bullets.forEach(b => bodyLines.push('• ' + b));
      if (Array.isArray(sl.stats)) sl.stats.forEach(st => bodyLines.push(`${st.value || ''} — ${st.label || ''}`));
      if (Array.isArray(sl.left)) { bodyLines.push((sl.leftTitle || 'Часть 1') + ':'); sl.left.forEach(x => bodyLines.push('  • ' + x)); }
      if (Array.isArray(sl.right)) { bodyLines.push((sl.rightTitle || 'Часть 2') + ':'); sl.right.forEach(x => bodyLines.push('  • ' + x)); }
      const bodyParas = bodyLines.map(ln => `<a:p><a:r><a:rPr lang="ru-RU" sz="1800"><a:solidFill><a:srgbClr val="${fgHex}"/></a:solidFill></a:rPr><a:t>${escX(ln)}</a:t></a:r></a:p>`).join('') || '<a:p/>';
      const slideXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="${bgHex}"/></a:solidFill><a:effectLst/></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/><p:sp><p:nvSpPr><p:cNvPr id="2" name="Title"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="548640" y="457200"/><a:ext cx="8046720" cy="914400"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr wrap="square"/><a:lstStyle/><a:p><a:r><a:rPr lang="ru-RU" sz="3200" b="1"><a:solidFill><a:srgbClr val="${fgHex}"/></a:solidFill></a:rPr><a:t>${escX(sl.title || ('Слайд ' + (idx + 1)))}</a:t></a:r></a:p></p:txBody></p:sp><p:sp><p:nvSpPr><p:cNvPr id="3" name="Body"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="548640" y="1500000"/><a:ext cx="8046720" cy="3100000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr><p:txBody><a:bodyPr wrap="square"/><a:lstStyle/>${bodyParas}</p:txBody></p:sp></p:spTree></p:cSld></p:sld>`;
      zip.file(`ppt/slides/slide${idx + 1}.xml`, slideXml);
    });

    const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'fox-ai-presentation.pptx'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Презентация fox-ai-presentation.pptx сохранена');
  }

  // Feature 4: Smart Automatic Weak-Prompt Detector
  function isPromptWeak(text) {
    const t = String(text || '').trim();
    if (t.length < 10 || t.length > 95) return false;
    if (/^(привет|здравствуй|хай|ок|спасибо|пока|да|нет|кто ты)(?:$|[\s,.;:!?])/i.test(t)) return false;
    if (t.includes('\n') || t.includes('```')) return false;
    const hasTaskVerb = /(?:^|[\s,.;:!?])(сделай|напиши|создай|придумай|составь|нарисуй|презентац|сайт|код|игр|план|текст|пост|реферат|объясни)/i.test(t);
    const wordCount = t.split(/\s+/).filter(Boolean).length;
    return hasTaskVerb && wordCount <= 12;
  }

  function updateSmartImproveChip() {
    const btn = $('btnImprovePrompt');
    if (!btn || !elComposer) return;
    const show = !state.isStreaming && isPromptWeak(elComposer.value);
    btn.classList.toggle('show', show);
  }

  // Feature 1: Audio Upload & Speech Transcription
  async function handleAudioFileSelected(file) {
    if (!file) return;
    if (file.size > 4.5 * 1024 * 1024) { showToast('Аудиофайл превышает лимит 4.5 МБ'); return; }
    showToast('Расшифровываю аудио…');
    try {
      const dataUrl = await new Promise((res, rej) => {
        const fr = new FileReader();
        fr.onload = () => res(fr.result);
        fr.onerror = () => rej(new Error('READ_ERR'));
        fr.readAsDataURL(file);
      });
      const b64 = String(dataUrl).split(',')[1] || '';
      const resp = await fetch('/api/transcribe', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ audioBase64: b64, mimeType: file.type || 'audio/mpeg', filename: file.name })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.text) { showToast(data.message || 'Не удалось расшифровать аудио'); return; }
      state.pendingAttachments.push({ kind: 'text', name: file.name + ' (расшифровка).txt', content: data.text, metaNote: 'Аудио расшифровано' });
      renderAttachments(); setSendButtonState();
      if (!elComposer.value.trim()) { elComposer.value = 'Сделай краткий конспект и выдели главные задачи из этой аудиозаписи'; autoResizeComposer(); setSendButtonState(); }
      showToast('Аудио успешно расшифровано!');
    } catch { showToast('Ошибка при отправке аудио'); }
  }

  // Feature 6: Owner Admin Panel UI
  async function syncAdminPanelUi() {
    const card = $('adminPanelCard');
    if (!card) return;
    if (!window.__foxIsAdmin) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');
    try {
      const res = await fetch('/api/promo', { method: 'GET', credentials: 'same-origin', cache: 'no-store' });
      if (!res.ok) return;
      const d = await res.json();
      if ($('adminRedisState')) $('adminRedisState').textContent = d.redisActive ? 'Redis ON' : 'Локально';
      renderAdminPromoList(d.promos || []);
    } catch {}
  }

  function renderAdminPromoList(promos) {
    const box = $('admPromoList');
    if (!box) return;
    if (!promos.length) { box.innerHTML = '<div style="color:var(--text-dim);">Промокодов пока нет</div>'; return; }
    box.innerHTML = promos.map(p => `<div class="adm-promo-row"><span><strong>${escapeHtml(p.code)}</strong> · +${Number(p.bonusReq)} запр. / +${Number(p.bonusImg)} фото (${Number(p.usedCount)}/${Number(p.maxUses)})</span><button type="button" class="code-btn" data-adm-del="${escapeHtml(p.code)}" style="height:26px;padding:0 8px;">×</button></div>`).join('');
  }

  function bindV13Features() {
    if (elComposer) elComposer.addEventListener('input', updateSmartImproveChip);

    if ($('btnImprovePrompt')) {
      $('btnImprovePrompt').addEventListener('click', async () => {
        const raw = elComposer.value.trim();
        if (!raw) return;
        const btn = $('btnImprovePrompt'), txt = $('btnImprovePromptText');
        btn.disabled = true; if (txt) txt.textContent = 'Улучшаю…';
        try {
          const res = await fetch('/api/improve-prompt', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: raw })
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.improved) {
            elComposer.value = data.improved;
            autoResizeComposer(); setSendButtonState();
            updateSmartImproveChip();
            showToast('Промпт улучшен!');
          } else { showToast(data.message || 'Не удалось улучшить промпт'); }
        } catch { showToast('Ошибка соединения'); }
        finally { btn.disabled = false; if (txt) txt.textContent = 'Улучшить промпт'; }
      });
    }

    if ($('btnAttachAudio') && $('inputAudio')) {
      $('btnAttachAudio').addEventListener('click', () => { closeModal('attachModal'); $('inputAudio').click(); });
      $('inputAudio').addEventListener('change', e => { if (e.target.files[0]) handleAudioFileSelected(e.target.files[0]); e.target.value = ''; });
    }

    // Slide deck navigation & export
    if (elChatContainer) {
      elChatContainer.addEventListener('click', e => {
        const nav = e.target.closest('[data-deck-nav]');
        if (nav) {
          const [did, delta] = nav.dataset.deckNav.split(':');
          const deck = window.__foxDeckStore && window.__foxDeckStore.get(did);
          if (!deck) return;
          deck.idx = Math.max(0, Math.min(deck.slides.length - 1, deck.idx + Number(delta)));
          const card = nav.closest('.deck-card');
          if (card) {
            const st = card.querySelector('[data-dk-role="stage"]');
            const mt = card.querySelector('[data-dk-role="meta"]');
            const fl = card.querySelector('[data-dk-role="fill"]');
            if (st) st.innerHTML = sanitizeHtml(renderSlideStageHtml(deck.slides[deck.idx], deck.idx, deck.slides.length));
            if (mt) mt.textContent = `Слайд ${deck.idx + 1} из ${deck.slides.length}`;
            if (fl) fl.style.width = `${Math.round(((deck.idx + 1) / deck.slides.length) * 100)}%`;
          }
          return;
        }
        const pptxBtn = e.target.closest('[data-deck-pptx]');
        if (pptxBtn) {
          const deck = window.__foxDeckStore && window.__foxDeckStore.get(pptxBtn.dataset.deckPptx);
          if (deck) exportDeckToPptx(deck);
          return;
        }
        const htmlBtn = e.target.closest('[data-deck-html]');
        if (htmlBtn) {
          const deck = window.__foxDeckStore && window.__foxDeckStore.get(htmlBtn.dataset.deckHtml);
          if (!deck) return;
          const slidesHtml = deck.slides.map((sl, i) => `<section style="min-height:92vh;display:flex;flex-direction:column;justify-content:center;padding:48px;border-bottom:1px solid #333;">${renderSlideStageHtml(sl, i, deck.slides.length)}</section>`).join('');
          downloadFile('fox-ai-slides.html', `<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><title>${escapeHtml(deck.title)}</title><style>body{margin:0;font-family:system-ui,sans-serif;background:#0f172a;color:#f8fafc;}</style></head><body>${slidesHtml}</body></html>`, 'text/html;charset=utf-8');
          showToast('HTML-презентация сохранена');
        }
      });
    }

    // Promo code redeem (all users)
    if ($('btnRedeemPromo')) {
      $('btnRedeemPromo').addEventListener('click', async () => {
        const inp = $('inpRedeemPromo');
        const code = (inp ? inp.value : '').trim();
        if (!code) { showToast('Введите промокод'); return; }
        try {
          const res = await fetch('/api/promo', {
            method: 'POST', credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'redeem', code })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) { showToast(data.message || 'Неверный промокод'); return; }
          if (inp) inp.value = '';
          if (data.bonus) window.__foxReferral = data.bonus;
          if (data.imageQuota) window.__foxImageQuota = data.imageQuota;
          if (data.quota) {
            if (Number.isFinite(data.quota.limit) && data.quota.limit >= 50) DAILY_LIMIT = data.quota.limit;
            if (Number.isFinite(data.quota.used)) { state.quota.count = Math.min(DAILY_LIMIT, data.quota.used); lsSet(LS_KEYS.QUOTA, state.quota); }
            syncQuota();
          }
          updateReferralUi();
          showToast(data.message || 'Промокод активирован!');
        } catch { showToast('Ошибка активации промокода'); }
      });
    }

    // Admin create / delete promo codes
    if ($('btnAdmCreatePromo')) {
      $('btnAdmCreatePromo').addEventListener('click', async () => {
        const code = ($('admPromoCode')?.value || '').trim();
        const bonusReq = Number($('admPromoReq')?.value || 0);
        const bonusImg = Number($('admPromoImg')?.value || 0);
        const maxUses = Number($('admPromoUses')?.value || 50);
        try {
          const res = await fetch('/api/promo', {
            method: 'POST', credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'create', code, bonusReq, bonusImg, maxUses })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) { showToast(data.message || 'Ошибка создания'); return; }
          if ($('admPromoCode')) $('admPromoCode').value = '';
          renderAdminPromoList(data.promos || []);
          showToast('Промокод ' + data.promo.code + ' создан!');
        } catch { showToast('Ошибка сети'); }
      });
    }
    if ($('admPromoList')) {
      $('admPromoList').addEventListener('click', async e => {
        const del = e.target.closest('[data-adm-del]');
        if (!del) return;
        try {
          const res = await fetch('/api/promo', {
            method: 'POST', credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'delete', code: del.dataset.admDel })
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.promos) renderAdminPromoList(data.promos);
        } catch {}
      });
    }
  }


  /* ==================== FOX AI v15.0 GROWTH & POWER FEATURES ==================== */
  window.__foxSocraticMode = false;

  function setSocraticMode(on) {
    window.__foxSocraticMode = !!on;
    if (on) { setDrawPhotoMode(false); }
    if ($('socraticActiveChip')) $('socraticActiveChip').classList.toggle('show', window.__foxSocraticMode);
  }

  // ---- 1. Canvas Inline Paragraph Editor ----
  const _canvasState = { msgId: null, blocks: [], selectedIdx: 0, undoStack: [] };

  function renderCanvasBlocks() {
    const box = $('canvasBlocks');
    if (!box) return;
    box.innerHTML = _canvasState.blocks.map((b, i) =>
      `<div class="canvas-block ${i === _canvasState.selectedIdx ? 'selected' : ''}" data-cb-idx="${i}">${escapeHtml(b)}</div>`
    ).join('');
    if ($('btnCanvasUndo')) $('btnCanvasUndo').disabled = _canvasState.undoStack.length === 0;
    if ($('canvasStatusHint')) $('canvasStatusHint').textContent = `Абзац ${_canvasState.selectedIdx + 1} из ${_canvasState.blocks.length}`;
  }

  function openCanvasEditor(msgId) {
    const msg = findMsg(msgId);
    if (!msg) return;
    const v = getMsgVersion(msg);
    const raw = (parseThinkText(v.text, '').visible || v.text || '').replace(/\[\[FOLLOWUPS:[\s\S]*?\]\]/gi, '').trim();
    const parts = raw.split(/\n{2,}/).map(x => x.trim()).filter(Boolean);
    _canvasState.msgId = msgId;
    _canvasState.blocks = parts.length ? parts : [raw];
    _canvasState.selectedIdx = 0;
    _canvasState.undoStack = [];
    renderCanvasBlocks();
    if ($('canvasEditorModal')) $('canvasEditorModal').classList.add('open');
  }

  async function rewriteSelectedCanvasBlock(style) {
    const idx = _canvasState.selectedIdx;
    const snippet = _canvasState.blocks[idx];
    if (!snippet) return;
    const el = $('canvasBlocks') && $('canvasBlocks').querySelector(`[data-cb-idx="${idx}"]`);
    if (el) el.classList.add('loading');
    if ($('canvasStatusHint')) $('canvasStatusHint').textContent = 'Переписываю абзац…';
    try {
      const res = await fetch('/api/improve-prompt', {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'rewrite', style, text: snippet })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.rewritten) { showToast(data.message || 'Не удалось переписать абзац'); return; }
      _canvasState.undoStack.push([..._canvasState.blocks]);
      _canvasState.blocks[idx] = data.rewritten;
      renderCanvasBlocks();
      showToast('Абзац обновлён!');
    } catch { showToast('Ошибка сети при правке'); }
    finally { if (el) el.classList.remove('loading'); }
  }

  // ---- 2. Audio Podcast Mode (2-Speaker Script + Browser SpeechSynthesis) ----
  const _podcastState = { lines: [], idx: 0, playing: false };

  function stopPodcastPlayback() {
    _podcastState.playing = false;
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch {}
    if ($('podcastStatus')) $('podcastStatus').textContent = 'Остановлено';
    if ($('podcastScript')) $('podcastScript').querySelectorAll('.podcast-line').forEach(el => el.classList.remove('speaking'));
  }

  function renderPodcastScript() {
    const box = $('podcastScript');
    if (!box) return;
    box.innerHTML = _podcastState.lines.map((ln, i) =>
      `<div class="podcast-line" data-pod-idx="${i}"><div class="podcast-speaker">${ln.speaker === 'Б' ? 'Ведущий Б' : 'Ведущий А'}</div><div>${escapeHtml(ln.text)}</div></div>`
    ).join('');
  }

  function playPodcastFrom(idx) {
    if (!window.speechSynthesis) { showToast('Озвучка не поддерживается этим браузером'); return; }
    if (!_podcastState.lines.length) return;
    window.speechSynthesis.cancel();
    _podcastState.playing = true;
    _podcastState.idx = idx;
    const voices = window.speechSynthesis.getVoices().filter(v => /^ru/i.test(v.lang));
    const speakNext = () => {
      if (!_podcastState.playing || _podcastState.idx >= _podcastState.lines.length) {
        _podcastState.playing = false;
        if ($('podcastStatus')) $('podcastStatus').textContent = 'Завершено';
        if ($('podcastScript')) $('podcastScript').querySelectorAll('.podcast-line').forEach(el => el.classList.remove('speaking'));
        return;
      }
      const curIdx = _podcastState.idx;
      const item = _podcastState.lines[curIdx];
      if ($('podcastStatus')) $('podcastStatus').textContent = `Реплика ${curIdx + 1} / ${_podcastState.lines.length}`;
      if ($('podcastScript')) {
        $('podcastScript').querySelectorAll('.podcast-line').forEach((el, j) => {
          el.classList.toggle('speaking', j === curIdx);
          if (j === curIdx) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      }
      const u = new SpeechSynthesisUtterance(item.text);
      u.lang = 'ru-RU';
      u.rate = state.settings.ttsRate || 1.02;
      u.pitch = item.speaker === 'Б' ? 1.12 : 0.92;
      if (voices.length >= 2) u.voice = item.speaker === 'Б' ? voices[1] : voices[0];
      else if (voices.length === 1) u.voice = voices[0];
      u.onend = () => { _podcastState.idx++; speakNext(); };
      u.onerror = () => { _podcastState.playing = false; };
      window.speechSynthesis.speak(u);
    };
    speakNext();
  }

  async function openPodcastForMessage(cleanText) {
    const src = String(cleanText || '').replace(/\[\[FOLLOWUPS:[\s\S]*?\]\]/gi, '').trim();
    if (src.length < 20) { showToast('Текст слишком короткий для подкаста'); return; }
    stopPodcastPlayback();
    _podcastState.lines = [];
    if ($('podcastScript')) $('podcastScript').innerHTML = '<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:13px;">Готовлю сценарий подкаста для двух ведущих…</div>';
    if ($('podcastStatus')) $('podcastStatus').textContent = 'Генерация…';
    openModal('podcastModal');
    try {
      const res = await fetch('/api/improve-prompt', {
        method: 'POST', credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'podcast', text: src })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !Array.isArray(data.lines) || !data.lines.length) {
        if ($('podcastScript')) $('podcastScript').innerHTML = `<div style="padding:14px;color:var(--text-muted);">${escapeHtml(data.message || 'Не удалось создать подкаст.')}</div>`;
        if ($('podcastStatus')) $('podcastStatus').textContent = 'Ошибка';
        return;
      }
      _podcastState.lines = data.lines;
      renderPodcastScript();
      if ($('podcastStatus')) $('podcastStatus').textContent = `Готово (${data.lines.length} реплик)`;
      try { localStorage.setItem('fox_podcast_count', String((Number(localStorage.getItem('fox_podcast_count')) || 0) + 1)); } catch {}
    } catch {
      if ($('podcastStatus')) $('podcastStatus').textContent = 'Ошибка сети';
    }
  }

  // ---- 3. Share-to-Story Card Generator (9:16 & 1:1 Canvas PNG) ----
  const _storyState = { text: '', ratio: '9:16', theme: 'dark' };

  function drawStoryCardCanvas() {
    const cv = $('storyPreviewCanvas');
    if (!cv) return;
    const isStory = _storyState.ratio === '9:16';
    const W = 720, H = isStory ? 1280 : 720;
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    const themes = {
      dark: { bg1: '#07090f', bg2: '#131926', card: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.14)', text: '#f8fafc', muted: '#94a3b8', accent: '#ffffff' },
      frost: { bg1: '#071426', bg2: '#0f2847', card: 'rgba(186,230,253,0.08)', border: 'rgba(186,230,253,0.22)', text: '#f0f9ff', muted: '#93c5fd', accent: '#7dd3fc' },
      light: { bg1: '#f8fafc', bg2: '#e2e8f0', card: 'rgba(255,255,255,0.92)', border: 'rgba(15,23,42,0.12)', text: '#0f172a', muted: '#64748b', accent: '#0f172a' }
    };
    const th = themes[_storyState.theme] || themes.dark;
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, th.bg1); grad.addColorStop(1, th.bg2);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);

    // Card panel
    const pad = 44, topY = isStory ? 160 : 72, cardH = isStory ? 920 : 540;
    ctx.fillStyle = th.card;
    ctx.strokeStyle = th.border;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(pad, topY, W - pad * 2, cardH, 28);
    ctx.fill(); ctx.stroke();

    // Header brand
    ctx.fillStyle = th.accent;
    ctx.font = '700 30px system-ui, -apple-system, sans-serif';
    ctx.fillText('Fox AI', pad + 32, topY + 60);
    ctx.fillStyle = th.muted;
    ctx.font = '500 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('Умный ответ', pad + 32, topY + 90);

    // Body text word-wrap
    const clean = String(_storyState.text || '').replace(/\[\[FOLLOWUPS:[\s\S]*?\]\]/gi, '').replace(/```[\s\S]*?```/g, '[код]').replace(/[#*_`]/g, '').trim();
    ctx.fillStyle = th.text;
    const fontSize = isStory ? 28 : 24;
    const lineH = Math.round(fontSize * 1.45);
    ctx.font = `500 ${fontSize}px system-ui, -apple-system, sans-serif`;
    const maxW = W - pad * 2 - 64;
    const maxLines = isStory ? 17 : 10;
    const words = clean.split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) {
        lines.push(cur); cur = w;
        if (lines.length >= maxLines) break;
      } else { cur = test; }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    if (lines.length === maxLines && words.length > 10) lines[maxLines - 1] = lines[maxLines - 1].slice(0, -3) + '…';

    let y = topY + 150;
    for (const ln of lines) { ctx.fillText(ln, pad + 32, y); y += lineH; }

    // Footer watermark
    ctx.fillStyle = th.muted;
    ctx.font = '600 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('foxai-sepia.vercel.app', pad + 32, topY + cardH - 36);
  }

  function openStoryCardGenerator(cleanText) {
    _storyState.text = cleanText || '';
    openModal('storyCardModal');
    setTimeout(drawStoryCardCanvas, 30);
  }

  // ---- 4. Fox Evolution & Unlockable Skins ----
  const FOX_SKINS = [
    { id: 'none', label: 'Стандарт', badge: '', req: () => true },
    { id: 'glasses', label: 'Очки кодера', badge: '👓', req: s => s.hasCode },
    { id: 'scarf', label: 'Зимний шарф', badge: '🧣', req: s => s.streak >= 2 },
    { id: 'headphones', label: 'Наушники', badge: '🎧', req: s => s.deckCount >= 5 || s.podcasts >= 1 },
    { id: 'crown', label: 'Корона', badge: '👑', req: s => s.refs >= 1 || s.xp >= 150 }
  ];

  function computeFoxProgress() {
    let msgs = 0, hasCode = false;
    for (const c of state.chats || []) {
      msgs += (c.messages || []).length;
      if (!hasCode && (c.messages || []).some(m => /```/.test(getMsgVersion(m).text || ''))) hasCode = true;
    }
    const streakTxt = $('actStreakLabel') ? $('actStreakLabel').textContent : '';
    const streak = parseInt((streakTxt.match(/\d+/) || ['0'])[0], 10);
    const deckCount = (state.flashDeck || []).length;
    const refs = (window.__foxReferral && Number(window.__foxReferral.count)) || 0;
    const imgs = Number(localStorage.getItem('fox_img_gen_count')) || 0;
    const podcasts = Number(localStorage.getItem('fox_podcast_count')) || 0;
    const xp = msgs * 4 + streak * 15 + deckCount * 5 + refs * 40 + imgs * 10 + podcasts * 12;
    const levels = [
      { lvl: 1, name: 'Лисёнок', min: 0, next: 50 },
      { lvl: 2, name: 'Следопыт', min: 50, next: 150 },
      { lvl: 3, name: 'Мудрый Лис', min: 150, next: 350 },
      { lvl: 4, name: 'Хранитель', min: 350, next: 350 }
    ];
    let cur = levels[0];
    for (const l of levels) { if (xp >= l.min) cur = l; }
    const pct = cur.lvl === 4 ? 100 : Math.min(100, Math.round(((xp - cur.min) / (cur.next - cur.min)) * 100));
    return { xp, cur, pct, msgs, hasCode, streak, deckCount, refs, imgs, podcasts };
  }

  function applyActiveFoxSkinBadge() {
    const activeId = localStorage.getItem('fox_active_skin') || 'none';
    const skin = FOX_SKINS.find(x => x.id === activeId) || FOX_SKINS[0];
    const pill = document.querySelector('.fox-status-text');
    if (pill && skin.badge && !pill.textContent.includes(skin.badge)) {
      pill.dataset.skinBadge = skin.badge;
    }
  }

  function renderFoxEvolution() {
    const p = computeFoxProgress();
    if ($('foxEvoRank')) $('foxEvoRank').textContent = `Ур. ${p.cur.lvl} · ${p.cur.name}`;
    if ($('foxEvoXp')) $('foxEvoXp').textContent = p.cur.lvl === 4 ? `${p.xp} XP · MAX` : `${p.xp} / ${p.cur.next} XP`;
    if ($('foxEvoFill')) $('foxEvoFill').style.width = `${p.pct}%`;
    const activeId = localStorage.getItem('fox_active_skin') || 'none';
    const row = $('foxSkinsRow');
    if (!row) return;
    row.innerHTML = FOX_SKINS.map(sk => {
      const ok = sk.req(p);
      const isAct = activeId === sk.id && ok;
      return `<button type="button" class="fox-skin-btn ${ok ? 'unlocked' : 'locked'} ${isAct ? 'active' : ''}" data-fox-skin="${sk.id}" ${ok ? '' : 'disabled'}>${sk.badge ? sk.badge + ' ' : ''}${escapeHtml(sk.label)}</button>`;
    }).join('');
    applyActiveFoxSkinBadge();
    refreshLiveFoxVisuals();
  }

  // ---- 5. Fox Wrapped (Monthly/Year Recap Slides + PNG Export) ----
  const _wrappedState = { slides: [], idx: 0, summary: null };

  function buildWrappedSlides() {
    const p = computeFoxProgress();
    const folderCounts = {};
    const hourBuckets = { 'Утро': 0, 'День': 0, 'Вечер': 0, 'Ночь': 0 };
    for (const c of state.chats || []) {
      const f = c.folder || 'Все';
      folderCounts[f] = (folderCounts[f] || 0) + (c.messages || []).length;
      for (const m of c.messages || []) {
        const ts = getMsgVersion(m).ts || c.updatedAt || Date.now();
        const h = new Date(ts).getHours();
        if (h >= 6 && h < 12) hourBuckets['Утро']++;
        else if (h >= 12 && h < 18) hourBuckets['День']++;
        else if (h >= 18 && h < 23) hourBuckets['Вечер']++;
        else hourBuckets['Ночь']++;
      }
    }
    const topFolder = Object.entries(folderCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Идеи';
    const topTime = Object.entries(hourBuckets).sort((a, b) => b[1] - a[1])[0]?.[0] || 'Вечер';
    const archetype = p.hasCode && topTime === 'Ночь' ? 'Ночной архитектор'
      : p.hasCode ? 'Инженер будущего'
      : p.deckCount >= 5 ? 'Мастер знаний'
      : topFolder === 'Учёба' ? 'Исследователь'
      : 'Генератор идей';
    _wrappedState.summary = { msgs: p.msgs, chats: (state.chats || []).length, topFolder, topTime, archetype, rank: p.cur.name, xp: p.xp };
    _wrappedState.slides = [
      { kicker: 'FOX WRAPPED · АКТИВНОСТЬ', big: String(p.msgs), title: 'сообщений вместе с Fox AI', sub: `В ${(state.chats || []).length} диалогах · Любимое время: ${topTime}` },
      { kicker: 'ГЛАВНЫЙ ФОКУС', big: topFolder, title: 'твоя главная тема', sub: `Серия активности: ${p.streak} дн. · Карточек SM-2: ${p.deckCount}` },
      { kicker: 'ТВОЙ АРХЕТИП', big: '🦊', title: archetype, sub: `Уровень лисы: ${p.cur.name} (${p.xp} XP)` },
      { kicker: 'ИТОГОВАЯ КАРТОЧКА', big: `${p.cur.name}`, title: `${archetype} · ${p.msgs} сообщ.`, sub: 'Скачай карточку PNG и поделись с друзьями в Telegram или сторис!' }
    ];
    _wrappedState.idx = 0;
  }

  function renderWrappedSlide() {
    const sl = _wrappedState.slides[_wrappedState.idx];
    if (!sl) return;
    if ($('wrappedProgress')) {
      $('wrappedProgress').innerHTML = _wrappedState.slides.map((_, i) =>
        `<div class="wrapped-seg ${i < _wrappedState.idx ? 'done' : (i === _wrappedState.idx ? 'active' : '')}"></div>`
      ).join('');
    }
    if ($('wrappedStage')) {
      $('wrappedStage').innerHTML = `<div class="wrapped-kicker">${escapeHtml(sl.kicker)}</div><div class="wrapped-big">${escapeHtml(sl.big)}</div><div class="wrapped-title">${escapeHtml(sl.title)}</div><div class="wrapped-sub">${escapeHtml(sl.sub)}</div>`;
    }
    if ($('btnWrappedPrev')) $('btnWrappedPrev').disabled = _wrappedState.idx === 0;
    if ($('btnWrappedNext')) $('btnWrappedNext').disabled = _wrappedState.idx >= _wrappedState.slides.length - 1;
  }

  function downloadWrappedPng() {
    const s = _wrappedState.summary;
    if (!s) return;
    const cv = document.createElement('canvas');
    cv.width = 720; cv.height = 1280;
    const ctx = cv.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 720, 1280);
    g.addColorStop(0, '#070b14'); g.addColorStop(1, '#11223d');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 720, 1280);
    ctx.fillStyle = 'rgba(255,255,255,0.07)'; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(44, 150, 632, 940, 32); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#93c5fd'; ctx.font = '700 24px system-ui, sans-serif'; ctx.fillText('FOX WRAPPED · ИТОГИ', 86, 230);
    ctx.fillStyle = '#ffffff'; ctx.font = '800 54px system-ui, sans-serif'; ctx.fillText(s.archetype, 86, 330);
    ctx.fillStyle = '#cbd5e1'; ctx.font = '600 30px system-ui, sans-serif';
    ctx.fillText(`Сообщений: ${s.msgs}`, 86, 460);
    ctx.fillText(`Диалогов: ${s.chats}`, 86, 520);
    ctx.fillText(`Главная тема: ${s.topFolder}`, 86, 580);
    ctx.fillText(`Любимое время: ${s.topTime}`, 86, 640);
    ctx.fillText(`Уровень лисы: ${s.rank} (${s.xp} XP)`, 86, 700);
    ctx.fillStyle = '#94a3b8'; ctx.font = '600 24px system-ui, sans-serif'; ctx.fillText('foxai-sepia.vercel.app', 86, 1030);
    const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'fox-ai-wrapped.png'; a.click();
    showToast('Карточка Fox Wrapped сохранена!');
  }

  function bindV15Features() {
    if ($('btnModeSocratic')) $('btnModeSocratic').addEventListener('click', () => { closeModal('attachModal'); setSocraticMode(!window.__foxSocraticMode); elComposer.focus(); });
    if ($('socraticActiveChip')) $('socraticActiveChip').addEventListener('click', () => setSocraticMode(false));

    // Canvas Editor
    if ($('canvasBlocks')) {
      $('canvasBlocks').addEventListener('click', e => {
        const blk = e.target.closest('[data-cb-idx]');
        if (!blk) return;
        _canvasState.selectedIdx = Number(blk.dataset.cbIdx) || 0;
        renderCanvasBlocks();
      });
    }
    if ($('canvasToolbar')) {
      $('canvasToolbar').addEventListener('click', e => {
        const chip = e.target.closest('[data-cw]');
        if (chip) rewriteSelectedCanvasBlock(chip.dataset.cw);
      });
    }
    if ($('btnCanvasUndo')) {
      $('btnCanvasUndo').addEventListener('click', () => {
        if (!_canvasState.undoStack.length) return;
        _canvasState.blocks = _canvasState.undoStack.pop();
        renderCanvasBlocks();
      });
    }
    if ($('btnCanvasSave')) {
      $('btnCanvasSave').addEventListener('click', () => {
        const msg = findMsg(_canvasState.msgId);
        if (msg) {
          const v = getMsgVersion(msg);
          v.text = _canvasState.blocks.join('\n\n');
          saveChats(true);
          renderMessages(false);
          showToast('Изменения сохранены в чат');
        }
        if ($('canvasEditorModal')) $('canvasEditorModal').classList.remove('open');
      });
    }
    if ($('btnCanvasClose')) $('btnCanvasClose').addEventListener('click', () => $('canvasEditorModal').classList.remove('open'));

    // Podcast
    if ($('btnPodcastPlay')) $('btnPodcastPlay').addEventListener('click', () => playPodcastFrom(0));
    if ($('btnPodcastStop')) $('btnPodcastStop').addEventListener('click', stopPodcastPlayback);
    if ($('btnPodcastClose')) $('btnPodcastClose').addEventListener('click', () => { stopPodcastPlayback(); closeModal('podcastModal'); });
    if ($('podcastScript')) {
      $('podcastScript').addEventListener('click', e => {
        const ln = e.target.closest('[data-pod-idx]');
        if (ln) playPodcastFrom(Number(ln.dataset.podIdx) || 0);
      });
    }

    // Story Card Generator
    if ($('storyRatioSeg')) {
      $('storyRatioSeg').addEventListener('click', e => {
        const b = e.target.closest('[data-sr]'); if (!b) return;
        _storyState.ratio = b.dataset.sr;
        $('storyRatioSeg').querySelectorAll('.seg-btn').forEach(x => x.classList.toggle('active', x === b));
        drawStoryCardCanvas();
      });
    }
    if ($('storyThemeSeg')) {
      $('storyThemeSeg').addEventListener('click', e => {
        const b = e.target.closest('[data-st]'); if (!b) return;
        _storyState.theme = b.dataset.st;
        $('storyThemeSeg').querySelectorAll('.seg-btn').forEach(x => x.classList.toggle('active', x === b));
        drawStoryCardCanvas();
      });
    }
    if ($('btnStoryDownload')) {
      $('btnStoryDownload').addEventListener('click', () => {
        const cv = $('storyPreviewCanvas'); if (!cv) return;
        const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'fox-ai-story.png'; a.click();
        showToast('Карточка сохранена!');
      });
    }
    if ($('btnStoryShare')) {
      $('btnStoryShare').addEventListener('click', async () => {
        const cv = $('storyPreviewCanvas'); if (!cv) return;
        try {
          const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
          const file = new File([blob], 'fox-ai-story.png', { type: 'image/png' });
          if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({ title: 'Fox AI', files: [file] });
            return;
          }
        } catch {}
        const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'fox-ai-story.png'; a.click();
        showToast('Карточка сохранена для публикации');
      });
    }

    // Fox Skins Picker
    if ($('foxSkinsRow')) {
      $('foxSkinsRow').addEventListener('click', e => {
        const btn = e.target.closest('[data-fox-skin]');
        if (!btn || btn.disabled) return;
        try { localStorage.setItem('fox_active_skin', btn.dataset.foxSkin); } catch {}
        renderFoxEvolution();
        showToast('Образ лисы обновлён!');
      });
    }

    // Fox Wrapped
    if ($('btnOpenWrapped')) {
      $('btnOpenWrapped').addEventListener('click', () => {
        buildWrappedSlides();
        renderWrappedSlide();
        $('wrappedModal').classList.add('open');
      });
    }
    if ($('btnWrappedClose')) $('btnWrappedClose').addEventListener('click', () => $('wrappedModal').classList.remove('open'));
    if ($('btnWrappedPrev')) $('btnWrappedPrev').addEventListener('click', () => { if (_wrappedState.idx > 0) { _wrappedState.idx--; renderWrappedSlide(); } });
    if ($('btnWrappedNext')) $('btnWrappedNext').addEventListener('click', () => { if (_wrappedState.idx < _wrappedState.slides.length - 1) { _wrappedState.idx++; renderWrappedSlide(); } });
    if ($('btnWrappedDownload')) $('btnWrappedDownload').addEventListener('click', downloadWrappedPng);


    // v15.1 Floating Attach Popover navigation & deep-mode toggle
    const syncDeepPopPill = () => {
      const pill = $('deepPopPill');
      if (!pill) return;
      const isDeep = state.mode === 'deep';
      pill.textContent = isDeep ? 'Вкл' : 'Выкл';
      pill.classList.toggle('on', isDeep);
    };
    const resetAttachPopoverView = () => {
      if ($('attachMainView')) $('attachMainView').classList.remove('hidden');
      if ($('attachMoreView')) $('attachMoreView').classList.add('hidden');
      syncDeepPopPill();
    };
    if ($('btnAttach')) $('btnAttach').addEventListener('click', resetAttachPopoverView);
    if ($('btnAttachMore')) {
      $('btnAttachMore').addEventListener('click', () => {
        if ($('attachMainView')) $('attachMainView').classList.add('hidden');
        if ($('attachMoreView')) $('attachMoreView').classList.remove('hidden');
      });
    }
    if ($('btnAttachBack')) {
      $('btnAttachBack').addEventListener('click', resetAttachPopoverView);
    }
    if ($('btnToggleDeepPop')) {
      $('btnToggleDeepPop').addEventListener('click', () => {
        const nextBtn = state.mode === 'deep' ? $('btnModeFast') : $('btnModeDeep');
        if (nextBtn) nextBtn.click();
        syncDeepPopPill();
        showToast(state.mode === 'deep' ? 'Глубокий режим включён' : 'Быстрый режим включён');
      });
    }
    syncDeepPopPill();

    renderFoxEvolution();
  }


  /* ==================== v16.0 VECTOR FOX SVG + 16-ITEM SECRET GACHA WARDROBE ==================== */
  const FOX_WARDROBE_ITEMS = [
    // Common (50%)
    { id: 'head_santa', slot: 'head', rarity: 'common', name: 'Новогодняя шапка', desc: 'Классический красный колпак с помпоном' },
    { id: 'head_beanie', slot: 'head', rarity: 'common', name: 'Уютная бини', desc: 'Тёплая вязаная шапка для ночных чатов' },
    { id: 'neck_scarf', slot: 'neck', rarity: 'common', name: 'Красный шарф', desc: 'Мягкий зимний шарфик на шею' },
    { id: 'eyes_round', slot: 'eyes', rarity: 'common', name: 'Умные очки', desc: 'Круглая оправа для учёбы и кода' },
    // Rare (30%)
    { id: 'head_headphones', slot: 'head', rarity: 'rare', name: 'Геймерские наушники', desc: 'Неоновые студийные наушники' },
    { id: 'eyes_shades', slot: 'eyes', rarity: 'rare', name: 'Тёмные очки', desc: 'Стильные солнцезащитные очки с бликом' },
    { id: 'neck_bowtie', slot: 'neck', rarity: 'rare', name: 'Алая бабочка', desc: 'Элегантный галстук-бабочка' },
    { id: 'head_detective', slot: 'head', rarity: 'rare', name: 'Кепка детектива', desc: 'Шляпа сыщика для сложных расследований' },
    // Epic (15%)
    { id: 'head_wizard', slot: 'head', rarity: 'epic', name: 'Шляпа мага', desc: 'Звёздная фиолетовая шляпа чародея' },
    { id: 'eyes_visor', slot: 'eyes', rarity: 'epic', name: 'Кибер-визор', desc: 'Футуристичный неоновый визор' },
    { id: 'neck_cape', slot: 'neck', rarity: 'epic', name: 'Мантия героя', desc: 'Алая мантия с золотой застёжкой' },
    { id: 'aura_frost', slot: 'aura', rarity: 'epic', name: 'Северное сияние', desc: 'Переливающееся полярное кольцо за спиной' },
    // Legendary (5%)
    { id: 'head_crown', slot: 'head', rarity: 'legendary', name: 'Золотая корона', desc: 'Королевская корона с рубином' },
    { id: 'head_halo', slot: 'head', rarity: 'legendary', name: 'Небесный нимб', desc: 'Парящий золотой нимб над головой' },
    { id: 'eyes_stars', slot: 'eyes', rarity: 'legendary', name: 'Звёздные очки', desc: 'Сияющие золотые очки-звёзды' },
    { id: 'aura_flame', slot: 'aura', rarity: 'legendary', name: 'Огненная аура', desc: 'Мифическое золотое пламя хранителя' }
  ];

  const RARITY_META = {
    common:    { label: 'Обычная',     weight: 50, color: '#cbd5e1', cls: 'w-rar-common' },
    rare:      { label: 'Редкая',      weight: 30, color: '#38bdf8', cls: 'w-rar-rare' },
    epic:      { label: 'Эпическая',   weight: 15, color: '#c084fc', cls: 'w-rar-epic' },
    legendary: { label: 'Легендарная', weight: 5,  color: '#fbbf24', cls: 'w-rar-legendary' }
  };
  const SLOT_LABELS = { head: 'Голова', eyes: 'Глаза', neck: 'Шея', aura: 'Аура' };

  function loadWardrobeState() {
    const def = { owned: [], equipped: { head: null, eyes: null, neck: null, aura: null }, chestsOpened: 0, dust: 0, bonusChests: 0 };
    try {
      const raw = JSON.parse(localStorage.getItem('fox_wardrobe_v16') || 'null');
      if (!raw || typeof raw !== 'object') return def;
      return {
        owned: Array.isArray(raw.owned) ? [...new Set(raw.owned)] : [],
        equipped: {
          head: raw.equipped?.head || null,
          eyes: raw.equipped?.eyes || null,
          neck: raw.equipped?.neck || null,
          aura: raw.equipped?.aura || null
        },
        chestsOpened: Number(raw.chestsOpened) || 0,
        dust: Number(raw.dust) || 0,
        bonusChests: Number(raw.bonusChests) || 0
      };
    } catch { return def; }
  }

  function saveWardrobeState(ws) {
    try { localStorage.setItem('fox_wardrobe_v16', JSON.stringify(ws)); } catch {}
  }

  function getAvailableChestsCount() {
    const ws = loadWardrobeState();
    const p = computeFoxProgress();
    const earned = 2 + Math.floor((p.xp || 0) / 25) + (ws.bonusChests || 0);
    return Math.max(0, earned - (ws.chestsOpened || 0));
  }

  // Pixel-calibrated anchors in 360x296 HD sprite space for each of the 8 studio poses
  const FOX_POSE_ANCHORS = {
    walk1:   { hx: 266, hy: 112, hrot:  4, hs: 1.00, ex: 274, ey: 135, es: 0.92, nx: 248, ny: 174, ns: 0.95 },
    walk2:   { hx: 268, hy: 110, hrot:  3, hs: 1.00, ex: 276, ey: 133, es: 0.92, nx: 250, ny: 172, ns: 0.95 },
    walk3:   { hx: 268, hy: 118, hrot:  5, hs: 1.00, ex: 276, ey: 141, es: 0.92, nx: 250, ny: 178, ns: 0.95 },
    hop:     { hx: 272, hy: 108, hrot: -5, hs: 1.00, ex: 280, ey: 131, es: 0.92, nx: 252, ny: 170, ns: 0.95 },
    sit:     { hx: 205, hy:  78, hrot:  2, hs: 1.04, ex: 215, ey: 108, es: 0.98, nx: 196, ny: 152, ns: 1.02 },
    stretch: { hx: 240, hy: 162, hrot: 10, hs: 0.96, ex: 248, ey: 188, es: 0.90, nx: 218, ny: 210, ns: 0.94 },
    happy:   { hx: 242, hy:  86, hrot: -4, hs: 1.08, ex: 248, ey: 116, es: 1.02, nx: 230, ny: 164, ns: 1.04 },
    sleep:   { hx: 126, hy: 114, hrot:-12, hs: 1.24, ex: 132, ey: 166, es: 1.15, nx: 172, ny: 198, ns: 1.10 }
  };

  function renderWearableSvgCentered(itemId) {
    // All shapes drawn cleanly around local origin (0,0) so per-pose transforms place them pixel-perfectly!
    switch (itemId) {
      // --- HEAD (origin = top-center of head between ears) ---
      case 'head_santa':
        return `<g>
          <path d="M-36 4 C-28 -40, 22 -44, 44 -12 C32 -2, 18 2, 6 4 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M-40 2 Q0 -10 38 2 Q36 14 0 12 Q-36 14 -40 2 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="46" cy="-12" r="10.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        </g>`;
      case 'head_beanie':
        return `<g>
          <path d="M-36 4 C-34 -30, 34 -30, 36 4 Z" fill="#27272a" stroke="#09090b" stroke-width="2.4"/>
          <rect x="-40" y="-4" width="80" height="15" rx="7" fill="#3f3f46" stroke="#18181b" stroke-width="2"/>
          <circle cx="0" cy="-30" r="8.5" fill="#a1a1aa" stroke="#27272a" stroke-width="1.8"/>
        </g>`;
      case 'head_headphones':
        return `<g>
          <path d="M-40 24 C-42 -26, 42 -26, 40 24" fill="none" stroke="#38bdf8" stroke-width="7.5" stroke-linecap="round"/>
          <rect x="-48" y="14" width="16" height="30" rx="7" fill="#18181b" stroke="#38bdf8" stroke-width="3"/>
          <rect x="32" y="14" width="16" height="30" rx="7" fill="#18181b" stroke="#38bdf8" stroke-width="3"/>
        </g>`;
      case 'head_detective':
        return `<g>
          <path d="M-36 4 C-30 -28, 30 -28, 36 4 Z" fill="#92400e" stroke="#451a03" stroke-width="2.4"/>
          <path d="M-50 4 Q0 -7 54 6 Q34 14 0 10 Q-34 14 -50 4 Z" fill="#78350f" stroke="#451a03" stroke-width="2"/>
          <path d="M-24 -4 L24 -4" stroke="#fcd34d" stroke-width="3.2"/>
        </g>`;
      case 'head_wizard':
        return `<g>
          <ellipse cx="0" cy="4" rx="48" ry="11" fill="#4c1d95" stroke="#c084fc" stroke-width="2.4"/>
          <path d="M-30 2 L4 -54 L30 2 Z" fill="#5b21b6" stroke="#c084fc" stroke-width="2.4" stroke-linejoin="round"/>
          <circle cx="2" cy="-24" r="4" fill="#fde047"/>
          <circle cx="-12" cy="-12" r="2.6" fill="#fef08a"/>
          <circle cx="14" cy="-14" r="2.6" fill="#fde047"/>
        </g>`;
      case 'head_crown':
        return `<g>
          <path d="M-30 6 L-26 -26 L-10 -10 L0 -34 L10 -10 L26 -26 L30 6 Z" fill="#fbbf24" stroke="#92400e" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="0" cy="-9" r="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.2"/>
          <circle cx="-16" cy="-5" r="3.4" fill="#38bdf8"/>
          <circle cx="16" cy="-5" r="3.4" fill="#38bdf8"/>
        </g>`;
      case 'head_halo':
        return `<g class="fx-halo">
          <ellipse cx="0" cy="-32" rx="38" ry="10" fill="none" stroke="#fde047" stroke-width="6"/>
          <ellipse cx="0" cy="-32" rx="38" ry="10" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.8"/>
        </g>`;
      // --- EYES (origin = center of eyes) ---
      case 'eyes_round':
        return `<g>
          <circle cx="-14" cy="0" r="11.5" fill="rgba(255,255,255,0.14)" stroke="#e4e4e7" stroke-width="3.2"/>
          <circle cx="14" cy="0" r="11.5" fill="rgba(255,255,255,0.14)" stroke="#e4e4e7" stroke-width="3.2"/>
          <line x1="-2.5" y1="0" x2="2.5" y2="0" stroke="#e4e4e7" stroke-width="3.2"/>
        </g>`;
      case 'eyes_shades':
        return `<g>
          <rect x="-28" y="-9" width="25" height="17" rx="5" fill="#09090b" stroke="#a1a1aa" stroke-width="2.4"/>
          <rect x="3" y="-9" width="25" height="17" rx="5" fill="#09090b" stroke="#a1a1aa" stroke-width="2.4"/>
          <line x1="-3" y1="-2" x2="3" y2="-2" stroke="#a1a1aa" stroke-width="3"/>
          <line x1="-22" y1="-4" x2="-15" y2="3" stroke="#ffffff" stroke-width="2.2" opacity="0.6"/>
          <line x1="9" y1="-4" x2="16" y2="3" stroke="#ffffff" stroke-width="2.2" opacity="0.6"/>
        </g>`;
      case 'eyes_visor':
        return `<g>
          <path d="M-30 -8 Q0 -14 32 -8 L28 10 Q0 6 -26 10 Z" fill="rgba(34,211,238,0.45)" stroke="#22d3ee" stroke-width="3"/>
          <line x1="-20" y1="0" x2="22" y2="0" stroke="#ecfeff" stroke-width="2.5" opacity="0.85"/>
        </g>`;
      case 'eyes_stars':
        return `<g>
          <polygon points="-14,-13 -10,-4 -1,-3 -8,3 -6,12 -14,7 -22,12 -20,3 -27,-3 -18,-4" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
          <polygon points="14,-13 18,-4 27,-3 20,3 22,12 14,7 6,12 8,3 1,-3 10,-4" fill="#fbbf24" stroke="#92400e" stroke-width="1.8"/>
        </g>`;
      // --- NECK (origin = center of neck/collar) ---
      case 'neck_scarf':
        return `<g>
          <path d="M-30 -4 Q0 10 30 -4 Q32 12 0 18 Q-32 14 -30 -4 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.4"/>
          <path d="M10 6 L24 38 L6 36 L-2 8 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2.2"/>
          <line x1="8" y1="28" x2="20" y2="30" stroke="#fca5a5" stroke-width="2.8"/>
        </g>`;
      case 'neck_bowtie':
        return `<g>
          <polygon points="-20,-10 0,0 -20,10" fill="#e11d48" stroke="#881337" stroke-width="2.2"/>
          <polygon points="20,-10 0,0 20,10" fill="#e11d48" stroke="#881337" stroke-width="2.2"/>
          <circle cx="0" cy="0" r="6" fill="#fb7185" stroke="#881337" stroke-width="2"/>
        </g>`;
      case 'neck_cape':
        return `<g>
          <path d="M-24 -4 Q-52 20 -58 50 Q-22 46 -6 14 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2.4"/>
          <path d="M-26 -2 Q0 10 26 0" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round"/>
          <circle cx="4" cy="6" r="5.5" fill="#fde047" stroke="#92400e" stroke-width="1.5"/>
        </g>`;
      // --- AURA (centered on full 360x296 canvas at 180,152) ---
      case 'aura_frost':
        return `<g class="fx-aura-ring" style="transform-origin:180px 152px;">
          <circle cx="180" cy="152" r="122" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-dasharray="26 16" opacity="0.62"/>
          <circle cx="180" cy="152" r="106" fill="none" stroke="#c084fc" stroke-width="3" stroke-dasharray="14 20" opacity="0.52"/>
        </g>`;
      case 'aura_flame':
        return `<g class="fx-aura-flame" style="transform-origin:180px 152px;">
          <circle cx="180" cy="152" r="122" fill="rgba(251,191,36,0.09)" stroke="#fbbf24" stroke-width="4" stroke-dasharray="34 14"/>
          <circle cx="72" cy="108" r="6" fill="#fde047"/>
          <circle cx="290" cy="94" r="6.5" fill="#fb923c"/>
          <circle cx="282" cy="208" r="5" fill="#fde047"/>
        </g>`;
      default: return '';
    }
  }

  function buildWearOverlaySvg(uidPrefix, pose, eq) {
    const a = FOX_POSE_ANCHORS[pose] || FOX_POSE_ANCHORS.sit;
    const headTf = `translate(${a.hx},${a.hy}) rotate(${a.hrot}) scale(${a.hs})`;
    const eyesTf = `translate(${a.ex},${a.ey}) rotate(${a.hrot}) scale(${a.es})`;
    const neckTf = `translate(${a.nx},${a.ny}) scale(${a.ns})`;
    return `<svg class="fox-wear-svg" viewBox="0 0 360 296" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g class="fox-wear-anchor" id="${uidPrefix}_wn" transform="${neckTf}">${eq.neck ? renderWearableSvgCentered(eq.neck) : ''}</g>
      <g class="fox-wear-anchor" id="${uidPrefix}_we" transform="${eyesTf}">${eq.eyes ? renderWearableSvgCentered(eq.eyes) : ''}</g>
      <g class="fox-wear-anchor" id="${uidPrefix}_wh" transform="${headTf}">${eq.head ? renderWearableSvgCentered(eq.head) : ''}</g>
    </svg>`;
  }

  function updateFoxWearableAnchor(uidPrefix, pose) {
    const a = FOX_POSE_ANCHORS[pose] || FOX_POSE_ANCHORS.sit;
    const wh = $(uidPrefix + '_wh'), we = $(uidPrefix + '_we'), wn = $(uidPrefix + '_wn');
    if (wh) wh.setAttribute('transform', `translate(${a.hx},${a.hy}) rotate(${a.hrot}) scale(${a.hs})`);
    if (we) we.setAttribute('transform', `translate(${a.ex},${a.ey}) rotate(${a.hrot}) scale(${a.es})`);
    if (wn) wn.setAttribute('transform', `translate(${a.nx},${a.ny}) scale(${a.ns})`);
  }

  function renderFoxSpriteHtml(uidPrefix, initialPose, customEquip, singlePoseOnly) {
    const eq = customEquip || loadWardrobeState().equipped;
    const pose = initialPose || 'sit';
    const poses = singlePoseOnly ? [pose] : ['walk1', 'walk2', 'walk3', 'hop', 'sit', 'stretch', 'happy', 'sleep'];
    const imgsHtml = poses.map(p =>
      `<img class="fox-hd-img ${p === pose ? 'active' : ''}" id="${uidPrefix}_fox_${p}" src="/fox-sprites/${p}.webp" alt="" draggable="false">`
    ).join('');
    const auraHtml = eq.aura
      ? `<svg class="fox-aura-svg" viewBox="0 0 360 296" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${renderWearableSvgCentered(eq.aura)}</svg>`
      : '';
    return `<div class="fox-hd-stage">${auraHtml}${imgsHtml}${buildWearOverlaySvg(uidPrefix, pose, eq)}</div>`;
  }

  function refreshLiveFoxVisuals() {
    const heroWrap = $('foxSpriteWrap');
    if (heroWrap) {
      const curPose = heroWrap.dataset.pose || 'sit';
      const mapped = FOX_POSE_ANCHORS[curPose] ? curPose : 'sit';
      const oldStage = heroWrap.querySelector('.fox-hd-stage');
      if (oldStage) {
        const eq = loadWardrobeState().equipped;
        const oldAura = oldStage.querySelector('.fox-aura-svg');
        if (oldAura) oldAura.remove();
        if (eq.aura) {
          const d = document.createElement('div');
          d.innerHTML = `<svg class="fox-aura-svg" viewBox="0 0 360 296" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${renderWearableSvgCentered(eq.aura)}</svg>`;
          if (d.firstElementChild) oldStage.insertBefore(d.firstElementChild, oldStage.firstChild);
        }
        const oldWear = oldStage.querySelector('.fox-wear-svg');
        if (oldWear) oldWear.remove();
        const w = document.createElement('div');
        w.innerHTML = buildWearOverlaySvg('hero', mapped, eq);
        if (w.firstElementChild) oldStage.appendChild(w.firstElementChild);
      }
    }
    const chests = getAvailableChestsCount();
    if ($('heroChestBadge')) {
      $('heroChestBadge').textContent = String(chests);
      $('heroChestBadge').classList.toggle('has-chests', chests > 0);
    }
    if ($('settingsChestBadge')) $('settingsChestBadge').textContent = String(chests);
    if ($('wardrobeChestCount')) $('wardrobeChestCount').textContent = String(chests);
  }

  let _wardrobeSlotFilter = 'all';
  let _lastRevealedItemId = null;
  let _wardrobePoseIdx = 0;
  const _wardrobePoses = ['sit', 'happy', 'walk2', 'hop', 'stretch', 'sleep'];

  function renderWardrobeModal() {
    const ws = loadWardrobeState();
    const p = computeFoxProgress();
    const chests = getAvailableChestsCount();
    if ($('wardrobeColCount')) $('wardrobeColCount').textContent = `${ws.owned.length} / ${FOX_WARDROBE_ITEMS.length}`;
    if ($('wardrobeFoxRank')) $('wardrobeFoxRank').textContent = `Ур. ${p.cur.lvl} · ${p.cur.name}`;
    if ($('wardrobeChestCount')) $('wardrobeChestCount').textContent = String(chests);
    if ($('wardrobeDustCount')) $('wardrobeDustCount').textContent = String(ws.dust || 0);
    if ($('btnOpenChest')) $('btnOpenChest').disabled = chests <= 0;
    if ($('btnCraftChest')) $('btnCraftChest').disabled = (ws.dust || 0) < 45;

    const eqNames = Object.values(ws.equipped).filter(Boolean).map(id => FOX_WARDROBE_ITEMS.find(x => x.id === id)?.name).filter(Boolean);
    if ($('wardrobeEquippedSummary')) {
      $('wardrobeEquippedSummary').textContent = eqNames.length ? eqNames.join(' · ') : 'Без одежды · нажмите на лису';
    }
    if ($('wardrobeFoxPreview')) {
      const curPose = _wardrobePoses[_wardrobePoseIdx % _wardrobePoses.length];
      $('wardrobeFoxPreview').innerHTML = `<div class="fox-sprite-wrap" id="wardrobeFoxWrap" data-pose="${curPose}" style="width:112px;height:94px;">${renderFoxSpriteHtml('wprev', curPose, ws.equipped, true)}</div>`;
    }

    const grid = $('wardrobeGrid');
    if (!grid) return;
    const filtered = FOX_WARDROBE_ITEMS.filter(it => _wardrobeSlotFilter === 'all' || it.slot === _wardrobeSlotFilter);
    grid.innerHTML = filtered.map(it => {
      const unlocked = ws.owned.includes(it.id);
      const isEq = ws.equipped[it.slot] === it.id;
      const rm = RARITY_META[it.rarity];
      if (!unlocked) {
        return `<div class="w-item-card locked" title="Секретный предмет — откройте сундук">
          <span class="w-rar-line"><span class="w-rar-dot" style="background:${rm.color};"></span>${rm.label}</span>
          <div class="w-item-thumb"><div class="w-item-mystery">?</div></div>
          <div class="w-item-name">Секретная вещь</div>
          <div class="w-item-slot">${SLOT_LABELS[it.slot]}</div>
        </div>`;
      }
      const miniEquip = { head: null, eyes: null, neck: null, aura: null, [it.slot]: it.id };
      return `<button type="button" class="w-item-card ${isEq ? 'equipped' : ''}" data-equip-item="${it.id}">
        ${isEq ? '<span class="w-item-eq-pill">Надето</span>' : ''}
        <span class="w-rar-line"><span class="w-rar-dot" style="background:${rm.color};"></span>${rm.label}</span>
        <div class="w-item-thumb">${renderFoxSpriteHtml('th_' + it.id, 'sit', miniEquip, true)}</div>
        <div class="w-item-name">${escapeHtml(it.name)}</div>
        <div class="w-item-slot">${SLOT_LABELS[it.slot]}</div>
      </button>`;
    }).join('');
    refreshLiveFoxVisuals();
  }

  function openFoxWardrobe() {
    if ($('chestRevealBox')) $('chestRevealBox').classList.add('hidden');
    renderWardrobeModal();
    if ($('foxWardrobeModal')) $('foxWardrobeModal').classList.add('open');
  }

  function rollMysteryItem(ws) {
    const r = Math.random() * 100;
    const rar = r < 5 ? 'legendary' : (r < 20 ? 'epic' : (r < 50 ? 'rare' : 'common'));
    const pool = FOX_WARDROBE_ITEMS.filter(x => x.rarity === rar);
    const unownedPool = pool.filter(x => !ws.owned.includes(x.id));
    const pickFrom = (unownedPool.length && Math.random() < 0.85) ? unownedPool : pool;
    return pickFrom[Math.floor(Math.random() * pickFrom.length)] || FOX_WARDROBE_ITEMS[0];
  }

  function runChestOpenAnimation() {
    const ws = loadWardrobeState();
    if (getAvailableChestsCount() <= 0) {
      showToast('Сундуки закончились — общайтесь с Fox AI, чтобы получать XP (+1 сундук каждые 25 XP)!');
      return;
    }
    const won = rollMysteryItem(ws);
    const isDuplicate = ws.owned.includes(won.id);
    ws.chestsOpened = (ws.chestsOpened || 0) + 1;
    if (isDuplicate) {
      ws.dust = (ws.dust || 0) + 15;
    } else {
      ws.owned.push(won.id);
    }
    saveWardrobeState(ws);
    _lastRevealedItemId = won.id;

    const box = $('chestRevealBox'), strip = $('chestRouletteStrip'), res = $('chestResultCard'), icon = $('chestIconBox');
    if (!box || !strip || !res) { renderWardrobeModal(); return; }
    box.classList.remove('hidden');
    res.classList.add('hidden');
    if (icon) icon.classList.add('shaking');
    haptic(15);

    strip.innerHTML = ['?', '✦', '?', '★', '?'].map((s, i) => `<div class="roulette-slot" data-rs="${i}">${s}</div>`).join('');
    const slots = Array.from(strip.querySelectorAll('.roulette-slot'));
    let step = 0;
    const spinTimer = setInterval(() => {
      slots.forEach((s, idx) => s.classList.toggle('lit', idx === step % slots.length));
      step++;
      if (step >= 12) {
        clearInterval(spinTimer);
        if (icon) icon.classList.remove('shaking');
        strip.innerHTML = '';
        const rm = RARITY_META[won.rarity];
        if ($('chestResultRarity')) {
          $('chestResultRarity').textContent = rm.label.toUpperCase();
          $('chestResultRarity').className = 'chest-result-rarity ' + rm.cls;
        }
        if ($('chestResultPreview')) {
          const prevEq = { head: null, eyes: null, neck: null, aura: null, [won.slot]: won.id };
          $('chestResultPreview').innerHTML = renderFoxSpriteHtml('rev_' + won.id, 'happy', prevEq, true);
        }
        if ($('chestResultName')) $('chestResultName').textContent = won.name;
        if ($('chestResultNote')) {
          $('chestResultNote').textContent = isDuplicate
            ? `Повторка! Начислено +15 звёздной пыли (${ws.dust}/45)`
            : `${won.desc} · Добавлено в гардероб!`;
        }
        res.classList.remove('hidden');
        haptic(25);
        renderWardrobeModal();
      }
    }, 85);
  }

  /* ==================== v16.0 INTERACTIVE WIDGET HELPERS ==================== */
  function getHexLuminance(hex) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const r = parseInt(h.slice(0, 2), 16) / 255;
    const g = parseInt(h.slice(2, 4), 16) / 255;
    const b = parseInt(h.slice(4, 6), 16) / 255;
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function renderFoxMapSvg(mapId) {
    const st = window.__foxMapStore && window.__foxMapStore.get(mapId);
    if (!st) return '';
    const pts = st.day === 'all' ? st.points : st.points.filter(p => String(p.day) === String(st.day));
    if (!pts.length) return '';
    const lats = pts.map(p => Number(p.lat) || 0), lngs = pts.map(p => Number(p.lng) || 0);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
    const spanLat = Math.max(0.01, maxLat - minLat), spanLng = Math.max(0.01, maxLng - minLng);
    const pad = 34, W = 440, H = 220;
    const coords = pts.map((p, i) => {
      const nx = pts.length === 1 ? 0.5 : (Number(p.lng) - minLng) / spanLng;
      const ny = pts.length === 1 ? 0.5 : 1 - (Number(p.lat) - minLat) / spanLat;
      const x = pad + nx * (W - pad * 2);
      const y = pad + ny * (H - pad * 2);
      return { x, y, p, i };
    });
    const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
    const grid = [44, 88, 132, 176].map(y => `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="rgba(148,163,184,0.1)" stroke-width="1"/>`).join('')
      + [88, 176, 264, 352].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="rgba(148,163,184,0.1)" stroke-width="1"/>`).join('');
    const pins = coords.map(c => `<g class="map-pin-g ${c.i === st.activeIdx ? 'active' : ''}" data-map-pin="${mapId}:${c.i}">
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="11" fill="#1d4ed8" stroke="#93c5fd" stroke-width="1.6"/>
      <text x="${c.x.toFixed(1)}" y="${(c.y + 3.8).toFixed(1)}" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">${c.i + 1}</text>
      <text x="${c.x.toFixed(1)}" y="${(c.y - 15).toFixed(1)}" text-anchor="middle" fill="#e2e8f0" font-size="9.5" font-weight="600">${escapeHtml(String(c.p.name).slice(0, 18))}</text>
    </g>`).join('');
    const vbW = W / (st.zoom || 1), vbH = H / (st.zoom || 1);
    const vbX = (W - vbW) / 2, vbY = (H - vbH) / 2;
    return `<svg class="map-svg" viewBox="${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}">${grid}<path d="${pathD}" fill="none" stroke="#60a5fa" stroke-width="2.4" stroke-dasharray="6 4" stroke-linecap="round"/>${pins}</svg>`;
  }

  function renderFoxKanbanHtml(kbId) {
    const st = window.__foxKanbanStore && window.__foxKanbanStore.get(kbId);
    if (!st) return '';
    return `<div class="kb-grid">${st.columns.map((c, ci) => `<div class="kb-col"><div class="kb-col-head"><span>${escapeHtml(c.title)}</span><span>${c.items.length}</span></div>${c.items.map((it, ii) => `<button type="button" class="kb-item" data-kb-move="${kbId}:${ci}:${ii}">${escapeHtml(it)}</button>`).join('')}</div>`).join('')}</div>`;
  }

  function formatMmSs(sec) {
    const m = Math.floor(sec / 60), s = Math.max(0, sec % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderFoxRecipeHtml(recId) {
    const st = window.__foxRecipeStore && window.__foxRecipeStore.get(recId);
    if (!st) return '';
    const multBtns = [1, 2, 4].map(m => `<button type="button" class="viz-pill ${st.mult === m ? 'active' : ''}" data-rec-mult="${recId}:${m}">×${m}</button>`).join('');
    const ingHtml = st.items.map((it, idx) => {
      const name = typeof it === 'string' ? it : (it.name || '');
      const qty = typeof it === 'object' && it.qty != null ? (Math.round(Number(it.qty) * st.mult * 10) / 10) : '';
      const unit = typeof it === 'object' && it.unit ? ' ' + it.unit : '';
      return `<li class="rec-ing-item" data-rec-check="${recId}:${idx}"><span>${escapeHtml(name)}</span><strong>${escapeHtml(String(qty))}${escapeHtml(unit)}</strong></li>`;
    }).join('');
    const stepsHtml = st.steps.length ? `<ol class="rec-steps">${st.steps.map(s => `<li>${escapeHtml(String(s))}</li>`).join('')}</ol>` : '';
    return `<div class="rec-bar"><div style="display:flex;gap:5px;align-items:center;"><span style="font-size:11.5px;color:var(--text-muted);">${st.kind === 'workout' ? 'Подходы:' : 'Порции:'}</span>${multBtns}</div><div class="rec-timer-box"><span class="rec-timer-val" id="recTime_${recId}">${formatMmSs(st.remSec)}</span><button type="button" class="code-btn primary" data-rec-timer="${recId}:toggle">${st.running ? 'Пауза' : 'Старт'}</button><button type="button" class="code-btn" data-rec-timer="${recId}:reset">↻</button></div></div>${ingHtml ? `<ul class="rec-ing-list">${ingHtml}</ul>` : ''}${stepsHtml}`;
  }

  /* ==================== v16.0 PURE CANVAS 3D VIEWER ENGINE ==================== */
  function build3dGeometry(shape) {
    const verts = [], edges = [];
    if (shape === 'pyramid') {
      verts.push([0, -1.2, 0], [-1, 0.9, -1], [1, 0.9, -1], [1, 0.9, 1], [-1, 0.9, 1]);
      edges.push([0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1]);
    } else if (shape === 'sphere') {
      const rings = 9, segs = 14;
      for (let i = 0; i <= rings; i++) {
        const phi = (i / rings) * Math.PI;
        for (let j = 0; j < segs; j++) {
          const th = (j / segs) * Math.PI * 2;
          verts.push([Math.sin(phi) * Math.cos(th) * 1.15, Math.cos(phi) * 1.15, Math.sin(phi) * Math.sin(th) * 1.15]);
        }
      }
      for (let i = 0; i < rings; i++) {
        for (let j = 0; j < segs; j++) {
          const a = i * segs + j, b = i * segs + ((j + 1) % segs), c = (i + 1) * segs + j;
          edges.push([a, b], [a, c]);
        }
      }
    } else if (shape === 'torus') {
      const R = 1.0, r = 0.38, uN = 18, vN = 10;
      for (let i = 0; i < uN; i++) {
        const u = (i / uN) * Math.PI * 2;
        for (let j = 0; j < vN; j++) {
          const v = (j / vN) * Math.PI * 2;
          verts.push([(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]);
        }
      }
      for (let i = 0; i < uN; i++) {
        for (let j = 0; j < vN; j++) {
          const a = i * vN + j, b = ((i + 1) % uN) * vN + j, c = i * vN + ((j + 1) % vN);
          edges.push([a, b], [a, c]);
        }
      }
    } else if (shape === 'dna') {
      const steps = 20;
      for (let i = 0; i < steps; i++) {
        const t = (i / steps) * Math.PI * 3.5, y = (i / steps - 0.5) * 2.3;
        verts.push([Math.cos(t) * 0.72, y, Math.sin(t) * 0.72]);
        verts.push([Math.cos(t + Math.PI) * 0.72, y, Math.sin(t + Math.PI) * 0.72]);
      }
      for (let i = 0; i < steps; i++) {
        edges.push([i * 2, i * 2 + 1]);
        if (i < steps - 1) { edges.push([i * 2, (i + 1) * 2], [i * 2 + 1, (i + 1) * 2 + 1]); }
      }
    } else if (shape === 'surface') {
      const n = 11;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const x = (i / (n - 1) - 0.5) * 2.4, z = (j / (n - 1) - 0.5) * 2.4;
          const y = Math.sin(x * 1.9) * Math.cos(z * 1.9) * 0.55;
          verts.push([x, -y, z]);
        }
      }
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const a = i * n + j;
          if (j < n - 1) edges.push([a, a + 1]);
          if (i < n - 1) edges.push([a, a + n]);
        }
      }
    } else {
      // Cube
      for (const x of [-0.9, 0.9]) for (const y of [-0.9, 0.9]) for (const z of [-0.9, 0.9]) verts.push([x, y, z]);
      edges.push([0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]);
    }
    return { verts, edges };
  }

  function init3dViewers() {
    if (!window.__fox3dStore) return;
    document.querySelectorAll('canvas.fox-3d-canvas[data-3d-id]').forEach(cv => {
      if (cv.dataset.bound3d) return;
      cv.dataset.bound3d = '1';
      const id = cv.dataset['3dId'];
      const st = window.__fox3dStore.get(id);
      if (!st) return;
      const ctx = cv.getContext('2d');
      let drag = false, lx = 0, ly = 0;

      const onDown = (x, y) => { drag = true; lx = x; ly = y; st.autoSpin = false; };
      const onMove = (x, y) => {
        if (!drag) return;
        st.rotY += (x - lx) * 0.012;
        st.rotX += (y - ly) * 0.012;
        lx = x; ly = y;
      };
      const onUp = () => { drag = false; };

      cv.addEventListener('pointerdown', e => { cv.setPointerCapture?.(e.pointerId); onDown(e.clientX, e.clientY); });
      cv.addEventListener('pointermove', e => onMove(e.clientX, e.clientY));
      cv.addEventListener('pointerup', onUp);
      cv.addEventListener('pointercancel', onUp);

      const draw = () => {
        if (!document.body.contains(cv)) return;
        if (st.autoSpin) st.rotY += 0.012;
        const W = cv.width, H = cv.height;
        ctx.clearRect(0, 0, W, H);
        const geo = build3dGeometry(st.shape);
        const cx = Math.cos(st.rotX), sx = Math.sin(st.rotX);
        const cy = Math.cos(st.rotY), sy = Math.sin(st.rotY);
        const proj = geo.verts.map(([x, y, z]) => {
          const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
          const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
          const scale = 215 / (3.6 + z2);
          return [W / 2 + x1 * scale, H / 2 + y2 * scale, z2];
        });
        ctx.strokeStyle = st.color || '#60a5fa';
        ctx.lineWidth = st.wireframe ? 1.2 : 1.8;
        ctx.beginPath();
        for (const [a, b] of geo.edges) {
          const pa = proj[a], pb = proj[b];
          if (!pa || !pb) continue;
          ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]);
        }
        ctx.stroke();
        if (!st.wireframe) {
          ctx.fillStyle = '#e0f2fe';
          for (const [px, py, pz] of proj) {
            const r = Math.max(1.4, 3.0 - pz * 0.5);
            ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
          }
        }
        st.raf = requestAnimationFrame(draw);
      };
      st.raf = requestAnimationFrame(draw);
    });
  }

  /* ==================== v16.0 BINDINGS (WARDROBE, WIDGETS, GESTURES, PROGRESS, TOD) ==================== */
  function syncTimeOfDayTint() {
    const h = new Date().getHours();
    const tod = (h >= 6 && h < 11) ? 'morning' : (h >= 11 && h < 18 ? 'day' : (h >= 18 && h < 23 ? 'evening' : 'night'));
    document.documentElement.setAttribute('data-tod', tod);
  }

  function bindV16Features() {
    syncTimeOfDayTint();
    setInterval(syncTimeOfDayTint, 900000);

    // 2px reading progress bar under topbar
    if (elChatScroll && $('chatReadProgress')) {
      const prog = $('chatReadProgress');
      const updateProg = () => {
        const max = elChatScroll.scrollHeight - elChatScroll.clientHeight;
        if (max <= 80) { prog.classList.remove('visible'); prog.style.width = '0%'; return; }
        const pct = Math.min(100, Math.max(0, (elChatScroll.scrollTop / max) * 100));
        prog.classList.add('visible');
        prog.style.width = pct.toFixed(1) + '%';
      };
      elChatScroll.addEventListener('scroll', updateProg, { passive: true });
    }

    // Native Gestures: Left-edge swipe to open drawer + Swipe-right on message bubble to quote
    let gStartX = 0, gStartY = 0, gTargetMsg = null, gEdgeDrawer = false;
    document.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      gStartX = e.touches[0].clientX;
      gStartY = e.touches[0].clientY;
      gEdgeDrawer = gStartX < 28 && !elDrawer.classList.contains('open');
      gTargetMsg = e.target.closest ? e.target.closest('.msg-wrapper') : null;
    }, { passive: true });
    document.addEventListener('touchend', e => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - gStartX;
      const dy = Math.abs(e.changedTouches[0].clientY - gStartY);
      if (dy > 48) { gTargetMsg = null; gEdgeDrawer = false; return; }
      if (gEdgeDrawer && dx > 62) {
        elDrawer.classList.add('open');
        elDrawerOverlay?.classList.add('open');
        haptic(10);
      } else if (gTargetMsg && dx > 64) {
        const txt = gTargetMsg.querySelector('.msg-body')?.textContent?.trim() || '';
        if (txt) {
          setQuote(txt);
          showToast('Цитата добавлена');
        }
      }
      gTargetMsg = null; gEdgeDrawer = false;
    }, { passive: true });

    // Wardrobe Modal Events
    if ($('btnOpenWardrobeSettings')) $('btnOpenWardrobeSettings').addEventListener('click', () => { closeAllModals?.(); openFoxWardrobe(); });
    if ($('btnOpenChest')) $('btnOpenChest').addEventListener('click', runChestOpenAnimation);
    if ($('btnCraftChest')) {
      $('btnCraftChest').addEventListener('click', () => {
        const ws = loadWardrobeState();
        if ((ws.dust || 0) < 45) return;
        ws.dust -= 45;
        ws.bonusChests = (ws.bonusChests || 0) + 1;
        saveWardrobeState(ws);
        renderWardrobeModal();
        showToast('Скрафчен +1 секретный сундук!');
      });
    }
    if ($('btnEquipReveal')) {
      $('btnEquipReveal').addEventListener('click', () => {
        if (!_lastRevealedItemId) return;
        const item = FOX_WARDROBE_ITEMS.find(x => x.id === _lastRevealedItemId);
        if (!item) return;
        const ws = loadWardrobeState();
        ws.equipped[item.slot] = item.id;
        saveWardrobeState(ws);
        if ($('chestRevealBox')) $('chestRevealBox').classList.add('hidden');
        renderWardrobeModal();
        window.__triggerFoxCelebrate?.();
        showToast(`Надето: ${item.name}`);
      });
    }
    if ($('btnCloseReveal')) $('btnCloseReveal').addEventListener('click', () => $('chestRevealBox')?.classList.add('hidden'));
    if ($('btnWardrobeUnequipAll')) {
      $('btnWardrobeUnequipAll').addEventListener('click', () => {
        const ws = loadWardrobeState();
        ws.equipped = { head: null, eyes: null, neck: null, aura: null };
        saveWardrobeState(ws);
        renderWardrobeModal();
        showToast('Одежда снята с лисы');
      });
    }
    const cycleWardrobePose = () => {
      _wardrobePoseIdx = (_wardrobePoseIdx + 1) % _wardrobePoses.length;
      const curPose = _wardrobePoses[_wardrobePoseIdx];
      const ws = loadWardrobeState();
      if ($('wardrobeFoxPreview')) {
        $('wardrobeFoxPreview').innerHTML = `<div class="fox-sprite-wrap" id="wardrobeFoxWrap" data-pose="${curPose}" style="width:112px;height:94px;">${renderFoxSpriteHtml('wprev', curPose, ws.equipped, true)}</div>`;
      }
      haptic(8);
    };
    if ($('btnWardrobePose')) $('btnWardrobePose').addEventListener('click', cycleWardrobePose);
    if ($('wardrobeFoxPreview')) $('wardrobeFoxPreview').addEventListener('click', cycleWardrobePose);
    if ($('wardrobeSlotTabs')) {
      $('wardrobeSlotTabs').addEventListener('click', e => {
        const btn = e.target.closest('[data-wslot]');
        if (!btn) return;
        _wardrobeSlotFilter = btn.dataset.wslot;
        $('wardrobeSlotTabs').querySelectorAll('[data-wslot]').forEach(b => b.classList.toggle('active', b === btn));
        renderWardrobeModal();
      });
    }
    if ($('wardrobeGrid')) {
      $('wardrobeGrid').addEventListener('click', e => {
        const btn = e.target.closest('[data-equip-item]');
        if (!btn) return;
        const id = btn.dataset.equipItem;
        const item = FOX_WARDROBE_ITEMS.find(x => x.id === id);
        if (!item) return;
        const ws = loadWardrobeState();
        if (!ws.owned.includes(id)) return;
        ws.equipped[item.slot] = ws.equipped[item.slot] === id ? null : id;
        saveWardrobeState(ws);
        _wardrobePoseIdx = 1; // happy pose
        renderWardrobeModal();
        window.__triggerFoxCelebrate?.();
        showToast(ws.equipped[item.slot] ? `Надето: ${item.name}` : `Снято: ${item.name}`);
      });
    }

    // Delegated clicks for all 8 interactive answer widgets
    elChatContainer.addEventListener('click', e => {
      // 1. Mindmap
      const mmRow = e.target.closest('[data-mm-toggle]');
      if (mmRow) { mmRow.closest('.mm-node')?.classList.toggle('collapsed'); return; }
      const mmAll = e.target.closest('[data-mm-all]');
      if (mmAll) {
        const nodes = mmAll.closest('.v16-card')?.querySelectorAll('.mm-node');
        if (nodes && nodes.length) {
          const anyCollapsed = Array.from(nodes).some(n => n.classList.contains('collapsed'));
          nodes.forEach((n, idx) => { if (idx > 0) n.classList.toggle('collapsed', !anyCollapsed); });
        }
        return;
      }
      // 2. Map pins, days, zoom
      const mPin = e.target.closest('[data-map-pin]');
      if (mPin) {
        const [mid, idxStr] = mPin.dataset.mapPin.split(':');
        const st = window.__foxMapStore?.get(mid);
        if (st) {
          const pts = st.day === 'all' ? st.points : st.points.filter(p => String(p.day) === String(st.day));
          const i = Number(idxStr) || 0;
          st.activeIdx = i;
          if ($('mapStage_' + mid)) $('mapStage_' + mid).innerHTML = renderFoxMapSvg(mid);
          if ($('mapInfo_' + mid) && pts[i]) $('mapInfo_' + mid).innerHTML = `<strong>${i + 1}. ${escapeHtml(pts[i].name)}</strong>${pts[i].note ? ' — ' + escapeHtml(pts[i].note) : ''}`;
        }
        return;
      }
      const mDay = e.target.closest('[data-map-day]');
      if (mDay) {
        const [mid, d] = mDay.dataset.mapDay.split(':');
        const st = window.__foxMapStore?.get(mid);
        if (st) {
          st.day = d; st.activeIdx = 0;
          mDay.parentElement?.querySelectorAll('[data-map-day]').forEach(b => b.classList.toggle('active', b === mDay));
          if ($('mapStage_' + mid)) $('mapStage_' + mid).innerHTML = renderFoxMapSvg(mid);
        }
        return;
      }
      const mZoom = e.target.closest('[data-map-zoom]');
      if (mZoom) {
        const [mid, dir] = mZoom.dataset.mapZoom.split(':');
        const st = window.__foxMapStore?.get(mid);
        if (st) {
          st.zoom = Math.min(2.4, Math.max(0.8, (st.zoom || 1) + (Number(dir) > 0 ? 0.3 : -0.3)));
          if ($('mapStage_' + mid)) $('mapStage_' + mid).innerHTML = renderFoxMapSvg(mid);
        }
        return;
      }
      // 3. Kanban move card to next column
      const kbBtn = e.target.closest('[data-kb-move]');
      if (kbBtn) {
        const [kbid, ciStr, iiStr] = kbBtn.dataset.kbMove.split(':');
        const st = window.__foxKanbanStore?.get(kbid);
        if (st) {
          const ci = Number(ciStr), ii = Number(iiStr);
          const item = st.columns[ci]?.items.splice(ii, 1)[0];
          if (item !== undefined) {
            const nextCi = (ci + 1) % st.columns.length;
            st.columns[nextCi].items.push(item);
            if ($('kbGrid_' + kbid)) $('kbGrid_' + kbid).innerHTML = renderFoxKanbanHtml(kbid);
            haptic(8);
          }
        }
        return;
      }
      // 4. Palette copy HEX
      const palBtn = e.target.closest('[data-copy-hex]');
      if (palBtn) {
        const hex = palBtn.dataset.copyHex;
        navigator.clipboard?.writeText(hex).catch(() => {});
        showToast(`Цвет ${hex} скопирован`);
        haptic(8);
        return;
      }
      // 5. Recipe / Workout multiplier, check, timer
      const rMult = e.target.closest('[data-rec-mult]');
      if (rMult) {
        const [rid, m] = rMult.dataset.recMult.split(':');
        const st = window.__foxRecipeStore?.get(rid);
        if (st) { st.mult = Number(m) || 1; if ($('recBody_' + rid)) $('recBody_' + rid).innerHTML = renderFoxRecipeHtml(rid); }
        return;
      }
      const rChk = e.target.closest('[data-rec-check]');
      if (rChk) { rChk.classList.toggle('done'); haptic(6); return; }
      const rTmr = e.target.closest('[data-rec-timer]');
      if (rTmr) {
        const [rid, act] = rTmr.dataset.recTimer.split(':');
        const st = window.__foxRecipeStore?.get(rid);
        if (!st) return;
        if (act === 'reset') {
          if (st.timerId) { clearInterval(st.timerId); st.timerId = null; }
          st.running = false; st.remSec = st.baseSec;
          if ($('recBody_' + rid)) $('recBody_' + rid).innerHTML = renderFoxRecipeHtml(rid);
        } else if (st.running) {
          if (st.timerId) { clearInterval(st.timerId); st.timerId = null; }
          st.running = false;
          if ($('recBody_' + rid)) $('recBody_' + rid).innerHTML = renderFoxRecipeHtml(rid);
        } else {
          st.running = true;
          if ($('recBody_' + rid)) $('recBody_' + rid).innerHTML = renderFoxRecipeHtml(rid);
          st.timerId = setInterval(() => {
            st.remSec = Math.max(0, st.remSec - 1);
            const tv = $('recTime_' + rid);
            if (tv) tv.textContent = formatMmSs(st.remSec);
            if (st.remSec <= 0) {
              clearInterval(st.timerId); st.timerId = null; st.running = false;
              showToast('Таймер завершён!'); haptic(25);
              if ($('recBody_' + rid)) $('recBody_' + rid).innerHTML = renderFoxRecipeHtml(rid);
            }
          }, 1000);
        }
        return;
      }
      // 8. 3D Canvas shape / spin / wireframe
      const d3Sh = e.target.closest('[data-3d-shape]');
      if (d3Sh) {
        const [did, sh] = d3Sh.dataset['3dShape'].split(':');
        const st = window.__fox3dStore?.get(did);
        if (st) {
          st.shape = sh;
          d3Sh.parentElement?.querySelectorAll('[data-3d-shape]').forEach(b => b.classList.toggle('active', b === d3Sh));
        }
        return;
      }
      const d3Sp = e.target.closest('[data-3d-spin]');
      if (d3Sp) {
        const st = window.__fox3dStore?.get(d3Sp.dataset['3dSpin']);
        if (st) { st.autoSpin = !st.autoSpin; d3Sp.textContent = st.autoSpin ? 'Пауза' : 'Вращать'; }
        return;
      }
      const d3Wr = e.target.closest('[data-3d-wire]');
      if (d3Wr) {
        const st = window.__fox3dStore?.get(d3Wr.dataset['3dWire']);
        if (st) { st.wireframe = !st.wireframe; }
        return;
      }
    });

    // Observe DOM for newly rendered 3D canvases so they start spinning immediately
    const obs3d = new MutationObserver(() => init3dViewers());
    obs3d.observe(elChatContainer, { childList: true, subtree: true });
    init3dViewers();
    refreshLiveFoxVisuals();
  }

  /* ==================== REAL ASYNC INIT (ZERO ARTIFICIAL DELAY, SECTION 7.4) ==================== */
  async function bootstrap() {
    applyTheme(state.theme);
    applySettings();
    await initStorage();
    initPwa();
    bindEvents();
    bindV8VisualEvents();
    bindCloudSyncEvents();
    bindV11VisualEvents();
    bindV12Features();
    bindV13Features();
    bindV15Features();
    bindV16Features();
    renderAll();
    updateFoxMood();
    updateDeckBadge();
    restoreCurrentDraft();
    await initYandexAuth();
    window.__foxAppReady = true;
    elSplash.classList.add('hidden');
  }

  bootstrap();


  /* ==================== v17.0.1 PACK 1 (POLISHED) + FIRST-VISIT TELEGRAM PROMO ==================== */
  (function initV17Polished() {
    const QUEST_LS_KEY = 'fox_ai_weekly_quests_v17';
    const TG_PROMO_KEY = 'fox_ai_tg_promo_dismissed_v1';
    const QUEST_DEFS = [
      { id: 'feynman', title: 'Учи лису (Фейнман)', desc: 'Объясни лисе любую тему своими словами', target: 1 },
      { id: 'memory', title: 'Умная память', desc: 'Сохрани факт или временную заметку в память', target: 1 },
      { id: 'action', title: 'Живое действие', desc: 'Используй умную кнопку под ответом или уточнение', target: 1 }
    ];

    /* ---------- 1. First-visit Telegram Channel Mini Popup ---------- */
    (function initTgPromo() {
      const card = $('tgPromoCard');
      const closeBtn = $('btnCloseTgPromo');
      const openLink = $('btnOpenTgPromo');
      if (!card) return;
      let dismissed = false;
      try { dismissed = localStorage.getItem(TG_PROMO_KEY) === '1'; } catch (_) {}
      if (dismissed) return;

      function dismissForever() {
        try { localStorage.setItem(TG_PROMO_KEY, '1'); } catch (_) {}
        card.classList.remove('is-open');
        card.setAttribute('aria-hidden', 'true');
        setTimeout(() => { card.style.display = 'none'; }, 280);
      }

      if (closeBtn) closeBtn.addEventListener('click', dismissForever);
      if (openLink) openLink.addEventListener('click', dismissForever);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && card.classList.contains('is-open')) dismissForever();
      });

      let tgShownThisSession = false;
      window.__foxMaybeShowTgPromo = function () {
        if (tgShownThisSession || !window.__foxAuthUser) return;
        let already = false;
        try { already = localStorage.getItem(TG_PROMO_KEY) === '1'; } catch (_) {}
        if (already) return;
        tgShownThisSession = true;
        setTimeout(() => {
          if (!window.__foxAuthUser) return;
          try { if (localStorage.getItem(TG_PROMO_KEY) === '1') return; } catch (_) {}
          card.style.display = 'block';
          requestAnimationFrame(() => {
            card.classList.add('is-open');
            card.setAttribute('aria-hidden', 'false');
            if (window.FoxMotion && typeof window.FoxMotion.motionSpring === 'function') {
              window.FoxMotion.motionSpring(card, { opacity: [0, 1], y: [20, 0], scale: [0.96, 1] }, { stiffness: 420, damping: 28 });
            }
          });
        }, 900);
      };
      if (window.__foxAuthUser) window.__foxMaybeShowTgPromo();
    })();

    /* ---------- 2. Memory Enter-key submit ---------- */
    const memInp = $('newMemoryInput');
    if (memInp) {
      memInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          const btn = $('btnAddMemory');
          if (btn) btn.click();
        }
      });
    }

    /* ---------- 3. Weekly Fox Quests ---------- */
    function getWeekKey() {
      const d = new Date();
      const jan1 = new Date(d.getFullYear(), 0, 1);
      const week = Math.ceil((((d - jan1) / 86400000) + jan1.getDay() + 1) / 7);
      return `${d.getFullYear()}-W${week}`;
    }

    function loadQuests() {
      const wk = getWeekKey();
      let q = lsGet(QUEST_LS_KEY, null);
      if (!q || q.week !== wk) {
        q = { week: wk, progress: { feynman: 0, memory: 0, action: 0 }, claimed: {} };
        lsSet(QUEST_LS_KEY, q);
      }
      return q;
    }

    function saveQuests(q) {
      lsSet(QUEST_LS_KEY, q);
    }

    function renderQuests() {
      const listEl = $('wardrobeQuestsList');
      const progEl = $('wardrobeQuestsProgress');
      if (!listEl) return;
      const q = loadQuests();
      let doneCount = 0;
      listEl.innerHTML = QUEST_DEFS.map(def => {
        const cur = Math.min(def.target, Number(q.progress[def.id] || 0));
        const isDone = cur >= def.target;
        const isClaimed = !!q.claimed[def.id];
        if (isDone) doneCount++;
        const actionHtml = isClaimed
          ? '<span class="wq-badge wq-claimed">Получено</span>'
          : isDone
            ? `<button type="button" class="wq-claim-btn" data-claim-quest="${def.id}">+1 сундук</button>`
            : `<span class="wq-badge">${cur} / ${def.target}</span>`;
        return `<div class="wq-row${isDone ? ' is-done' : ''}"><div class="wq-info"><div class="wq-title">${escapeHtml(def.title)}</div><div class="wq-desc">${escapeHtml(def.desc)}</div></div>${actionHtml}</div>`;
      }).join('');
      if (progEl) progEl.textContent = `${doneCount} / ${QUEST_DEFS.length}`;
    }

    window.__foxTrackQuest = function (questId) {
      if (!questId) return;
      const q = loadQuests();
      const def = QUEST_DEFS.find(d => d.id === questId);
      if (!def) return;
      const prev = Number(q.progress[questId] || 0);
      if (prev >= def.target) return;
      q.progress[questId] = prev + 1;
      saveQuests(q);
      renderQuests();
      if (q.progress[questId] >= def.target) {
        showToast(`Квест выполнен: «${def.title}» — забери сундук в гардеробе!`);
      }
    };

    document.addEventListener('click', (e) => {
      const claimBtn = e.target && e.target.closest ? e.target.closest('[data-claim-quest]') : null;
      if (!claimBtn) return;
      const qid = claimBtn.dataset.claimQuest;
      const q = loadQuests();
      const def = QUEST_DEFS.find(d => d.id === qid);
      if (!def || (q.progress[qid] || 0) < def.target || q.claimed[qid]) return;
      q.claimed[qid] = true;
      saveQuests(q);
      const ws = loadWardrobeState();
      ws.bonusChests = (Number(ws.bonusChests) || 0) + 1;
      saveWardrobeState(ws);
      renderQuests();
      if (typeof renderWardrobeModal === 'function') renderWardrobeModal();
      if (typeof updateWardrobeBadges === 'function') updateWardrobeBadges();
      if (window.FoxMotion && typeof window.FoxMotion.burstParticles === 'function') {
        window.FoxMotion.burstParticles(claimBtn, { count: 16 });
      }
      showToast('+1 секретный сундук за квест!');
    });

    const wModal = $('foxWardrobeModal');
    if (wModal) {
      const obs = new MutationObserver(() => {
        if (wModal.classList.contains('open') || wModal.classList.contains('active') || wModal.classList.contains('show')) {
          renderQuests();
        }
      });
      obs.observe(wModal, { attributes: true, attributeFilter: ['class'] });
    }
    renderQuests();

    /* ---------- 4. Teach the Fox (Feynman Mode) ---------- */
    const btnTeachFox = $('btnTeachFoxStart');
    if (btnTeachFox) {
      btnTeachFox.addEventListener('click', () => {
        if (typeof closeModal === 'function') closeModal('foxWardrobeModal');
        const inp = $('composerInput');
        if (!inp) return;
        inp.value = '[Режим Фейнмана: Учи лису] Хочу объяснить тебе тему: ';
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        showToast('Допиши тему и объясни её лисе своими словами');
      });
    }

    // Track Feynman quest honestly when the user actually sends a Feynman message
    const sendBtnRef = $('btnSend');
    const compRef = $('composerInput');
    function checkFeynmanOnSend() {
      if (compRef && compRef.value && compRef.value.includes('[Режим Фейнмана:')) {
        window.__foxTrackQuest('feynman');
      }
    }
    if (sendBtnRef) sendBtnRef.addEventListener('click', checkFeynmanOnSend, true);
    if (compRef) {
      compRef.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) checkFeynmanOnSend();
      }, true);
    }

    /* ---------- 5. Smart Clarifier Cards (with Enter + submit lock) ---------- */
    function submitClarifyCard(card) {
      if (!card || card.classList.contains('is-submitted')) return;
      const parts = [];
      card.querySelectorAll('.clarify-q').forEach(qBox => {
        const sel = qBox.querySelector('.clarify-chip.is-selected');
        if (sel) parts.push(`${qBox.dataset.clarifyLabel}: ${sel.dataset.clarifyVal}`);
      });
      const customInp = card.querySelector('.clarify-custom-input');
      const customVal = customInp ? customInp.value.trim() : '';
      if (customVal) parts.push(customVal);
      if (!parts.length) {
        showToast('Выбери хотя бы один вариант или впиши уточнение');
        return;
      }
      card.classList.add('is-submitted');
      const btn = card.querySelector('.clarify-submit-btn');
      if (btn) { btn.disabled = true; btn.textContent = 'Отправлено ✓'; }
      if (customInp) customInp.disabled = true;
      window.__foxTrackQuest('action');
      const inp = $('composerInput');
      const sendBtn = $('btnSend');
      if (inp) {
        inp.value = 'Уточнения: ' + parts.join('; ') + '. Теперь дай точный ответ.';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        setTimeout(() => { if (sendBtn && !sendBtn.disabled) sendBtn.click(); }, 30);
      }
    }

    document.addEventListener('click', (e) => {
      const chip = e.target && e.target.closest ? e.target.closest('.clarify-chip') : null;
      if (chip) {
        const card = chip.closest('.fox-clarify-card');
        if (card && card.classList.contains('is-submitted')) return;
        const qBox = chip.closest('.clarify-q');
        if (qBox) {
          qBox.querySelectorAll('.clarify-chip.is-selected').forEach(c => c.classList.remove('is-selected'));
          chip.classList.add('is-selected');
        }
        return;
      }
      const submitBtn = e.target && e.target.closest ? e.target.closest('.clarify-submit-btn') : null;
      if (submitBtn) submitClarifyCard(submitBtn.closest('.fox-clarify-card'));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target && e.target.classList && e.target.classList.contains('clarify-custom-input')) {
        e.preventDefault();
        submitClarifyCard(e.target.closest('.fox-clarify-card'));
      }
    });

    /* ---------- 6. One-Tap Extract Actions + Feynman Clarity Bar ---------- */
    const RU_MONTHS = {
      'январ': 1, 'феврал': 2, 'март': 3, 'апрел': 4, 'ма': 5, 'июн': 6,
      'июл': 7, 'август': 8, 'сентябр': 9, 'октябр': 10, 'ноябр': 11, 'декабр': 12
    };

    function downloadTextFile(filename, content, mime) {
      const blob = new Blob([content], { type: mime || 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    function escapeIcsText(str) {
      return String(str || '')
        .replace(/\\/g, '\\\\')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,')
        .replace(/\r?\n/g, '\\n');
    }

    function extractDateForIcs(text) {
      const iso = text.match(/\b(202[5-9])-(\d{2})-(\d{2})\b/);
      if (iso) return { y: Number(iso[1]), m: Number(iso[2]), d: Number(iso[3]) };
      const ru = text.match(/\b(\d{1,2})\.(\d{2})\.(202[5-9])\b/);
      if (ru) return { y: Number(ru[3]), m: Number(ru[2]), d: Number(ru[1]) };
      const ruWord = text.match(/(?:^|[^\d])(\d{1,2})\s+(январ[яь]|феврал[яь]|март[а]?|апрел[яь]|ма[яй]|июн[яь]|июл[яь]|август[а]?|сентябр[яь]|октябр[яь]|ноябр[яь]|декабр[яь])(?![а-яёa-z0-9])/i);
      if (ruWord) {
        const day = Number(ruWord[1]);
        const word = ruWord[2].toLowerCase();
        const key = Object.keys(RU_MONTHS).find(k => word.startsWith(k));
        if (key && day >= 1 && day <= 31) {
          const now = new Date();
          let year = now.getFullYear();
          const m = RU_MONTHS[key];
          if (m < now.getMonth() + 1) year += 1;
          return { y: year, m, d: day };
        }
      }
      if (/послезавтра/i.test(text)) {
        const t = new Date(Date.now() + 2 * 86400000);
        return { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
      }
      if (/завтра/i.test(text)) {
        const t = new Date(Date.now() + 86400000);
        return { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
      }
      if (/сегодня\s+в\s+\d/i.test(text)) {
        const t = new Date();
        return { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
      }
      return null;
    }

    function buildIcsFromText(text) {
      const dt = extractDateForIcs(text) || (() => {
        const t = new Date(Date.now() + 86400000);
        return { y: t.getFullYear(), m: t.getMonth() + 1, d: t.getDate() };
      })();
      const tm = text.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);
      const hh = tm ? Number(tm[1]) : 10;
      const mm = tm ? Number(tm[2]) : 0;
      const pad = n => String(n).padStart(2, '0');
      const start = `${dt.y}${pad(dt.m)}${pad(dt.d)}T${pad(hh)}${pad(mm)}00`;
      const end = `${dt.y}${pad(dt.m)}${pad(dt.d)}T${pad(Math.min(23, hh + 1))}${pad(mm)}00`;
      const firstLine = (text.split('\n').find(l => l.trim().length > 3) || 'Событие Fox AI').replace(/[#*_`]/g, '').trim().slice(0, 80);
      return [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Fox AI//One-Tap Calendar//RU',
        'BEGIN:VEVENT',
        `UID:foxai-${Date.now()}@foxai`,
        `DTSTAMP:${start}`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${escapeIcsText(firstLine)}`,
        `DESCRIPTION:${escapeIcsText(text.slice(0, 600))}`,
        'END:VEVENT',
        'END:VCALENDAR'
      ].join('\r\n');
    }

    function enhanceAssistantFooters() {
      const container = $('chatContainer');
      if (!container) return;
      container.querySelectorAll('.msg-footer').forEach(footer => {
        if (footer.dataset.v17Enhanced) return;
        // Assistant footers always contain [data-regen-msg]; user footers do not
        if (!footer.querySelector('[data-regen-msg]')) {
          footer.dataset.v17Enhanced = '1';
          return;
        }
        const msgEl = footer.closest('.msg, .msg-row, .message');
        if (!msgEl) return;
        const bodyEl = msgEl.querySelector('.md-body, .msg-body, .msg-content, .bubble');
        if (!bodyEl) return;
        // Skip clarifier-only cards
        if (bodyEl.querySelector('.fox-clarify-card')) {
          footer.dataset.v17Enhanced = '1';
          return;
        }
        const rawText = (bodyEl.innerText || '').trim();
        if (rawText.length < 30) {
          footer.dataset.v17Enhanced = '1';
          return;
        }

        // Render Feynman Clarity meter if present in response
        const clarityMatch = rawText.match(/Ясность объяснения:\s*(\d{1,3})\s*%/i);
        if (clarityMatch && !bodyEl.querySelector('.feynman-clarity-bar')) {
          const pct = Math.max(0, Math.min(100, Number(clarityMatch[1])));
          const bar = document.createElement('div');
          bar.className = 'feynman-clarity-bar';
          bar.innerHTML = `<div class="feynman-clarity-head"><span>Понимание лисы</span><strong>${pct}%</strong></div><div class="feynman-clarity-track"><div class="feynman-clarity-fill" style="width:${pct}%"></div></div>`;
          bodyEl.appendChild(bar);
        }

        const actions = [];
        if (extractDateForIcs(rawText) || /\b([01]?\d|2[0-3]):[0-5]\d\b/.test(rawText)) {
          actions.push({ type: 'ics', label: 'В календарь (.ics)' });
        }
        const listItems = bodyEl.querySelectorAll('li');
        if (listItems.length >= 3) {
          actions.push({ type: 'checklist', label: 'Копировать чеклист' });
        }
        const tbl = bodyEl.querySelector('table');
        if (tbl && tbl.querySelectorAll('tr').length >= 2) {
          actions.push({ type: 'csv', label: 'Таблица (.csv)' });
        }

        footer.dataset.v17Enhanced = '1';
        if (!actions.length) return;

        const wrap = document.createElement('div');
        wrap.className = 'smart-extract-bar';
        actions.slice(0, 2).forEach(act => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'smart-extract-chip';
          btn.textContent = act.label;
          btn.addEventListener('click', () => {
            window.__foxTrackQuest('action');
            if (act.type === 'ics') {
              downloadTextFile('fox-ai-event.ics', buildIcsFromText(rawText), 'text/calendar;charset=utf-8');
              showToast('Событие .ics скачано');
            } else if (act.type === 'checklist') {
              const md = Array.from(listItems).map(li => `- [ ] ${li.innerText.trim()}`).join('\n');
              if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(md).then(() => showToast('Чеклист скопирован в буфер')).catch(() => {
                  downloadTextFile('fox-ai-checklist.md', md, 'text/markdown;charset=utf-8');
                  showToast('Чеклист .md скачан');
                });
              } else {
                downloadTextFile('fox-ai-checklist.md', md, 'text/markdown;charset=utf-8');
                showToast('Чеклист .md скачан');
              }
            } else if (act.type === 'csv' && tbl) {
              const rows = Array.from(tbl.querySelectorAll('tr')).map(tr =>
                Array.from(tr.querySelectorAll('th,td')).map(td => `"${td.innerText.replace(/"/g, '""').trim()}"`).join(',')
              ).join('\n');
              downloadTextFile('fox-ai-table.csv', '\uFEFF' + rows, 'text/csv;charset=utf-8');
              showToast('Таблица .csv скачана');
            }
          });
          wrap.appendChild(btn);
        });
        footer.appendChild(wrap);
      });
    }

    const chatEl = $('chatContainer');
    if (chatEl) {
      let enhTimer = null;
      const eObs = new MutationObserver(() => {
        clearTimeout(enhTimer);
        enhTimer = setTimeout(enhanceAssistantFooters, 140);
      });
      eObs.observe(chatEl, { childList: true, subtree: true });
      setTimeout(enhanceAssistantFooters, 250);
    }
  })();



  /* ==================== v17.2: TRUTH HEATMAP, PASTE-TO-ACTION, DECISION MATRIX, IDE VISUAL FIXER & OFFLINE VAULT ==================== */
  (function initV172UniqueFeatures() {
    const VAULT_LS_KEY = 'fox_ai_offline_vault_v1';

    /* ---------- 1. Weighted Decision Matrix live recalculation ---------- */
    function renderDecisionCard(dmId) {
      const store = window.__foxDecisionStore;
      if (!store || !store.has(dmId)) return;
      const data = store.get(dmId);
      const resBox = document.querySelector(`[data-dm-results="${CSS.escape(dmId)}"]`);
      if (!resBox) return;

      const sumW = data.criteria.reduce((s, c) => s + (Number(c.weight) || 0), 0);
      const useEqual = sumW <= 0;
      const totalW = useEqual ? Math.max(1, data.criteria.length) : sumW;
      const ranked = data.options.map(opt => {
        let weighted = 0;
        for (const c of data.criteria) {
          const ps = parseFloat(String(opt.scores[c.id] != null ? opt.scores[c.id] : 5));
          const clamped = Number.isFinite(ps) ? Math.max(0, Math.min(10, ps)) : 5;
          weighted += clamped * (useEqual ? 1 : (Number(c.weight) || 0));
        }
        const pct = Math.round((weighted / (totalW * 10)) * 100);
        return { name: opt.name, note: opt.note, pct };
      }).sort((a, b) => b.pct - a.pct);

      resBox.innerHTML = ranked.map((r, i) => `
        <div class="dm-opt-row${i === 0 ? ' is-winner' : ''}">
          <div class="dm-opt-top">
            <span class="dm-opt-name">${i === 0 ? '<span class="dm-rank-badge">#1</span> ' : `<span class="dm-rank-num">#${i + 1}</span> `}${escapeHtml(r.name)}</span>
            <strong class="dm-opt-score">${r.pct} / 100</strong>
          </div>
          <div class="dm-bar-track"><div class="dm-bar-fill" style="width:${r.pct}%"></div></div>
          ${r.note ? `<div class="dm-opt-note">${escapeHtml(r.note)}</div>` : ''}
        </div>
      `).join('');
    }

    /* ---------- v17.3: 3D Interactive Flashcards + Offline Vault Bridge ---------- */
    function renderFlashcardDeck(fcId) {
      const store = window.__foxFlashcardStore;
      if (!store || !store.has(fcId)) return;
      const deck = store.get(fcId);
      const stage = document.querySelector(`[data-fc-stage="${CSS.escape(fcId)}"]`);
      const prog = document.querySelector(`[data-fc-prog="${CSS.escape(fcId)}"]`);
      if (!stage) return;

      const total = deck.cards.length;
      const knownCount = deck.known.size;
      if (prog) prog.style.width = Math.round((knownCount / Math.max(1, total)) * 100) + '%';

      if (deck.pos >= deck.queue.length) {
        const hardCount = deck.hard.size;
        stage.innerHTML = `
          <div class="fc-done">
            <div class="fc-done-title">Колода пройдена: ${knownCount} из ${total}</div>
            <div class="fc-done-sub">${hardCount > 0 ? `Сложных карточек на повтор: ${hardCount}` : 'Отлично! Все карточки отмечены как изученные.'}</div>
            <div class="fc-done-btns">
              ${hardCount > 0 ? `<button type="button" class="fc-act-btn is-primary" data-fc-act="retry-hard" data-fc-id="${fcId}">Повторить сложные (${hardCount})</button>` : ''}
              <button type="button" class="fc-act-btn" data-fc-act="restart" data-fc-id="${fcId}">Пройти заново</button>
            </div>
          </div>`;
        return;
      }

      const cardIdx = deck.queue[deck.pos];
      const card = deck.cards[cardIdx];
      stage.innerHTML = `
        <div class="fc-counter">Карточка ${deck.pos + 1} из ${deck.queue.length} · Изучено ${knownCount}/${total}</div>
        <div class="fc-scene" data-fc-flip="${fcId}" tabindex="0" role="button" aria-label="Перевернуть карточку">
          <div class="fc-inner${deck.flipped ? ' is-flipped' : ''}">
            <div class="fc-face fc-front">
              <div class="fc-side-tag">Вопрос · нажми, чтобы перевернуть</div>
              <div class="fc-text">${escapeHtml(card.front)}</div>
              ${card.hint ? `<div class="fc-hint">${deck.showHint ? escapeHtml(card.hint) : '<button type="button" class="fc-hint-btn" data-fc-act="hint" data-fc-id="' + fcId + '">Показать подсказку</button>'}</div>` : ''}
            </div>
            <div class="fc-face fc-back">
              <div class="fc-side-tag">Ответ</div>
              <div class="fc-text">${escapeHtml(card.back)}</div>
            </div>
          </div>
        </div>
        <div class="fc-controls">
          <button type="button" class="fc-act-btn is-hard" data-fc-act="hard" data-fc-id="${fcId}">Повторить</button>
          <button type="button" class="fc-act-btn is-known" data-fc-act="known" data-fc-id="${fcId}">Знаю ✓</button>
        </div>`;
    }

    function hydrateAllFlashcards() {
      document.querySelectorAll('[data-fc-card]').forEach(el => {
        if (!el.dataset.fcHydrated) {
          el.dataset.fcHydrated = '1';
          renderFlashcardDeck(el.dataset.fcCard);
        }
      });
    }

    document.addEventListener('click', (e) => {
      const vaultBtn = e.target.closest('[data-fc-vault]');
      if (vaultBtn) {
        const fcId = vaultBtn.dataset.fcVault;
        const deck = window.__foxFlashcardStore && window.__foxFlashcardStore.get(fcId);
        if (deck) {
          const text = `Флеш-карточки: ${deck.title}\n\n` + deck.cards.map((c, i) => `${i + 1}. Вопрос: ${c.front}\nОтвет: ${c.back}${c.hint ? '\nПодсказка: ' + c.hint : ''}`).join('\n\n');
          addToVault(text);
        }
        return;
      }
      const actBtn = e.target.closest('[data-fc-act]');
      if (actBtn) {
        e.stopPropagation();
        const fcId = actBtn.dataset.fcId;
        const act = actBtn.dataset.fcAct;
        const deck = window.__foxFlashcardStore && window.__foxFlashcardStore.get(fcId);
        if (!deck) return;
        if (act === 'hint') { deck.showHint = true; renderFlashcardDeck(fcId); return; }
        if (act === 'known' || act === 'hard') {
          const cardIdx = deck.queue[deck.pos];
          if (act === 'known') { deck.known.add(cardIdx); deck.hard.delete(cardIdx); }
          else { deck.hard.add(cardIdx); deck.known.delete(cardIdx); }
          deck.pos++;
          deck.flipped = false;
          deck.showHint = false;
          renderFlashcardDeck(fcId);
          return;
        }
        if (act === 'retry-hard') {
          deck.queue = Array.from(deck.hard);
          deck.pos = 0; deck.flipped = false; deck.showHint = false;
          renderFlashcardDeck(fcId);
          return;
        }
        if (act === 'restart') {
          deck.queue = deck.cards.map((_, i) => i);
          deck.known.clear(); deck.hard.clear();
          deck.pos = 0; deck.flipped = false; deck.showHint = false;
          renderFlashcardDeck(fcId);
          return;
        }
      }
      const scene = e.target.closest('[data-fc-flip]');
      if (scene) {
        const fcId = scene.dataset.fcFlip;
        const deck = window.__foxFlashcardStore && window.__foxFlashcardStore.get(fcId);
        if (!deck) return;
        deck.flipped = !deck.flipped;
        const inner = scene.querySelector('.fc-inner');
        if (inner) inner.classList.toggle('is-flipped', deck.flipped);
      }
    });

    function hydrateAllDecisionCards() {
      document.querySelectorAll('[data-dm-card]').forEach(el => {
        if (!el.dataset.dmHydrated) {
          el.dataset.dmHydrated = '1';
          renderDecisionCard(el.dataset.dmCard);
        }
      });
    }

    document.addEventListener('input', (e) => {
      const rng = e.target && e.target.classList && e.target.classList.contains('dm-range') ? e.target : null;
      if (!rng) return;
      const dmId = rng.dataset.dmId;
      const cid = rng.dataset.dmCrit;
      const val = Number(rng.value) || 0;
      const store = window.__foxDecisionStore;
      if (!store || !store.has(dmId)) return;
      const item = store.get(dmId);
      const crit = item.criteria.find(c => c.id === cid);
      if (crit) crit.weight = val;
      const card = rng.closest('[data-dm-card]');
      const wLabel = card ? card.querySelector(`[data-dm-wval="${CSS.escape(cid)}"]`) : null;
      if (wLabel) wLabel.textContent = val + '%';
      renderDecisionCard(dmId);
    });

    /* ---------- 2. Paste-to-Action Smart Clipboard Bar ---------- */
    (function initPasteToAction() {
      const inp = $('composerInput');
      const bar = $('pasteActionBar');
      if (!inp || !bar) return;

      function detectPasteCategory(text) {
        const t = String(text || '').trim();
        if (t.length < 12) return null;
        if (/(TypeError|ReferenceError|SyntaxError|Traceback|Exception|ERR_[A-Z0-9_]+|Uncaught|at\s+\S+:\d+:\d+|function\s+\w+\(|const\s+\w+\s*=|<div\b|SELECT\s+.+\s+FROM\b)/i.test(t)) {
          return {
            tag: 'Код / ошибка',
            actions: [
              { label: 'Найти причину', prefix: 'Найди точную причину этой ошибки и объясни коротко:\n\n' },
              { label: 'Исправить код', prefix: 'Исправь этот код и покажи готовое рабочее решение:\n\n' },
              { label: 'Объяснить просто', prefix: 'Объясни простыми словами, что происходит в этом фрагменте:\n\n' }
            ]
          };
        }
        if (/^https?:\/\/\S+$/i.test(t)) {
          return {
            tag: 'Ссылка',
            actions: [
              { label: 'Выжать суть', prefix: 'Разбери эту ссылку и выжми главные тезисы: ' },
              { label: 'Плюсы и минусы', prefix: 'Разбери плюсы, минусы и риски по этой ссылке: ' },
              { label: 'Проверить факты', prefix: 'Проверь ключевые утверждения и цифры по этой ссылке: ' }
            ]
          };
        }
        const lines = t.split(/\r?\n/).filter(Boolean);
        if (lines.length >= 3 && (lines.filter(l => l.includes('\t')).length >= 2 || lines.filter(l => l.split(',').length >= 3).length >= 3)) {
          return {
            tag: 'Таблица',
            actions: [
              { label: 'Построить график', prefix: 'Построй интерактивный график по этим данным:\n\n' },
              { label: 'Найти инсайты', prefix: 'Проанализируй эти данные и выдели 3–5 главных выводов:\n\n' },
              { label: 'Очистить таблицу', prefix: 'Приведи эти данные в аккуратную Markdown-таблицу с итогами:\n\n' }
            ]
          };
        }
        if (t.length >= 160) {
          return {
            tag: 'Текст',
            actions: [
              { label: 'Выжать суть', prefix: 'Сожми этот текст до 3–5 ключевых пунктов без воды:\n\n' },
              { label: 'Ответить вежливо', prefix: 'Напиши короткий, вежливый и уверенный ответ на это сообщение:\n\n' },
              { label: 'Найти слабые места', prefix: 'Разбери этот текст критически: какие тут риски, допущения или подвохи?\n\n' }
            ]
          };
        }
        return null;
      }

      function hidePasteBar() {
        bar.hidden = true;
        bar.innerHTML = '';
      }

      inp.addEventListener('paste', (e) => {
        const pasted = (e.clipboardData && e.clipboardData.getData('text')) || '';
        const detected = detectPasteCategory(pasted);
        if (!detected) return;
        bar.innerHTML = `<span class="pa-tag">${escapeHtml(detected.tag)}</span>` +
          detected.actions.map((a, idx) => `<button type="button" class="pa-chip" data-pa-idx="${idx}">${escapeHtml(a.label)}</button>`).join('') +
          `<button type="button" class="pa-close" aria-label="Скрыть">×</button>`;
        bar._paActions = detected.actions;
        bar.hidden = false;
      });

      bar.addEventListener('click', (e) => {
        if (e.target.closest('.pa-close')) { hidePasteBar(); return; }
        const chip = e.target.closest('.pa-chip');
        if (!chip || !bar._paActions) return;
        const act = bar._paActions[Number(chip.dataset.paIdx)];
        if (!act) return;
        inp.value = act.prefix + inp.value.trim();
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        hidePasteBar();
        const sendBtn = $('btnSend');
        if (sendBtn && !sendBtn.disabled && window.__foxAuthUser) {
          setTimeout(() => sendBtn.click(), 30);
        } else {
          inp.focus();
        }
      });

      inp.addEventListener('input', () => {
        if (!inp.value.trim()) hidePasteBar();
      });
    })();

    /* ---------- 3. Visual Bug Fixer for IDE ---------- */
    (function initIdeVisualFixer() {
      const btn = $('btnIdeVisualFix');
      const fileInp = $('ideFixPhotoInput');
      if (!btn || !fileInp) return;

      btn.addEventListener('click', () => fileInp.click());
      fileInp.addEventListener('change', async () => {
        const file = fileInp.files && fileInp.files[0];
        fileInp.value = '';
        if (!file) return;
        if (!file.type.startsWith('image/')) { showToast('Выберите скриншот (PNG/JPG/WebP)'); return; }

        try {
          if (typeof MAX_IMAGE_BYTES === 'number' && file.size > MAX_IMAGE_BYTES) {
            showToast('Скриншот превышает лимит 15 МБ');
            return;
          }
          const rawUrl = typeof readImageResized === 'function' ? await readImageResized(file) : await new Promise((res, rej) => {
            const r = new FileReader();
            r.onload = () => res(String(r.result || ''));
            r.onerror = rej;
            r.readAsDataURL(file);
          });
          const dataUrl = typeof sanitizeImageDataUrl === 'function' ? sanitizeImageDataUrl(rawUrl) : rawUrl;
          if (!dataUrl || !dataUrl.startsWith('data:image/')) {
            showToast('Не удалось обработать скриншот');
            return;
          }

          const editorEl = $('ideEditor') || document.querySelector('#ideModal textarea');
          const curCode = (editorEl && editorEl.value) ? editorEl.value : (state.ide && state.ide.code ? state.ide.code : '');

          state.pendingAttachments.push({ kind: 'image', name: file.name.slice(0, 120), dataUrl });
          renderAttachments();
          setSendButtonState();

          const closeIde = $('btnIdeClose');
          if (closeIde) closeIde.click();

          const inp = $('composerInput');
          if (inp) {
            const snippet = curCode ? `\n\nТекущий код из IDE:\n\`\`\`html\n${curCode.slice(0, 6000)}\n\`\`\`` : '';
            inp.value = 'Посмотри на прикреплённый скриншот бага/вёрстки. Найди точную проблемную строку, объясни причину в 1–2 предложениях и выдай исправленный полный рабочий код для IDE.' + snippet;
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            inp.focus();
            showToast('Скриншот и код из IDE прикреплены — нажмите отправить');
          }
        } catch (err) {
          showToast('Ошибка при загрузке скриншота');
        }
      });
    })();

    /* ---------- 4. Offline Fox Vault (IndexedDB / localStorage) ---------- */
    let vaultItems = [];
    let vaultTagFilter = 'Все';

    function loadVaultSync() {
      const saved = lsGet(VAULT_LS_KEY, []);
      vaultItems = Array.isArray(saved) ? saved : [];
      if (typeof FoxDB !== 'undefined' && FoxDB.get) {
        FoxDB.get('offline_vault').then(v => {
          if (Array.isArray(v) && v.length) {
            vaultItems = v;
            renderVaultList();
          }
        }).catch(() => {});
      }
    }

    function saveVault() {
      lsSet(VAULT_LS_KEY, vaultItems.slice(0, 200));
      if (typeof FoxDB !== 'undefined' && FoxDB.set) {
        FoxDB.set('offline_vault', vaultItems.slice(0, 200)).catch(() => {});
      }
    }

    function detectVaultTag(text) {
      if (/```|function\s|const\s|import\s|SELECT\s/i.test(text)) return 'Код';
      if (/(формул|теорем|экзамен|решени|правил|определени)/i.test(text)) return 'Учёба';
      if (/(бюджет|руб|₽|\$|план|смет|итого)/i.test(text)) return 'Финансы';
      if (/(ингредиент|минут|шаг 1|рецепт|тренировк)/i.test(text)) return 'Быт';
      return 'Заметка';
    }

    function addToVault(rawText) {
      const clean = String(rawText || '').trim();
      if (!clean) return;
      if (vaultItems.some(v => v.text === clean)) {
        showToast('Уже сохранено в офлайн-сейфе');
        return;
      }
      const title = (clean.split('\n').find(l => l.trim().length > 2) || 'Сохранённый ответ').replace(/[#*_`]/g, '').trim().slice(0, 72);
      vaultItems.unshift({ id: uid(), title, text: clean.slice(0, 18000), tag: detectVaultTag(clean), ts: Date.now() });
      saveVault();
      renderVaultList();
      showToast('Сохранено в офлайн-сейф');
    }

    function renderVaultList() {
      const listEl = $('vaultList');
      const tagsEl = $('vaultTagsRow');
      const searchEl = $('vaultSearchInput');
      if (!listEl) return;

      const allTags = ['Все', ...Array.from(new Set(vaultItems.map(v => v.tag || 'Заметка')))];
      if (tagsEl) {
        tagsEl.innerHTML = allTags.map(t => `<button type="button" class="vault-tag-pill${vaultTagFilter === t ? ' is-active' : ''}" data-vtag="${escapeHtml(t)}">${escapeHtml(t)}</button>`).join('');
      }

      const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const filtered = vaultItems.filter(v => {
        if (vaultTagFilter !== 'Все' && (v.tag || 'Заметка') !== vaultTagFilter) return false;
        if (q && !(v.title.toLowerCase().includes(q) || v.text.toLowerCase().includes(q) || (v.tag || '').toLowerCase().includes(q))) return false;
        return true;
      });

      if (!filtered.length) {
        listEl.innerHTML = '<div class="vault-empty">Сейф пуст. Нажмите «В сейф» под любым полезным ответом, чтобы он открывался даже без интернета.</div>';
        return;
      }

      listEl.innerHTML = filtered.map(v => {
        const dateStr = new Date(v.ts || Date.now()).toLocaleDateString('ru-RU', { day: '2-digit', month: 'short' });
        return `
          <div class="vault-item" data-vid="${escapeHtml(v.id)}">
            <div class="vault-item-head">
              <div class="vault-item-title">${escapeHtml(v.title)}</div>
              <span class="vault-item-tag">${escapeHtml(v.tag || 'Заметка')} · ${dateStr}</span>
            </div>
            <div class="vault-item-preview">${escapeHtml(v.text.slice(0, 180))}${v.text.length > 180 ? '…' : ''}</div>
            <div class="vault-item-actions">
              <button type="button" class="vault-mini-btn" data-vault-open="${escapeHtml(v.id)}">Читать</button>
              <button type="button" class="vault-mini-btn" data-vault-copy="${escapeHtml(v.id)}">Копировать</button>
              <button type="button" class="vault-mini-btn is-danger" data-vault-del="${escapeHtml(v.id)}">Удалить</button>
            </div>
          </div>`;
      }).join('');
    }

    const btnOpenVault = $('btnOpenVault');
    if (btnOpenVault) {
      btnOpenVault.addEventListener('click', () => {
        if (typeof closeModal === 'function') closeModal('headerMoreModal');
        renderVaultList();
        if (typeof openModal === 'function') openModal('vaultModal');
      });
    }
    const btnOffVault = $('btnOfflineBannerVault');
    if (btnOffVault) {
      btnOffVault.addEventListener('click', () => {
        renderVaultList();
        if (typeof openModal === 'function') openModal('vaultModal');
      });
    }
    const vSearch = $('vaultSearchInput');
    if (vSearch) vSearch.addEventListener('input', renderVaultList);

    const vTags = $('vaultTagsRow');
    if (vTags) {
      vTags.addEventListener('click', (e) => {
        const pill = e.target.closest('[data-vtag]');
        if (!pill) return;
        vaultTagFilter = pill.dataset.vtag;
        renderVaultList();
      });
    }

    const vList = $('vaultList');
    if (vList) {
      vList.addEventListener('click', (e) => {
        const openBtn = e.target.closest('[data-vault-open]');
        if (openBtn) {
          const item = vaultItems.find(x => x.id === openBtn.dataset.vaultOpen);
          if (item && typeof openDialog === 'function') {
            openDialog(
              item.title,
              `<div style="white-space:pre-wrap;font-size:13.5px;line-height:1.55;max-height:55vh;overflow:auto;">${escapeHtml(item.text)}</div>`,
              [
                { label: 'Копировать', cls: 'btn-secondary', onClick: () => copyText(item.text) },
                { label: 'Закрыть', cls: 'btn-primary', onClick: () => closeModal('dialogModal') }
              ]
            );
          }
          return;
        }
        const copyBtn = e.target.closest('[data-vault-copy]');
        if (copyBtn) {
          const item = vaultItems.find(x => x.id === copyBtn.dataset.vaultCopy);
          if (item && typeof copyText === 'function') copyText(item.text, copyBtn);
          return;
        }
        const delBtn = e.target.closest('[data-vault-del]');
        if (delBtn) {
          vaultItems = vaultItems.filter(x => x.id !== delBtn.dataset.vaultDel);
          saveVault();
          renderVaultList();
          showToast('Удалено из сейфа');
        }
      });
    }

    // Offline banner visibility
    function syncOfflineBanner() {
      const b = $('offlineVaultBanner');
      if (b) b.hidden = navigator.onLine !== false;
    }
    window.addEventListener('online', syncOfflineBanner);
    window.addEventListener('offline', syncOfflineBanner);
    syncOfflineBanner();
    loadVaultSync();

    /* ---------- 5. Truth Heatmap + Save-to-Vault chips in Assistant Footers ---------- */
    const CAUTION_RE = /(вероятно|возможно|примерно|около|ориентировочно|обычно|скорее всего|предположительно|оценка|прогноз|зависит от|может быть|может отличаться|≈|~)/i;
    const VERIFIED_RE = /(?:\d+[.,]?\d*\s*(?:%|₽|\$|€|млн|млрд|тыс\.?|км|кг|°C|мс|сек|ГБ|МБ)(?![а-яёa-z0-9])|https?:\/\/|\b202[0-9]\b)/i;

    function toggleTruthHeatmap(bodyEl, btn) {
      if (!bodyEl) return;
      const isOn = bodyEl.classList.toggle('truth-heatmap-on');
      btn.classList.toggle('is-active', isOn);

      const oldLegend = bodyEl.querySelector('.truth-legend');
      if (!isOn) {
        if (oldLegend) oldLegend.remove();
        bodyEl.querySelectorAll('.truth-high, .truth-mid, .truth-caution').forEach(el => {
          el.classList.remove('truth-high', 'truth-mid', 'truth-caution');
        });
        return;
      }

      let cHigh = 0, cMid = 0, cCaution = 0;
      bodyEl.querySelectorAll('p, li').forEach(el => {
        if (el.closest('pre, code, .viz-card, .fox-decision-card, .calc-card, .fox-fc-card, .fox-clarify-card, .truth-legend')) return;
        const txt = (el.innerText || '').trim();
        if (txt.length < 18) return;
        if (CAUTION_RE.test(txt)) {
          el.classList.add('truth-caution');
          cCaution++;
        } else if (VERIFIED_RE.test(txt) || el.querySelector('a[href]')) {
          el.classList.add('truth-high');
          cHigh++;
        } else {
          el.classList.add('truth-mid');
          cMid++;
        }
      });

      if (!oldLegend) {
        const legend = document.createElement('div');
        legend.className = 'truth-legend';
        legend.innerHTML = `<span class="tl-item"><i class="tl-dot high"></i>Факты/цифры (${cHigh})</span><span class="tl-item"><i class="tl-dot mid"></i>База (${cMid})</span><span class="tl-item"><i class="tl-dot caution"></i>Оценка (${cCaution})</span>`;
        bodyEl.insertBefore(legend, bodyEl.firstChild);
      }
    }

    function enhanceV172Messages() {
      hydrateAllDecisionCards();
      hydrateAllFlashcards();
      const container = $('chatContainer');
      if (!container) return;
      container.querySelectorAll('.msg-footer').forEach(footer => {
        if (footer.dataset.v172Enhanced) return;
        if (!footer.querySelector('[data-regen-msg]')) {
          footer.dataset.v172Enhanced = '1';
          return;
        }
        const msgEl = footer.closest('.msg, .msg-row, .message');
        const bodyEl = msgEl ? msgEl.querySelector('.md-body, .msg-body, .msg-content, .bubble') : null;
        if (!bodyEl) return;
        const rawText = (bodyEl.innerText || '').trim();
        if (rawText.length < 25) {
          footer.dataset.v172Enhanced = '1';
          return;
        }
        footer.dataset.v172Enhanced = '1';

        const bar = footer.querySelector('.smart-extract-bar') || (() => {
          const w = document.createElement('div');
          w.className = 'smart-extract-bar';
          footer.appendChild(w);
          return w;
        })();

        const truthBtn = document.createElement('button');
        truthBtn.type = 'button';
        truthBtn.className = 'smart-extract-chip';
        truthBtn.textContent = 'Доверие';
        truthBtn.title = 'Показать карту доверия фактов';
        truthBtn.addEventListener('click', () => toggleTruthHeatmap(bodyEl, truthBtn));
        bar.appendChild(truthBtn);

        const vaultBtn = document.createElement('button');
        vaultBtn.type = 'button';
        vaultBtn.className = 'smart-extract-chip';
        vaultBtn.textContent = 'В сейф';
        vaultBtn.title = 'Сохранить в офлайн-сейф знаний';
        vaultBtn.addEventListener('click', () => {
          const clone = bodyEl.cloneNode(true);
          clone.querySelectorAll('.truth-legend').forEach(el => el.remove());
          const liveText = (clone.innerText || clone.textContent || rawText).trim();
          addToVault(liveText);
        });
        bar.appendChild(vaultBtn);
      });
    }

    const chatEl = $('chatContainer');
    if (chatEl) {
      let t2 = null;
      const obs2 = new MutationObserver(() => {
        clearTimeout(t2);
        t2 = setTimeout(enhanceV172Messages, 150);
      });
      obs2.observe(chatEl, { childList: true, subtree: true });
      setTimeout(enhanceV172Messages, 300);
    }
  })();

})();
