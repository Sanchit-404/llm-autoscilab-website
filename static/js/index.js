// Scroll-to-top
const scrollBtn = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  scrollBtn.classList.toggle('visible', window.scrollY > 400);
});
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// BibTeX copy
document.getElementById('copyBibtex').addEventListener('click', function () {
  const text = document.getElementById('bibtexContent').innerText;
  navigator.clipboard.writeText(text).then(() => {
    this.textContent = '✓ Copied!';
    this.classList.add('copied');
    setTimeout(() => { this.textContent = 'Copy'; this.classList.remove('copied'); }, 2000);
  });
});
