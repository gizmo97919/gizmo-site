// ===== THEME SWITCHER =====
function setTheme(themeName) {
  // Remove all themes
  document.body.classList.remove(
    'dark-theme',
    'light-theme', 
    'gaming-theme',
    'tech-theme'
  );
  
  // Add selected theme
  document.body.classList.add(themeName);
  
  // Save to localStorage so theme stays on refresh
  localStorage.setItem('gizmo-theme', themeName);
}

// ===== LOAD SAVED THEME ON PAGE LOAD =====
window.onload = function() {
  const savedTheme = localStorage.getItem('gizmo-theme');
  if (savedTheme) {
    setTheme(savedTheme);
  }
}