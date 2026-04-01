
(() => {
  const body = document.body;
  const panel = document.getElementById('accessibilityPanel');
  const toggle = document.getElementById('accessibilityToggle');

  const settings = {
    theme: localStorage.getItem('vr-theme') || 'dark',
    fontScale: parseFloat(localStorage.getItem('vr-font-scale') || '1'),
    grayscale: localStorage.getItem('vr-grayscale') === '1',
    contrast: localStorage.getItem('vr-contrast') === '1',
    reduceMotion: localStorage.getItem('vr-reduce-motion') === '1'
  };

  function applySettings(){
    body.classList.toggle('theme-light', settings.theme === 'light');
    body.classList.toggle('grayscale', settings.grayscale);
    body.classList.toggle('high-contrast', settings.contrast);
    body.classList.toggle('reduce-motion', settings.reduceMotion);
    document.documentElement.style.setProperty('--font-scale', String(settings.fontScale));
  }

  function saveSettings(){
    localStorage.setItem('vr-theme', settings.theme);
    localStorage.setItem('vr-font-scale', String(settings.fontScale));
    localStorage.setItem('vr-grayscale', settings.grayscale ? '1' : '0');
    localStorage.setItem('vr-contrast', settings.contrast ? '1' : '0');
    localStorage.setItem('vr-reduce-motion', settings.reduceMotion ? '1' : '0');
  }

  applySettings();

  if (toggle && panel){
    toggle.addEventListener('click', () => {
      const open = panel.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    document.addEventListener('click', (e) => {
      if (!panel.contains(e.target) && !toggle.contains(e.target)){
        panel.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const byId = (id) => document.getElementById(id);
  byId('toggleTheme')?.addEventListener('click', () => {
    settings.theme = settings.theme === 'light' ? 'dark' : 'light';
    applySettings(); saveSettings();
  });
  byId('fontUp')?.addEventListener('click', () => {
    settings.fontScale = Math.min(1.35, +(settings.fontScale + 0.05).toFixed(2));
    applySettings(); saveSettings();
  });
  byId('fontDown')?.addEventListener('click', () => {
    settings.fontScale = Math.max(0.9, +(settings.fontScale - 0.05).toFixed(2));
    applySettings(); saveSettings();
  });
  byId('toggleContrast')?.addEventListener('click', () => {
    settings.contrast = !settings.contrast;
    applySettings(); saveSettings();
  });
  byId('toggleGray')?.addEventListener('click', () => {
    settings.grayscale = !settings.grayscale;
    applySettings(); saveSettings();
  });
  byId('toggleMotion')?.addEventListener('click', () => {
    settings.reduceMotion = !settings.reduceMotion;
    applySettings(); saveSettings();
  });
  byId('resetA11y')?.addEventListener('click', () => {
    settings.theme = 'dark';
    settings.fontScale = 1;
    settings.grayscale = false;
    settings.contrast = false;
    settings.reduceMotion = false;
    window.speechSynthesis.cancel();
    applySettings(); saveSettings();
  });

  const speechBtn = byId('readPage');
  const stopBtn = byId('stopReading');

  function getReadableText(){
    const main = document.querySelector('main');
    if (!main) return document.body.innerText;
    const cloned = main.cloneNode(true);
    cloned.querySelectorAll('button, script, style, nav').forEach(el => el.remove());
    return cloned.innerText.replace(/\s+/g, ' ').trim();
  }

  speechBtn?.addEventListener('click', () => {
    const text = getReadableText();
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-CL';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  });

  stopBtn?.addEventListener('click', () => {
    if ('speechSynthesis' in window){
      window.speechSynthesis.cancel();
    }
  });

  document.querySelectorAll('[data-fade]').forEach((el, idx) => {
    el.classList.add('fade-up');
    el.style.animationDelay = `${Math.min(idx * 70, 560)}ms`;
  });

  if ('serviceWorker' in navigator){
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
