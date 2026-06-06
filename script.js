/**
 * CV Interactive Engine - Hermann Scharitzer
 * Handles Theme Management, Print Hook, and Progress Bar Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. SELECT DOM ELEMENTS
    // -------------------------------------------------------------
    const themeToggleBtn = document.getElementById('themeToggle');
    const printBtn = document.getElementById('printBtn');
    const body = document.body;

    // -------------------------------------------------------------
    // 2. THEME MANAGEMENT (Dark / Light / System Sync)
    // -------------------------------------------------------------
    // Checks localStorage, falling back to system preference
    const savedTheme = localStorage.getItem('cv-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        body.className = savedTheme;
    } else {
        body.className = systemPrefersDark ? 'dark-theme' : 'light-theme';
    }

    // Toggle theme with rotation effects on icons
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('cv-theme', 'light-theme');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('cv-theme', 'dark-theme');
        }
    });

    // -------------------------------------------------------------
    // 3. NATIVE PRINT HANDLER
    // -------------------------------------------------------------
    printBtn.addEventListener('click', () => {
        window.print();
    });

    // -------------------------------------------------------------
    // 4. ENHANCE PRINT DIALOG DETECTION
    // -------------------------------------------------------------
    // Automatically switch to Light Theme temporarily when system print dialog opens 
    // to prevent potential styling discrepancies, then revert
    window.addEventListener('beforeprint', () => {
        document.title = "Lebenslauf - Hermann Scharitzer";
    });

    window.addEventListener('afterprint', () => {
        document.title = "Hermann Scharitzer | Senior Frontend & Full-Stack Engineer";
    });
});
