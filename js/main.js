/* ===== CHRONOVAULT MAIN JS ===== */

// Loader — hide after DOM is ready, with hard 2s cap regardless of CDN load
function hideLoader() {
  const loader = document.querySelector('.loader');
  if (loader) loader.classList.add('hidden');
}
// Fire on DOMContentLoaded (no waiting for CDNs)
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(hideLoader, 800);
});
// Absolute fallback — 2 seconds max no matter what
setTimeout(hideLoader, 2000);

// Navbar scroll behaviour
const navbar = document.querySelector('.navbar');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const current = window.scrollY;
  if (current > 80) navbar?.classList.add('scrolled');
  else navbar?.classList.remove('scrolled');
  lastScroll = current;
});

// Hamburger / mobile nav
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileOverlay = document.querySelector('.mobile-overlay');
const mobileClose = document.querySelector('.mobile-nav-close');

hamburger?.addEventListener('click', openMobileNav);
mobileClose?.addEventListener('click', closeMobileNav);
mobileOverlay?.addEventListener('click', closeMobileNav);

function openMobileNav() {
  mobileNav?.classList.add('open');
  mobileOverlay?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileNav() {
  mobileNav?.classList.remove('open');
  mobileOverlay?.classList.remove('open');
  document.body.style.overflow = '';
}

// Search overlay
const searchBtn = document.querySelector('.search-btn');
const searchOverlay = document.querySelector('.search-overlay');
const searchClose = document.querySelector('.search-close');
const searchInput = document.querySelector('.search-input');

searchBtn?.addEventListener('click', () => {
  searchOverlay?.classList.add('open');
  setTimeout(() => searchInput?.focus(), 300);
  document.body.style.overflow = 'hidden';
});

searchClose?.addEventListener('click', closeSearch);
searchOverlay?.addEventListener('click', (e) => {
  if (e.target === searchOverlay) closeSearch();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeSearch();
    closeModal();
    closeMobileNav();
  }
});

function closeSearch() {
  searchOverlay?.classList.remove('open');
  document.body.style.overflow = '';
}

searchInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && searchInput.value.trim()) {
    window.location.href = `collection.html?search=${encodeURIComponent(searchInput.value.trim())}`;
  }
});

// Favourites (localStorage)
function getFavourites() {
  return JSON.parse(localStorage.getItem('cv_favourites') || '[]');
}
function saveFavourites(favs) {
  localStorage.setItem('cv_favourites', JSON.stringify(favs));
}
function isFavourite(id) {
  return getFavourites().includes(id);
}
function toggleFavourite(id) {
  let favs = getFavourites();
  if (favs.includes(id)) favs = favs.filter(f => f !== id);
  else favs.push(id);
  saveFavourites(favs);
  updateFavCount();
  return favs.includes(id);
}

function updateFavCount() {
  const count = getFavourites().length;
  const badge = document.querySelector('.fav-count');
  if (!badge) return;
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
}

updateFavCount();

// Build watch card HTML
function buildWatchCard(watch, showBrand = true) {
  const fav = isFavourite(watch.id);
  return `
    <div class="watch-card" data-id="${watch.id}" data-brand="${watch.brand}" onclick="openModal(${watch.id})">
      <div class="watch-card-img">
        <img src="${watch.image}" alt="${watch.name}" loading="lazy">
        <button class="watch-card-fav ${fav ? 'active' : ''}"
          onclick="event.stopPropagation(); handleFavClick(this, ${watch.id})"
          title="Add to Favourites">
          <i class="fa${fav ? 's' : 'r'} fa-heart"></i>
        </button>
        ${showBrand ? `<span class="watch-card-brand">${watch.brand}</span>` : ''}
      </div>
      <div class="watch-card-body">
        <div class="watch-card-name">${watch.name}</div>
        <div class="watch-card-ref">${watch.ref}</div>
        <div class="watch-card-footer">
          <span class="watch-card-price">${watch.priceDisplay}</span>
          <span class="watch-card-arrow"><i class="fas fa-arrow-right"></i></span>
        </div>
      </div>
    </div>`;
}

function handleFavClick(btn, id) {
  const active = toggleFavourite(id);
  btn.classList.toggle('active', active);
  btn.innerHTML = `<i class="fa${active ? 's' : 'r'} fa-heart"></i>`;
  const icon = btn.querySelector('i');
  icon.style.transform = 'scale(1.4)';
  setTimeout(() => { icon.style.transform = 'scale(1)'; }, 200);
}

// Modal
function openModal(id) {
  const watch = watchesData.find(w => w.id === id);
  if (!watch) return;
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
  const buyLinks = watch.buyLinks.map(l =>
    `<a href="${l.url}" target="_blank" class="buy-link">${l.name}<i class="fas fa-external-link-alt" style="font-size:0.7em"></i></a>`
  ).join('');
  const reviews = watch.reviews.map(r =>
    `<div class="review-item">
      <div class="review-stars">${stars(r.stars)}</div>
      <div class="review-text">${r.text}</div>
      <div class="review-author">— ${r.author}</div>
    </div>`
  ).join('');

  overlay.querySelector('.modal-img img').src = watch.image;
  overlay.querySelector('.modal-img img').alt = watch.name;
  overlay.querySelector('.modal-brand').textContent = watch.brand;
  overlay.querySelector('.modal-name').textContent = watch.name;
  overlay.querySelector('.modal-ref').textContent = watch.ref;
  overlay.querySelector('.modal-price').textContent = watch.priceDisplay;
  overlay.querySelector('.modal-desc').textContent = watch.description;
  overlay.querySelector('.modal-specs').innerHTML = `
    <div class="spec-item"><div class="spec-label">Movement</div><div class="spec-value">${watch.movement}</div></div>
    <div class="spec-item"><div class="spec-label">Case Material</div><div class="spec-value">${watch.caseMaterial}</div></div>
    <div class="spec-item"><div class="spec-label">Diameter</div><div class="spec-value">${watch.caseDiameter}</div></div>
    <div class="spec-item"><div class="spec-label">Water Resistance</div><div class="spec-value">${watch.waterResistance}</div></div>
    <div class="spec-item"><div class="spec-label">Dial</div><div class="spec-value">${watch.dial}</div></div>
    <div class="spec-item"><div class="spec-label">Strap/Bracelet</div><div class="spec-value">${watch.strap}</div></div>
    <div class="spec-item"><div class="spec-label">Year</div><div class="spec-value">${watch.year}</div></div>
    <div class="spec-item"><div class="spec-label">Starting Price</div><div class="spec-value">${watch.priceDisplay}</div></div>
  `;
  overlay.querySelector('.buy-links').innerHTML = buyLinks;
  overlay.querySelector('.reviews').innerHTML = reviews;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay?.classList.remove('open');
  document.body.style.overflow = '';
}

// Scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

// Three.js hero canvas (home page only) — fully optional, won't block page
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  if (typeof THREE === 'undefined') return; // CDN failed — skip silently

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.z = 600;

  // Golden particle galaxy
  const count = 3000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  const goldColor = new THREE.Color(0xC9A84C);
  const goldLight = new THREE.Color(0xE8C97D);
  const white = new THREE.Color(0xF0ECE3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 400 + 80;
    const spread = (Math.random() - 0.5) * 200;

    positions[i3] = Math.cos(angle) * radius + (Math.random() - 0.5) * 100;
    positions[i3 + 1] = spread;
    positions[i3 + 2] = Math.sin(angle) * radius * 0.4;

    const mix = Math.random();
    const col = mix < 0.5 ? goldColor : (mix < 0.8 ? goldLight : white);
    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;

    sizes[i] = Math.random() * 3 + 0.5;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const mat = new THREE.PointsMaterial({
    size: 2,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Inner orbit ring
  const ringGeo = new THREE.TorusGeometry(200, 0.8, 2, 120);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0xC9A84C, transparent: true, opacity: 0.15 });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI * 0.1;
  scene.add(ring);

  const ring2Geo = new THREE.TorusGeometry(280, 0.4, 2, 120);
  const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xE8C97D, transparent: true, opacity: 0.08 });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = -Math.PI * 0.15;
  scene.add(ring2);

  let mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
    mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    particles.rotation.y = t * 0.04;
    particles.rotation.x = mouse.y * 0.05;
    camera.position.x += (mouse.x * 40 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 20 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);
    ring.rotation.z = t * 0.06;
    ring2.rotation.z = -t * 0.04;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// Animate hero text on load
function animateHero() {
  const eyebrow = document.querySelector('.hero-eyebrow');
  const title = document.querySelector('.hero-title');
  const desc = document.querySelector('.hero-desc');
  const actions = document.querySelector('.hero-actions');
  if (!eyebrow) return;
  const delay = (el, d, dur = '0.9s') => {
    el.style.transition = `opacity ${dur} ease, transform ${dur} ease`;
    el.style.transitionDelay = d;
  };
  delay(eyebrow, '0.4s');
  delay(title, '0.7s');
  delay(desc, '1s');
  delay(actions, '1.2s');
  setTimeout(() => {
    [eyebrow, title, desc, actions].forEach(el => {
      if (el) { el.style.opacity = '1'; el.style.transform = 'none'; }
    });
  }, 100);
}

document.addEventListener('DOMContentLoaded', () => {
  animateHero();
  initHeroCanvas();
  updateFavCount();
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });
});
