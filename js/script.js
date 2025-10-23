console.log("✅ Zoom script loaded!");

const menuToggle = document.getElementById('menuToggle');
if (menuToggle) {
  menuToggle.addEventListener('click', function() {
    const nav = document.getElementById('navMenu');
    if (nav) nav.classList.toggle('hidden');
  });
}

const darkModeBtn = document.getElementById('darkModeBtn');
if (darkModeBtn) {
  darkModeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
  });
}

const container = document.getElementById('imgContainer');
const img = document.getElementById('productImage');
if (container && img) {
  const lens = document.createElement('div');
  lens.classList.add('magnifier-lens');
  const lensImg = document.createElement('img');
  lensImg.src = img.src;
  lens.appendChild(lensImg);
  container.appendChild(lens);

  const zoom = 5;

  container.addEventListener('mouseenter', () => lens.style.display = 'block');
  container.addEventListener('mouseleave', () => lens.style.display = 'none');
  container.addEventListener('mousemove', moveLens);

  function moveLens(e) {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const lensSize = lens.offsetWidth / 2;
    const lensX = Math.max(0, Math.min(x - lensSize, rect.width - lens.offsetWidth));
    const lensY = Math.max(0, Math.min(y - lensSize, rect.height - lens.offsetHeight));

    lens.style.left = lensX + 'px';
    lens.style.top = lensY + 'px';

    const offsetX = -((x * zoom) - lensSize);
    const offsetY = -((y * zoom) - lensSize);
    lensImg.style.transform = `scale(${zoom}) translate(${offsetX / zoom}px, ${offsetY / zoom}px)`;
  }
}