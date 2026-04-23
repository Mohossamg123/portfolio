// Custom cursor
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0, tx = 0, ty = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx - 5 + 'px';
  cursor.style.top = my - 5 + 'px';
});

function animateTrail() {
  tx += (mx - tx) * 0.12;
  ty += (my - ty) * 0.12;
  trail.style.left = tx - 18 + 'px';
  trail.style.top = ty - 18 + 'px';
  requestAnimationFrame(animateTrail);
}
animateTrail();

document.querySelectorAll('a, button, [onclick]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'scale(2.5)';
    trail.style.transform = 'scale(1.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'scale(1)';
    trail.style.transform = 'scale(1)';
  });
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const delay = (entry.target.dataset.delay || 0) * 120;
      setTimeout(() => { entry.target.classList.add('visible'); }, delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .project-card').forEach(el => {
  observer.observe(el);
});

// Nav active state on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
});

// ── PROJECT VIEWER ──────────────────────────────────────────
const pvOverlay = document.getElementById('pvOverlay');
const pvFrame   = document.getElementById('pvFrame');
const pvLoading = document.getElementById('pvLoading');
const pvUrl     = document.getElementById('pvUrl');
const pvTabTitle= document.getElementById('pvTabTitle');
const pvFavicon = document.getElementById('pvFavicon');

function openProject(file, title, favicon, url) {
  pvTabTitle.textContent = title;
  pvFavicon.textContent  = favicon;

  pvLoading.classList.remove('hidden');
  pvFrame.src = '';
  pvOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Typing effect for URL bar
  pvUrl.textContent = '';
  let i = 0;
  const typeUrl = setInterval(() => {
    pvUrl.textContent += url[i];
    i++;
    if (i >= url.length) clearInterval(typeUrl);
  }, 28);

  // Load iframe
  setTimeout(() => {
    pvFrame.src = file;
    pvFrame.onload = () => {
      setTimeout(() => pvLoading.classList.add('hidden'), 300);
    };
  }, 350);
}

function closeProject() {
  pvOverlay.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => {
    pvFrame.src = '';
    pvLoading.classList.remove('hidden');
  }, 450);
}

function reloadFrame() {
  pvLoading.classList.remove('hidden');
  const src = pvFrame.src;
  pvFrame.src = '';
  setTimeout(() => {
    pvFrame.src = src;
    pvFrame.onload = () => setTimeout(() => pvLoading.classList.add('hidden'), 300);
  }, 150);
}

// Close on overlay background click
pvOverlay.addEventListener('click', e => {
  if (e.target === pvOverlay) closeProject();
});

// Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProject();
});
