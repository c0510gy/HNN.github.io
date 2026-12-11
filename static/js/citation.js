const copyButton = document.querySelector('.copy-bibtex-btn');
const bibtex = document.getElementById('bibtex-code');
const copyLabel = copyButton.querySelector('.copy-text');
let resetLabel;

if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(bibtex.textContent);
      copyLabel.textContent = 'Copied';
    } catch {
      window.getSelection().selectAllChildren(bibtex);
      copyLabel.textContent = 'Selected for manual copy';
    }
    clearTimeout(resetLabel);
    resetLabel = setTimeout(() => {
      copyLabel.textContent = 'Copy';
    }, 2500);
  });
}
