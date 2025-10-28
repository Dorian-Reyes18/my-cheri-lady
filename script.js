document.addEventListener("DOMContentLoaded", () => {
  const music = document.getElementById("background-music");
  const musicBtn = document.getElementById("music-btn");
  const animationArea = document.getElementById("animation-area");
  let isPlaying = false; // Controla el estado de la música

  // --- 1. Control de la Música ---
  musicBtn.addEventListener("click", () => {
    if (isPlaying) {
      music.pause();
      musicBtn.innerHTML = '<i class="fas fa-play"></i>'; // Icono de Play
    } else {
      // Intenta reproducir el audio. Puede fallar si el navegador lo bloquea sin interacción.
      music.play().catch((error) => {
        console.log(
          "El navegador bloqueó la reproducción automática. Esperando otra interacción."
        );
        // Podrías mostrar un mensaje al usuario aquí si quieres.
      });
      musicBtn.innerHTML = '<i class="fas fa-pause"></i>'; // Icono de Pausa
    }
    isPlaying = !isPlaying;
  });

  // --- 2. Animación de Corazones y Flores ---
  const items = [
    '<i class="fas fa-heart"></i>',
    "🌸",
    "🌷",
    '<i class="fas fa-heart"></i>',
  ];
  const minSize = 1;
  const maxSize = 2.5;
  const count = 30; // Número de elementos animados

  function createAnimatedItem() {
    const item = document.createElement("div");
    item.classList.add("animated-item");

    // Selecciona un elemento al azar (Corazón, Orquídea, Tulipán)
    item.innerHTML = items[Math.floor(Math.random() * items.length)];

    // Tamaño aleatorio para un efecto más natural
    const size = Math.random() * (maxSize - minSize) + minSize;
    item.style.fontSize = `${size}em`;

    // Posición inicial aleatoria en el eje X
    item.style.left = `${Math.random() * 100}vw`;

    // Duración de la animación aleatoria para desfase
    const duration = Math.random() * 8 + 10; // Entre 10s y 18s
    item.style.animationDuration = `${duration}s`;

    // Retraso de la animación para que aparezcan escalonadamente
    const delay = Math.random() * 15;
    item.style.animationDelay = `${delay}s`;

    // Variables CSS para el efecto de balanceo
    item.style.setProperty("--sway-distance", `${Math.random() * 50 - 25}px`);
    item.style.setProperty("--sway-rotation", `${Math.random() * 20 - 10}deg`);

    // Al terminar la animación, se elimina y se crea uno nuevo para un loop infinito
    item.addEventListener("animationend", () => {
      item.remove();
      animationArea.appendChild(createAnimatedItem()); // Crea el reemplazo
    });

    return item;
  }

  // Llenar el área de animación con el número inicial de elementos
  for (let i = 0; i < count; i++) {
    animationArea.appendChild(createAnimatedItem());
  }
});
