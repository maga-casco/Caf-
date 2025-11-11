// ======== Carrusel ========
document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelector(".carousel .slides");
  const slideItems = document.querySelectorAll(".carousel .slide");
  const prevBtn = document.querySelector(".carousel .prev");
  const nextBtn = document.querySelector(".carousel .next");
  let currentIndex = 0;
  const totalSlides = slideItems.length;
  let autoPlayInterval;

  function showSlide(index) {
    // Ajuste de índice circular
    if (index < 0) currentIndex = totalSlides - 1;
    else if (index >= totalSlides) currentIndex = 0;
    else currentIndex = index;

    // Mueve el contenedor
    slides.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  // Botones
  prevBtn.addEventListener("click", () => {
    showSlide(currentIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    showSlide(currentIndex + 1);
  });

  // Autoplay cada 4 segundos
  function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
      showSlide(currentIndex + 1);
    }, 4000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // Pausar al pasar el mouse
  const carousel = document.querySelector(".carousel");
  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);

  startAutoPlay(); // Inicia autoplay
});

// ======== Sidebar Colapsable (mobile) ========

// Crear botón para mobile dinámicamente
const sidebar = document.querySelector(".sidebar");
const mobileToggle = document.createElement("button");
mobileToggle.textContent = "☰ Menú";
mobileToggle.classList.add("mobile-toggle");
document.body.insertBefore(mobileToggle, sidebar);

// Mostrar/Ocultar sidebar en mobile
mobileToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Ocultar sidebar al hacer clic en un enlace (solo en mobile)
document.querySelectorAll(".sidebar a").forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.remove("active");
    }
  });
});
