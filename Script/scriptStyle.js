const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // 1. Appliquer le thème sauvegardé (ou la préférence du système) au chargement
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      body.classList.add('dark-mode');
      toggleBtn.textContent = '☀️ Clair';
    }

    // 2. Basculer au clic et sauvegarder le choix
    toggleBtn.addEventListener('click', () => {
      body.classList.toggle('dark-mode');
      const isDark = body.classList.contains('dark-mode');

      toggleBtn.textContent = isDark ? '☀️ Clair' : '🌙 Sombre';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });