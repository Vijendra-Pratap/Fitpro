/* FitPro — Global Theme Toggle (include on every page) */
(function(){
  // Apply saved theme immediately before render
  var saved = localStorage.getItem('fitpro_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  function injectBtn(){
    var existing = document.getElementById('themeToggleBtn');
    if(existing) existing.remove();
    var theme = document.documentElement.getAttribute('data-theme') || 'dark';
    var btn   = document.createElement('button');
    btn.id        = 'themeToggleBtn';
    btn.title     = 'Switch to ' + (theme==='dark'?'Light':'Dark') + ' mode';
    btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    btn.setAttribute('aria-label','Toggle theme');
    btn.addEventListener('click', toggleTheme);
    document.body.appendChild(btn);
  }

  function toggleTheme(){
    var cur  = document.documentElement.getAttribute('data-theme') || 'dark';
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('fitpro_theme', next);
    var btn = document.getElementById('themeToggleBtn');
    if(btn){
      btn.innerHTML = next === 'dark' ? '☀️' : '🌙';
      btn.title     = 'Switch to ' + (next==='dark'?'Light':'Dark') + ' mode';
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', injectBtn);
  } else {
    injectBtn();
  }
  window.toggleFitProTheme = toggleTheme;
})();