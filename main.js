(() => {
  const slides = Array.from(document.querySelectorAll(".slide-frame img"));

  if (!slides.length) {
    return;
  }

  const lightbox = document.createElement("div");
  lightbox.className = "slide-lightbox";
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.innerHTML = `
    <button class="slide-lightbox__close" type="button" aria-label="Close enlarged slide">&times;</button>
    <div class="slide-lightbox__stage" role="dialog" aria-modal="true" aria-label="Enlarged portfolio slide">
      <img class="slide-lightbox__image" src="" alt="">
      <p class="slide-lightbox__caption"></p>
    </div>
  `;

  document.body.appendChild(lightbox);

  const image = lightbox.querySelector(".slide-lightbox__image");
  const caption = lightbox.querySelector(".slide-lightbox__caption");
  const closeButton = lightbox.querySelector(".slide-lightbox__close");
  let activeSlide = null;

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");

    if (activeSlide) {
      activeSlide.focus({ preventScroll: true });
      activeSlide = null;
    }
  };

  const openLightbox = (slide) => {
    activeSlide = slide;
    image.src = slide.currentSrc || slide.src;
    image.alt = slide.alt || "Portfolio slide";
    caption.textContent =
      slide.closest(".slide-frame")?.querySelector("figcaption")?.textContent?.trim() || "";

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    closeButton.focus({ preventScroll: true });
  };

  slides.forEach((slide) => {
    slide.setAttribute("tabindex", "0");
    slide.setAttribute("role", "button");
    slide.setAttribute("aria-label", `Open enlarged view: ${slide.alt || "portfolio slide"}`);

    slide.addEventListener("click", () => openLightbox(slide));
    slide.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(slide);
      }
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  image.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
})();
