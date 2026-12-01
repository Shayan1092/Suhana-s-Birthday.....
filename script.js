const suhanaPhotos = ["1000058903.jpg", "1000058932.jpg", "1000058945.jpg", "1000062999.jpg", "1000063005.webp", "1000063944.jpg", "1000065102.jpg", "1000065106.jpg", "1000066796.jpg", "1000071351.jpg", "Whats4App Image 2026-12-02 at 1.14.57 AM.jpeg", "WhatsApp I4mage 2026-12-02 at 1.14.59 AM.jpeg", "WhatsApp Image 20246-12-02 at 1.15.00 AM.jpeg", "WhatsApp Image 2026-12-02 4at 1.15.00 AM.jpeg", "WhatsApp Image 2026-12-02 a4t 1.14.56 AM.jpeg", "WhatsApp Image 2026-12-02 a4t 1.14.59 AM.jpeg",  "WhatsApp Image 2026-12-02 at 1.14.56 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.14.58 4AM.jpeg", "WhatsApp Image 2026-12-02 at 1.15.00 A4M.jpeg", "WhatsApp Image 2026-12-02 at 1.414.58 AM.jpeg", "WhatsApp Image 2026-12-402 at 1.14.57 AM.jpeg", "WhatsApp Image 20426-12-02 at 1.14.59 AM.jpeg", "WhatsApp Image 24026-12-02 at 1.14.57 AM.jpeg"];
const couplePhotos = ["WhatsApp Image 2026-12-02 2at 1.16.44 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.126.45 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.16.42 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.16.45 AM2.jpeg", "WhatsApp Image 2026-12-02 at 1.163.43 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.163.45 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.20.00 3AM.jpeg", "WhatsApp Image 2026-12-02 at 1.20.03 A3M.jpeg", "WhatsApp Image 2026-12-02 at 1.20.033 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.316.46 AM.jpeg", "WhatsApp Image 2026-12-02 at 1.320.01 AM.jpeg", "WhatsApp Image 2026-12-02 at 13.20.03 AM.jpeg", "WhatsApp Image 2026-12-302 at 1.20.04 AM.jpeg", "WhatsApp Image3 2026-12-02 at 1.20.02 AM.jpeg", "WhatsApp3 Image 2026-12-02 at 1.20.00 AM.jpeg"];

const photoSets = {
  suhana: { element: document.getElementById('suhanaGallery'), folder: 'suhana', files: suhanaPhotos },
  couple: { element: document.getElementById('coupleGallery'), folder: 'us', files: couplePhotos.filter((_, index) => ![2, 3, 4].includes(index)) },
  cosplay: { element: document.getElementById('cosplayGallery'), folder: 'us', files: [couplePhotos[2], couplePhotos[3], couplePhotos[4], couplePhotos[0]] }
};

let activePhotos = [];
let activePhotoIndex = 0;

function addGallery(set, label) {
  if (!set.element) return;
  set.files.forEach((file, index) => {
    const figure = document.createElement('figure');
    figure.className = 'photo-card reveal';
    figure.tabIndex = 0;
    figure.setAttribute('role', 'button');
    figure.setAttribute('aria-label', `Open photograph ${index + 1} in ${label}`);

    const image = document.createElement('img');
    image.src = `assets/${set.folder}/${encodeURIComponent(file).replaceAll('%2F', '/')}`;
    image.alt = `${label}, photograph ${index + 1}`;
    image.loading = 'lazy';
    image.decoding = 'async';

    const caption = document.createElement('figcaption');
    caption.textContent = label === 'Hana' ? 'A little moment of you' : label === 'A day together' ? 'A day together' : 'From our cosplay day';
    figure.append(image, caption);
    figure.addEventListener('click', () => openLightbox(set.files.map(name => `assets/${set.folder}/${encodeURIComponent(name)}`), index));
    figure.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        figure.click();
      }
    });
    set.element.appendChild(figure);
  });
}

addGallery(photoSets.suhana, 'Hana');
addGallery(photoSets.couple, 'A day together');
addGallery(photoSets.cosplay, 'Our cosplay day');

const menuToggle = document.getElementById('menuToggle');
const chapterNav = document.getElementById('chapterNav');
if (menuToggle && chapterNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = chapterNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close chapter menu' : 'Open chapter menu');
  });
  chapterNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    chapterNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open chapter menu');
  }));
}

const intro = document.getElementById('introScreen');
const envelope = document.getElementById('envelope');
const firstLetter = document.getElementById('firstLetter');
const openLetter = document.getElementById('openLetter');
const enterSite = document.getElementById('enterSite');
let letterOpened = false;

function openEnvelope() {
  if (letterOpened) return;
  letterOpened = true;
  envelope.classList.add('open');
  openLetter.hidden = true;
  document.querySelector('.envelope-instruction').textContent = 'A letter, just for you.';
  window.setTimeout(() => {
    document.querySelector('.envelope-wrap').style.opacity = '0';
    document.querySelector('.envelope-wrap').style.transform = 'translateY(-15px)';
    firstLetter.classList.add('show');
    firstLetter.setAttribute('aria-hidden', 'false');
  }, 850);
}

envelope.addEventListener('click', openEnvelope);
envelope.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openEnvelope();
  }
});
openLetter.addEventListener('click', openEnvelope);
enterSite.addEventListener('click', () => {
  // The visitor's tap is the best available chance to start Spotify playback.
  // Browsers may still require a tap inside Spotify's own player for audible sound.
  if (spotifyFrame && musicToggle) {
    spotifyFrame.hidden = false;
    musicToggle.setAttribute('aria-expanded', 'true');
    musicToggle.setAttribute('aria-label', 'Hide music player');
  }
  intro.classList.add('leaving');
  document.body.classList.remove('locked');
  window.setTimeout(() => {
    intro.style.display = 'none';
    document.getElementById('siteHeader').classList.add('ready');
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }, 1000);
});

const revealObserver = 'IntersectionObserver' in window;
const observer = revealObserver ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }) : null;
if (!revealObserver) document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCount = document.getElementById('lightboxCount');
function showLightboxImage() {
  lightboxImage.src = activePhotos[activePhotoIndex];
  lightboxCount.textContent = `${activePhotoIndex + 1} / ${activePhotos.length}`;
}
function openLightbox(photos, index) {
  activePhotos = photos;
  activePhotoIndex = index;
  showLightboxImage();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('lightboxClose').focus();
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}
function moveLightbox(direction) {
  activePhotoIndex = (activePhotoIndex + direction + activePhotos.length) % activePhotos.length;
  showLightboxImage();
}
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('lightboxPrev').addEventListener('click', () => moveLightbox(-1));
document.getElementById('lightboxNext').addEventListener('click', () => moveLightbox(1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

const noteModal = document.getElementById('noteModal');
const noteTitle = document.getElementById('noteTitle');
const noteText = document.getElementById('noteText');
document.querySelectorAll('.little-card').forEach(card => {
  card.addEventListener('click', () => {
    noteTitle.textContent = card.querySelector('.little-title').textContent;
    noteText.textContent = card.dataset.note;
    noteModal.classList.add('open');
    noteModal.setAttribute('aria-hidden', 'false');
    document.getElementById('noteClose').focus();
  });
});
function closeNote() {
  noteModal.classList.remove('open');
  noteModal.setAttribute('aria-hidden', 'true');
}
document.getElementById('noteClose').addEventListener('click', closeNote);
noteModal.addEventListener('click', event => { if (event.target === noteModal) closeNote(); });

const musicToggle = document.getElementById('musicToggle');
const spotifyFrame = document.getElementById('spotifyFrame');
musicToggle.addEventListener('click', () => {
  const willOpen = spotifyFrame.hidden;
  spotifyFrame.hidden = !willOpen;
  musicToggle.setAttribute('aria-expanded', String(willOpen));
  musicToggle.setAttribute('aria-label', willOpen ? 'Hide music player' : 'Show music player');
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (lightbox.classList.contains('open')) closeLightbox();
    if (noteModal.classList.contains('open')) closeNote();
  }
  if (lightbox.classList.contains('open')) {
    if (event.key === 'ArrowLeft') moveLightbox(-1);
    if (event.key === 'ArrowRight') moveLightbox(1);
  }
});

// Spotify playback is requested after the visitor taps Come in; browser autoplay rules may still require Play inside the embed.
