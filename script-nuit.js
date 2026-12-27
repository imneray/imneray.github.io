// Mode nuit mémorisé sur toutes les pages.
// À charger dans le <head> de CHAQUE page :  <script src="theme.js"></script>
(function () {
    var root = document.documentElement;
    var dark = false;
    try { dark = localStorage.getItem('theme') === 'dark'; } catch (e) {}

    // Appliqué tout de suite, avant l'affichage : pas de flash clair au changement de page
    if (dark) root.classList.add('dark-mode');

    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.getElementById('theme-toggle');
        document.body.classList.toggle('dark-mode', dark);
        if (!btn) return;
    btn.textContent = document.body.classList.contains('dark-mode') ? '☀︎︎' : '⏾';
        btn.textContent = dark ? '☀︎︎' : '⏾';

        btn.addEventListener('click', function () {
            dark = !dark;
            root.classList.toggle('dark-mode', dark);
            document.body.classList.toggle('dark-mode', dark);
            btn.textContent = dark ? '☀︎︎' : '⏾';
            try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
        });
    });
})();
