// ============================================
// SafeStep — Digital Safety Kit for Women
// script.js
// ============================================

// --- Quick Exit Functionality ---
// Redirects the user immediately to a neutral page.
// Uses location.replace() so the current page is NOT added to history.
function quickExit() {
    window.location.replace('https://www.google.com');
}

// Escape key triggers Quick Exit from any page
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        quickExit();
    }
});

// ============================================
// PROGRESS TRACKER
// ============================================
document.addEventListener('DOMContentLoaded', function () {

    // --- Tracker checkboxes with localStorage persistence ---
    const checkboxes = document.querySelectorAll('.tracker-checkbox');
    const fillBar = document.getElementById('tracker-fill');
    const countEl = document.getElementById('tracker-count');
    const totalEl = document.getElementById('tracker-total');

    function updateProgress() {
        if (!fillBar) return;
        const total = checkboxes.length;
        const done = document.querySelectorAll('.tracker-checkbox:checked').length;
        const pct = total === 0 ? 0 : Math.round((done / total) * 100);
        fillBar.style.width = pct + '%';
        if (countEl) countEl.textContent = done;
        if (totalEl) totalEl.textContent = total;
    }

    if (checkboxes.length > 0) {
        // Restore saved state
        checkboxes.forEach(function (cb) {
            const saved = localStorage.getItem('ss_' + cb.id);
            if (saved === 'true') {
                cb.checked = true;
                cb.closest('.tracker-item') && cb.closest('.tracker-item').classList.add('done');
            }
            cb.addEventListener('change', function () {
                localStorage.setItem('ss_' + this.id, this.checked);
                const item = this.closest('.tracker-item');
                if (item) item.classList.toggle('done', this.checked);
                updateProgress();
            });
        });
        updateProgress();
    }

    // --- Reset all tracker items ---
    const resetBtn = document.getElementById('tracker-reset');
    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            if (!confirm('Reset all your progress? This cannot be undone.')) return;
            checkboxes.forEach(function (cb) {
                cb.checked = false;
                localStorage.removeItem('ss_' + cb.id);
                const item = cb.closest('.tracker-item');
                if (item) item.classList.remove('done');
            });
            updateProgress();
        });
    }

});
