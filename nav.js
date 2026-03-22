document.addEventListener('DOMContentLoaded', function() {
  // Bottom nav routing
  const navIcons = document.querySelectorAll('nav .material-symbols-outlined, footer .material-symbols-outlined');
  navIcons.forEach(function(el) {
    const icon = el.textContent.trim();
    const parent = el.closest('a, button');
    if (!parent) return;
    parent.style.cursor = 'pointer';
    const routes = {
      'checkroom': 'wardrobe.html',
      'shutter_speed': 'ai-match.html',
      'auto_awesome_motion': 'outfit-builder.html',
      'person': 'settings.html',
    };
    if (routes[icon]) {
      parent.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = routes[icon];
      });
    }
  });

  // Back buttons
  document.querySelectorAll('button').forEach(function(btn) {
    const icon = btn.querySelector('.material-symbols-outlined');
    if (icon && icon.textContent.trim() === 'arrow_back') {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        if (document.referrer) { history.back(); }
        else { window.location.href = 'wardrobe.html'; }
      });
    }
  });

  // FAB add button -> add-item
  document.querySelectorAll('button').forEach(function(btn) {
    const icon = btn.querySelector('.material-symbols-outlined');
    if (icon && icon.textContent.trim() === 'add' && btn.classList.contains('rounded-full') && btn.classList.contains('fixed')) {
      btn.addEventListener('click', function() { window.location.href = 'add-item.html'; });
    }
  });

  // Save button on add-item -> wardrobe
  document.querySelectorAll('button').forEach(function(btn) {
    if (btn.textContent.trim() === 'Save' || btn.textContent.trim() === 'Save to Wardrobe') {
      btn.addEventListener('click', function() { window.location.href = 'wardrobe.html'; });
    }
  });
});
