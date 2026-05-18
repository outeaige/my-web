document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("ready");
  const slider = document.querySelector(".home-slider");
  if (slider) {
    const slides = [...slider.querySelectorAll(".home-slide")];
    const dots = [...slider.querySelectorAll(".home-dots button")];
    let current = 0;
    const show = (next) => {
      current = (next + slides.length) % slides.length;
      slides.forEach((slide, index) => slide.classList.toggle("is-active", index === current));
      dots.forEach((dot, index) => dot.classList.toggle("is-active", index === current));
    };
    dots.forEach((dot, index) => dot.addEventListener("click", () => show(index)));
    if (slides.length > 1) setInterval(() => show(current + 1), 4200);
  }
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const status = contactForm.querySelector(".form-status");
      if (status) status.textContent = "已收到您的预约资料，我们将尽快与您联系。";
    });
  }
  document.querySelectorAll(".gallery-item img").forEach((image) => {
    image.addEventListener("click", () => openLightbox(image));
  });
  function openLightbox(startImage) {
    const images = [...document.querySelectorAll(".gallery-item img")];
    let current = Math.max(0, images.indexOf(startImage));
    const overlay = document.createElement("div");
    overlay.className = "image-overlay";
    overlay.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close"></button><button class="lightbox-prev" type="button" aria-label="Previous">&lsaquo;</button><img alt=""><button class="lightbox-next" type="button" aria-label="Next">&rsaquo;</button><button class="lightbox-expand" type="button" aria-label="Expand">↗</button>';
    const img = overlay.querySelector("img");
    const show = (next) => {
      current = (next + images.length) % images.length;
      img.classList.remove("is-visible");
      setTimeout(() => {
        img.src = images[current].currentSrc;
        img.alt = images[current].alt || "";
        img.onload = () => img.classList.add("is-visible");
      }, 120);
    };
    overlay.querySelector(".lightbox-close").addEventListener("click", () => overlay.remove());
    overlay.querySelector(".lightbox-prev").addEventListener("click", () => show(current - 1));
    overlay.querySelector(".lightbox-next").addEventListener("click", () => show(current + 1));
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) overlay.remove();
    });
    document.addEventListener("keydown", function onKey(event) {
      if (!document.body.contains(overlay)) return document.removeEventListener("keydown", onKey);
      if (event.key === "Escape") overlay.remove();
      if (event.key === "ArrowLeft") show(current - 1);
      if (event.key === "ArrowRight") show(current + 1);
    });
    document.body.appendChild(overlay);
    show(current);
  }
});

const style = document.createElement("style");
style.textContent = ".image-overlay{position:fixed;inset:0;z-index:99;background:#fff;border:0;padding:52px 180px;display:flex;align-items:center;justify-content:center}.image-overlay img{max-width:100%;max-height:100%;object-fit:contain;opacity:0;transition:opacity .35s ease}.image-overlay img.is-visible{opacity:1}.lightbox-close{position:fixed;right:28px;top:24px;width:32px;height:32px;border:0;background:transparent;cursor:pointer}.lightbox-close:before,.lightbox-close:after{content:'';position:absolute;left:15px;top:0;width:1px;height:34px;background:#333}.lightbox-close:before{transform:rotate(45deg)}.lightbox-close:after{transform:rotate(-45deg)}.lightbox-prev,.lightbox-next{position:fixed;top:50%;transform:translateY(-50%);border:0;background:transparent;font-size:48px;color:#444;cursor:pointer}.lightbox-prev{left:28px}.lightbox-next{right:28px}.lightbox-expand{position:fixed;left:14px;top:18px;border:0;background:transparent;font-size:22px;color:#333}";
document.head.appendChild(style);
