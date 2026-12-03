document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('div.highlight').forEach(block => {
    if (block.dataset.copyBtn) return;
    block.dataset.copyBtn = 'true';

    const button = document.createElement('button');
    button.className = 'copy-btn';
    button.type = 'button';
    button.setAttribute('aria-label', 'Copy code to clipboard');
    button.textContent = 'Copy';
    block.appendChild(button);

    button.addEventListener('click', async () => {
      try {
        const code = block.querySelector('code').innerText.trim();
        await navigator.clipboard.writeText(code);
        button.textContent = 'Copied!';
      } catch {
        button.textContent = 'Copy failed';
      }
      setTimeout(() => { button.textContent = 'Copy'; }, 3000);
    });
  });
});
