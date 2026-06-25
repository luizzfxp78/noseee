/* =========================================================
   CONFIGURACIÓN FÁCIL DE EDITAR
   Cambia aquí el nombre, fecha, mensaje, fotos y canción.
========================================================= */
const CONFIG = {
  personName: "Name",
  personalDate: "04-14-05",

  mainMessage: `[change the message] Happy birthday! Wishing you a day filled with laughter, good vibes, and all the little things that make you genuinely happy. I hope today reminds you how special you are, how much light you bring into the lives of the people around you, and how many beautiful moments are still waiting for you.

May this new year of your life bring peace to your heart, courage for your dreams, and reasons to smile even on ordinary days. You deserve love that feels safe, joy that feels endless, and memories that stay warm forever.`,

  affirmations: [
    "You are kind in ways that truly matter.",
    "You are strong, even when things get difficult.",
    "You are thoughtful and always consider others.",
    "You are capable of achieving your goals.",
    "You are unique, and that’s your power.",
    "You are growing into the best version of yourself."
  ],

  photos: [
    "img/photo1.jpg",
    "img/photo2.jpg",
    "img/photo3.jpg",
    "img/photo4.jpg",
    "img/photo5.jpg",
    "img/photo6.jpg"
  ],

  /*
    Fotos para el carrusel vertical de la sección Memories.
    Puedes agregar todas las que quieras:
    "img/photo7.jpg", "img/photo8.jpg", "img/photo9.jpg", etc.
  */
  carouselPhotos: [
    "img/photo1.jpg",
    "img/photo2.jpg",
    "img/photo3.jpg",
    "img/photo4.jpg",
    "img/photo5.jpg",
    "img/photo6.jpg",
    "img/photo7.jpg",
    "img/photo8.jpg",
    "img/photo9.jpg",
    "img/photo10.jpg",
    "img/photo11.jpg",
    "img/photo12.jpg"
  ],

  song: "music/song.mp3",
  songCover: "img/song-cover.jpg",
  backgroundImage: "img/background.jpg"
};

/* =========================================================
   UTILIDADES BÁSICAS
========================================================= */
const screens = document.querySelectorAll(".screen");
const goButtons = document.querySelectorAll("[data-go]");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");

let confettiPieces = [];
let confettiAnimationId = null;

function showScreen(screenId) {
  screens.forEach(screen => {
    screen.classList.toggle("active", screen.id === screenId);
  });

  // Activa animaciones especiales cuando se entra a una sección.
  if (screenId === "flowerScreen") {
    restartPeonyAnimation();
    revealAffirmations();
  }

  if (screenId === "finalScreen") {
    launchConfetti(90);
  }
}

function safeImageHTML(src, label) {
  /*
    Usamos onerror para que el sitio funcione aunque todavía
    no hayas agregado imágenes reales en la carpeta img.
  */
  return `
    <img
      src="${src}"
      alt="${label}"
      onerror="this.replaceWith(createPhotoPlaceholder('${label}'))"
    />
  `;
}

function createPhotoPlaceholder(label) {
  const div = document.createElement("div");
  div.className = "photo-placeholder";
  div.textContent = label;
  return div;
}

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

/* =========================================================
   CARGAR DATOS PERSONALIZABLES EN LA PÁGINA
========================================================= */
function applyConfig() {
  document.querySelectorAll("[data-person-name]").forEach(el => {
    el.textContent = CONFIG.personName;
  });

  document.querySelectorAll("[data-person-date]").forEach(el => {
    el.textContent = CONFIG.personalDate;
  });

  const message = document.getElementById("birthdayMessage");
  if (message) {
    message.innerHTML = CONFIG.mainMessage.replace(/\n/g, "<br><br>");
  }

  const audioSource = document.querySelector("#birthdayAudio source");
  if (audioSource) {
    audioSource.src = CONFIG.song;
  }

  const albumCover = document.getElementById("albumCover");
  if (albumCover) {
    albumCover.style.backgroundImage = `
      linear-gradient(rgba(70, 5, 20, .18), rgba(70, 5, 20, .18)),
      url("${CONFIG.songCover}"),
      linear-gradient(135deg, #ffd6de, #d8a83f)
    `;
  }
}

/* =========================================================
   NAVEGACIÓN ENTRE SECCIONES
========================================================= */
goButtons.forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.go;
    showScreen(target);
  });
});

/* =========================================================
   ANIMACIÓN DEL SOBRE INICIAL
========================================================= */
const openSeal = document.getElementById("openSeal");
const envelopeWrap = document.getElementById("envelopeWrap");

openSeal.addEventListener("click", () => {
  const envelope = envelopeWrap.querySelector(".envelope");
  envelope.classList.add("open");

  launchConfetti(70);

  setTimeout(() => {
    showScreen("greetingScreen");
  }, 1150);
});

/* =========================================================
   CORAZONES FLOTANTES
========================================================= */
function createFloatingHeart() {
  const container = document.getElementById("floatingDecor");
  const heart = document.createElement("span");
  const symbols = ["♥", "♡", "💗", "✨"];

  heart.className = "float-heart";
  heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  heart.style.left = `${randomBetween(2, 98)}vw`;
  heart.style.fontSize = `${randomBetween(15, 30)}px`;
  heart.style.animationDuration = `${randomBetween(5, 9)}s`;
  heart.style.setProperty("--drift", `${randomBetween(-70, 70)}px`);

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9500);
}

setInterval(createFloatingHeart, 850);

/* =========================================================
   MENSAJE: TIRA DE FOTOS
========================================================= */
function renderMessagePhotoStrip() {
  const strip = document.getElementById("messagePhotoStrip");
  if (!strip) return;

  strip.innerHTML = "";

  CONFIG.photos.slice(0, 3).forEach((photo, index) => {
    const item = document.createElement("div");
    item.className = "strip-photo";
    item.style.setProperty("--rotate", `${[-4, 3, -2][index]}deg`);
    item.innerHTML = safeImageHTML(photo, `Photo ${index + 1}`);
    strip.appendChild(item);
  });
}

/* =========================================================
   FLOWER: ANIMACIÓN DEL RAMO DE PEONÍAS
   Reinicia la construcción de tallos, hojas, papel y pétalos.
========================================================= */
function restartPeonyAnimation() {
  const bouquet = document.getElementById("peonyBouquet");
  if (!bouquet) return;

  bouquet.classList.add("rebuild");

  requestAnimationFrame(() => {
    bouquet.classList.remove("rebuild");
  });
}

/* =========================================================
   FLOWER: FRASES EN ETIQUETAS
========================================================= */
function renderAffirmations() {
  const wrapper = document.getElementById("affirmations");
  if (!wrapper) return;

  wrapper.innerHTML = "";

  CONFIG.affirmations.forEach((text, index) => {
    const note = document.createElement("div");
    note.className = "affirmation-note";
    note.textContent = text;
    note.style.setProperty("--delay", `${index * 0.14}s`);
    note.style.setProperty("--rotate", `${[-3, 2, -1, 3, -2, 1][index % 6]}deg`);
    wrapper.appendChild(note);
  });
}

function revealAffirmations() {
  document.querySelectorAll(".affirmation-note").forEach(note => {
    note.classList.remove("show");
    void note.offsetWidth; // Reinicia animación
    note.classList.add("show");
  });
}

/* =========================================================
   CAKE: CONFETI Y DESEO
========================================================= */
const cakeButton = document.getElementById("cakeButton");
const wishMessage = document.getElementById("wishMessage");

cakeButton.addEventListener("click", () => {
  wishMessage.textContent = "Your wish is on its way ✨";
  launchConfetti(140);
});

/* =========================================================
   MEMORIES: COLLAGE Y MODAL
========================================================= */
function renderMemories() {
  const collage = document.getElementById("polaroidCollage");
  const film = document.getElementById("verticalFilm");
  if (!collage || !film) return;

  collage.innerHTML = "";
  film.innerHTML = "";

  const positions = [
    { left: "7%", top: "20px", rotate: "-4deg" },
    { left: "33%", top: "60px", rotate: "3deg" },
    { left: "58%", top: "18px", rotate: "-2deg" },
    { left: "17%", top: "280px", rotate: "3deg" },
    { left: "45%", top: "315px", rotate: "-3deg" },
    { left: "68%", top: "260px", rotate: "2deg" }
  ];

  CONFIG.photos.forEach((photo, index) => {
    const card = document.createElement("figure");
    card.className = "polaroid";
    card.style.left = positions[index % positions.length].left;
    card.style.top = positions[index % positions.length].top;
    card.style.setProperty("--rotate", positions[index % positions.length].rotate);

    card.innerHTML = `
      <button type="button" aria-label="Open memory photo ${index + 1}">
        ${safeImageHTML(photo, `Photo ${index + 1}`)}
        <span class="caption">memory ${index + 1}</span>
      </button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      openPhotoModal(photo, `Photo ${index + 1}`);
    });

    collage.appendChild(card);
  });

  /*
    Carrusel vertical:
    - Usa CONFIG.carouselPhotos.
    - Duplica las fotos para crear un loop infinito suave.
    - Puedes agregar más rutas en CONFIG.carouselPhotos sin tocar el HTML.
  */
  const carouselPhotos = CONFIG.carouselPhotos && CONFIG.carouselPhotos.length
    ? CONFIG.carouselPhotos
    : CONFIG.photos;

  const track = document.createElement("div");
  track.className = "film-track";

  const loopPhotos = [...carouselPhotos, ...carouselPhotos];

  loopPhotos.forEach((photo, index) => {
    const shotButton = document.createElement("button");
    shotButton.className = "film-shot";
    shotButton.type = "button";
    shotButton.setAttribute("aria-label", `Open carousel memory ${index + 1}`);
    shotButton.innerHTML = safeImageHTML(photo, `Memory ${index + 1}`);

    shotButton.addEventListener("click", () => {
      const realIndex = index % carouselPhotos.length;
      openPhotoModal(carouselPhotos[realIndex], `Memory ${realIndex + 1}`);
    });

    track.appendChild(shotButton);
  });

  film.appendChild(track);
}

const modal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");
const closeModal = document.getElementById("closeModal");

function openPhotoModal(src, label) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  modalImage.src = src;
  modalImage.alt = label;
  modalImage.onerror = () => {
    modalImage.removeAttribute("src");
    modalImage.alt = `${label} placeholder`;
  };
}

function closePhotoModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

closeModal.addEventListener("click", closePhotoModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closePhotoModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closePhotoModal();
  }
});

/* =========================================================
   MUSIC: PLAY / PAUSE Y VINILO GIRANDO
========================================================= */
const playPauseBtn = document.getElementById("playPauseBtn");
const audio = document.getElementById("birthdayAudio");
const vinyl = document.getElementById("vinylRecord");

playPauseBtn.addEventListener("click", async () => {
  try {
    if (audio.paused) {
      await audio.play();
      vinyl.classList.add("playing");
      playPauseBtn.textContent = "Pause";
    } else {
      audio.pause();
      vinyl.classList.remove("playing");
      playPauseBtn.textContent = "Play";
    }
  } catch (error) {
    /*
      Si no existe music/song.mp3, el diseño igual funciona.
      Solo mostramos un mensaje amigable.
    */
    playPauseBtn.textContent = "Audio not found";
    vinyl.classList.remove("playing");

    setTimeout(() => {
      playPauseBtn.textContent = "Play";
    }, 1600);
  }
});

audio.addEventListener("ended", () => {
  vinyl.classList.remove("playing");
  playPauseBtn.textContent = "Play";
});

/* =========================================================
   CONFETI CON CANVAS
========================================================= */
function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti(amount = 100) {
  const colors = ["#fff4df", "#d8a83f", "#ff9db5", "#9f1b32", "#ffd6de"];

  for (let i = 0; i < amount; i++) {
    confettiPieces.push({
      x: randomBetween(0, confettiCanvas.width),
      y: randomBetween(-80, -10),
      size: randomBetween(5, 11),
      speedY: randomBetween(2.5, 6),
      speedX: randomBetween(-1.5, 1.5),
      rotation: randomBetween(0, 360),
      rotationSpeed: randomBetween(-8, 8),
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    });
  }

  if (!confettiAnimationId) {
    animateConfetti();
  }
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiPieces.forEach(piece => {
    piece.y += piece.speedY;
    piece.x += piece.speedX;
    piece.rotation += piece.rotationSpeed;
    piece.life -= 0.004;

    ctx.save();
    ctx.globalAlpha = Math.max(piece.life, 0);
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.65);
    ctx.restore();
  });

  confettiPieces = confettiPieces.filter(piece => {
    return piece.y < confettiCanvas.height + 40 && piece.life > 0;
  });

  if (confettiPieces.length > 0) {
    confettiAnimationId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimationId = null;
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

/* =========================================================
   INICIALIZACIÓN
========================================================= */
applyConfig();
renderMessagePhotoStrip();
renderAffirmations();
renderMemories();

/*
  Nota:
  Para personalizar:
  1. Cambia CONFIG.personName y CONFIG.personalDate.
  2. Cambia CONFIG.mainMessage.
  3. Reemplaza fotos en /img/photo1.jpg, /img/photo2.jpg...
  4. Coloca una canción en /music/song.mp3.
*/
