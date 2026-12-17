const bigBlock = document.querySelector('.big-image');
const thumbsContainer = document.querySelector('.thumbs');

thumbsContainer.addEventListener('click', (event) => {
  const thumb = event.target.closest('.thumb');
  if (!thumb) return;

  const allThumbs = thumbsContainer.querySelectorAll('.thumb');
  allThumbs.forEach((img) => img.classList.remove('active'));

  thumb.classList.add('active');

  const fullUrl = thumb.getAttribute('data-full') || thumb.src;

  bigBlock.innerHTML = '';
  const bigImg = document.createElement('img');
  bigImg.src = fullUrl;
  bigImg.alt = thumb.alt;
  bigBlock.appendChild(bigImg);
});