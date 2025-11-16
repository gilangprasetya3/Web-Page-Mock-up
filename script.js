document.querySelectorAll('.download-btn').forEach(button => {
    button.addEventListener('click', () => {
        const browserName = button.closest('.browser-card')?.querySelector('h3')?.textContent?.trim() || 'browser';
        alert(`Download for ${browserName} is starting!`);
    });
});