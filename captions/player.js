/* One instance per page. The existing players own playback, cue boundaries and English. */
(() => {
  'use strict';
  const title = document.currentScript.dataset.film;
  const translations = window.ClinicalKO;
  if (!translations) return;
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const land = title === 'lungland';
  const dock = land ? document.createElement('div') : null;
  const original = {
    'longest-night': 'sub', 'night-choir': 'cap', 'twelve-windows': 'cap',
    'breath-before-the-song': 'cap', 'pulmonary-gems': 'vocap',
    'lung-circus': 'vc', 'pulmonary-atlas': 'vc'
  }[title];
  const en = land ? document.createElement('div') : $(original);
  const anchor = {
    'night-choir': 'bar', 'twelve-windows': 'windows', 'breath-before-the-song': 'bar'
  }[title];
  const panel = document.createElement('div');
  panel.id = 'cinema-captions';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Subtitles / 자막');
  const picker = document.createElement('select');
  picker.id = 'cinema-language';
  picker.setAttribute('aria-label', 'Subtitle language / 자막 언어');
  const names = {both: 'English + 한국어', en: 'English', ko: '한국어', off: 'Off / 끄기'};
  for (const [value, text] of Object.entries(names)) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = text;
    if (value === 'ko' || value === 'en') option.lang = value;
    picker.append(option);
  }
  const label = document.createElement('label');
  label.htmlFor = picker.id;
  label.textContent = 'CC';
  label.append(picker);
  const lines = document.createElement('div');
  lines.id = 'cinema-lines';
  lines.setAttribute('role', 'group');
  lines.setAttribute('aria-label', 'Current dialogue / 현재 대사');
  // This is recorded speech. Keep it available to readers without talking over the audio.
  lines.setAttribute('aria-live', 'off');
  const ko = document.createElement('div');
  ko.id = 'cinema-ko';
  ko.lang = 'ko';
  const who = document.createElement('span');
  who.id = 'cinema-speaker';
  who.lang = 'en';
  const phrase = document.createElement('span');
  ko.append(who, phrase);
  en.lang = 'en';
  for (const text of [en, ko]) {
    text.classList.add('cinema-text');
    text.setAttribute('aria-label', text === en ? 'English subtitles' : '한국어 자막');
    text.setAttribute('role', 'group');
  }
  if (land) {
    dock.id = 'cinema-dock';
    dock.hidden = true;
    $('bar').before(dock);
    dock.append(panel, $('bar'));
  } else {
    (anchor ? $(anchor) : en).before(panel);
  }
  lines.append(en, ko);
  panel.append(lines, label);
  root.dataset.cinema = title;

  const key = 'clinical-cinema.subtitles.v1';
  const valid = value => Object.hasOwnProperty.call(names, value);
  let last = 'both', current = '', currentSpeaker = '', shown = null;
  function restore() {
    try {
      const value = localStorage.getItem(key);
      return valid(value) ? value : 'both';
    } catch { return 'both'; }
  }
  function layout() {
    for (const text of [en, ko]) {
      const clipped = text.scrollHeight > text.clientHeight + 1;
      text.tabIndex = clipped ? 0 : -1;
      text.classList.toggle('cinema-scroll', clipped);
    }
    const fixed = dock || $('vp') || (title === 'pulmonary-gems' && $('vo'));
    if (fixed) root.style.setProperty('--cc-space', fixed.offsetHeight + 'px');
  }
  function mode(value, persist = false) {
    if (!valid(value)) return;
    if (value !== 'off') last = value;
    picker.value = panel.dataset.mode = value;
    en.classList.toggle('cinema-muted', value === 'ko' || value === 'off');
    ko.hidden = value === 'off' || value === 'en' || !current;
    who.hidden = value !== 'ko' || !currentSpeaker;
    lines.hidden = value === 'off';
    if ($('cc')) $('cc').setAttribute('aria-pressed', String(value !== 'off'));
    if (persist) {
      try { localStorage.setItem(key, value); } catch { /* private browser */ }
    }
    en.scrollTop = ko.scrollTop = 0;
    layout();
  }
  picker.addEventListener('change', () => mode(picker.value, true));
  // Arrow keys, space and letter navigation here must not change scene or playback.
  panel.addEventListener('keydown', event => event.stopPropagation());
  window.addEventListener('storage', e => {
    if (e.key === key || e.key === null) mode(valid(e.newValue) ? e.newValue : 'both');
  });
  window.addEventListener('pageshow', e => { if (e.persisted) mode(restore()); });
  mode(restore());
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(layout);
    observer.observe(en);
    observer.observe(ko);
    observer.observe(dock || $('vp') || (title === 'pulmonary-gems' && $('vo')) || panel);
  }

  const map = new Map(Object.entries(translations).map(([id, line]) => [id, line.split('|')]));
  function show(id, index = 0, count = 0) {
    const cue = id == null ? (count || null) : id + ':' + index;
    if (shown === cue) return;
    shown = cue;
    const next = count ? '열두 개 중 ' + count + '개' :
      id == null ? '' : map.get(String(id))?.[index] || '';
    if (current === next && !next) return;
    current = next;
    const tag = next && (en.querySelector('#who') || en.querySelector('b, i'));
    currentSpeaker = tag ? tag.textContent : '';
    who.textContent = currentSpeaker;
    phrase.textContent = next;
    if (window.requestAnimationFrame) requestAnimationFrame(layout);
    else layout();
    who.hidden = picker.value !== 'ko' || !currentSpeaker;
    ko.hidden = !next || !['both', 'ko'].includes(picker.value);
    en.scrollTop = ko.scrollTop = 0;
  }

  // Keep Lungland's study panel in its original place except during the narrated tour.
  function landLine(line, touring) {
    const controls = $('cap');
    if (touring && controls.parentNode !== dock) dock.append(controls);
    if (!touring && controls.parentNode === dock) $('stage').append(controls);
    dock.hidden = !line;
    if (!line) show(null);
    en.textContent = line || '';
    layout();
  }

  window.ClinicalCC = {
    show, landLine,
    get enabled() { return picker.value !== 'off'; },
    toggle() { mode(picker.value === 'off' ? last : 'off', true); },
    // Resolve against the player's own frame marks, including its original trailing gaps.
    follow(audio, marks, showLine) {
      function locate(t) {
        if (!marks.length || !Number.isFinite(t)) return;
        const at = marks.findIndex(m => t < m[2]);
        showLine(at < 0 ? marks.length - 1 : at);
      }
      audio.addEventListener('seeked', () => locate(audio.currentTime));
      return locate;
    }
  };
})();
