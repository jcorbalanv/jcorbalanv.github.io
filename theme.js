const root = document.documentElement;

function restoreTheme() {
    try {
        const saved = localStorage.getItem('theme');
        if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
    } catch {
        // Keep the page theme if storage is unavailable.
    }
}

restoreTheme();

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('#theme');

    function updateButton() {
        const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
        toggle.title = `Switch to ${next} mode`;
        toggle.setAttribute('aria-label', toggle.title);
    }

    updateButton();
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        updateButton();
        try {
            localStorage.setItem('theme', root.dataset.theme);
        } catch {
            // The theme still works for the current page.
        }
    });

    window.addEventListener('pageshow', () => {
        restoreTheme();
        updateButton();
    });
});
