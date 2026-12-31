document.querySelectorAll('.gallery a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const img = document.getElementById('lightbox-img');
    img.src = a.href;
    document.getElementById('lightbox').classList.add('active');
  });
});
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
}