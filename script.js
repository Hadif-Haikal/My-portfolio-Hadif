/* =====================================================
   HADIF HAIKAL PERSONAL WEBSITE - script.js
   Satu fail JavaScript untuk semua page.
   Setiap bahagian akan jalan kalau elemennya wujud
   pada page tersebut sahaja.
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {
    initMobileMenu();
    initGalleryLightbox();
    initHomeTimer();
});


/* MOBILE MENU (about & experience) */

function initMobileMenu() {
    const toggleButton = document.querySelector(".menu-toggle");
    const navLinks = document.getElementById("navLinks");

    if (!toggleButton || !navLinks) return;

    toggleButton.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("show");
        toggleButton.setAttribute("aria-expanded", isOpen);
    });
}


/* GALLERY IMAGE LIGHTBOX (gallery) */

function initGalleryLightbox() {
    const lightbox = document.getElementById("imageLightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    if (!lightbox || !lightboxImage) return;

    function openImage(image) {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.style.display = "flex";
    }

    function closeImage() {
        lightbox.style.display = "none";
    }

    // Click a gallery photo to enlarge it
    document.querySelectorAll(".gallery-card img").forEach(function (image) {
        image.addEventListener("click", function () {
            openImage(image);
        });
    });

    // Click anywhere on the dark background (or the X) to close
    lightbox.addEventListener("click", closeImage);

    // Press ESC to close
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeImage();
    });
}


/* HOME TIMER (index) */

function initHomeTimer() {
    const timerEl = document.getElementById("visitTimer");
    const clockEl = document.getElementById("liveClock");

    if (!timerEl || !clockEl) return;

    const startTime = Date.now();

    function pad(n) {
        return String(n).padStart(2, "0");
    }

    function update() {
        const total = Math.floor((Date.now() - startTime) / 1000);
        timerEl.textContent =
            pad(Math.floor(total / 3600)) + ":" +
            pad(Math.floor((total % 3600) / 60)) + ":" +
            pad(total % 60);

        clockEl.textContent = new Date().toLocaleTimeString("en-GB");
    }

    update();
    setInterval(update, 1000);
}
