
/* =========================================================
   JOSEPH DANIEL J. — PORTFOLIO INTERACTIONS
   Edit the image arrays below whenever you add photographs.
   ========================================================= */


/* =========================================================
   1. PROJECT / MUSIC GALLERY IMAGE LISTS
   =========================================================
   HOW TO ADD AN IMAGE:
   { src: "assets/folder/image.jpg", caption: "Image description" },

   Keep the image path inside quotation marks.
   Use the correct extension (.jpg, .jpeg, .png, .webp).
*/


// SKYTHON — Space Shooter screenshots.
const skythonImages = [
    { src: "assets/projects/skython/skython.png", caption: "SKYTHON loading screen" },
    { src: "assets/projects/skython/play.png", caption: "Gameplay screenshot" },
    { src: "assets/projects/skython/sky.png", caption: "Space level screenshot" },
    { src: "assets/projects/skython/lobby.png", caption: "Game lobby screen" },
    { src: "assets/projects/skython/gameover.png", caption: "Game-over screen" },

    // ADD MORE SKYTHON SCREENSHOTS BELOW THIS LINE.
];


// PingPong — Two-player game screenshots.
const pingpongImages = [
    { src: "assets/projects/pingpong.png", caption: "PingPong game preview" },

    // ADD MORE PINGPONG SCREENSHOTS BELOW THIS LINE.
];


// OBSTACLE-AVOIDING FIREFIGHTING BOT — TEAM BLAZE WARRIORS.
// IMPORTANT: BLAZE WARRIORS and the IoT robot car are the SAME project.
// Add every robot photograph to this one array.
const blazeImages = [
    { src: "assets/projects/iot/iot-robot-car.jpg", caption: "Firefighting robot project" },

    // ADD MORE BLAZE WARRIORS / FIREFIGHTING BOT PHOTOS BELOW THIS LINE.
];


// DIY Soundbar photographs.
const soundbarImages = [
    { src: "assets/projects/soundbar/soundbar.jpg", caption: "DIY soundbar" },
    { src: "assets/projects/soundbar/soundbar_light.jpg", caption: "DIY soundbar — lighting view" },

    // ADD MORE SOUNDBAR PHOTOS BELOW THIS LINE.
];


// Music composition, FL Studio and keyboard photographs.
const musicImages = [
    { src: "assets/music/Final.jpg", caption: "Music composition" },
    { src: "assets/music/music-composition.jpg", caption: "FL Studio workspace" },
    { src: "assets/music/event.jpg", caption: "Music / keyboard event" },

    // ADD MORE MUSIC / KEYBOARD PHOTOS BELOW THIS LINE.
];


/* =========================================================
   2. CERTIFICATE LIST
   =========================================================
   To add a certificate:
   1. Put its image inside assets/certificates/.
   2. Add a new object below.
   3. Enter its title, issuer, year and exact image path.
*/

const certificateItems = [
    {
        title: "Python for Data Science",
        issuer: "NPTEL",
        year: "2025",
        image: "assets/certificates/nptel-python.jpg"
    },

    {
        title: "Programming with Generative AI",
        issuer: "NPTEL",
        year: "2026",
        image: "assets/certificates/gen-ai.jpg"
    },

    {
        title: "MongoDB Certification",
        issuer: "MongoDB",
        year: "2026",
        image: "assets/certificates/mongodb.jpg"
    },

    {
        title: "PROTOFEST'26 — Certificate of Appreciation",
        issuer: "PSG College of Arts and Science",
        year: "2026",
        image: "assets/certificates/protofest-26.jpg"
    },

    // ADD MORE CERTIFICATES BELOW THIS LINE.
];


/* =========================================================
   3. COMBINE ALL GALLERIES
   =========================================================
   The gallery names here MUST match the data-gallery values
   used in your HTML.
*/

const galleries = {
    skython: {
        title: "SKYTHON — Space Shooter",
        images: skythonImages
    },

    pingpong: {
        title: "PingPong",
        images: pingpongImages
    },

    blaze: {
        title: "Obstacle-Avoiding Firefighting Bot — Team BLAZE WARRIORS",
        images: blazeImages
    },

    soundbar: {
        title: "DIY Soundbar",
        images: soundbarImages
    },

    music: {
        title: "Music & Composition",
        images: musicImages
    }
};


/* =========================================================
   4. MOBILE NAVIGATION
   ========================================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle?.addEventListener("click", () => {
    const isOpen = navLinks?.classList.toggle("open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navItems.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks?.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});


/* =========================================================
   5. HEADER GLASS EFFECT WHEN SCROLLING
   ========================================================= */

const siteHeader = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
    siteHeader?.classList.toggle("scrolled", window.scrollY > 20);
});


/* =========================================================
   6. REVEAL SECTIONS WHEN THEY ENTER THE SCREEN
   ========================================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


/* =========================================================
   7. ACTIVE NAVIGATION SECTION HIGHLIGHT
   ========================================================= */

const pageSections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) return;

            navItems.forEach((item) => {

                item.classList.toggle(
                    "active",
                    item.getAttribute("href") === `#${entry.target.id}`
                );

            });

        });

    }, {
        rootMargin: "-35% 0px -55% 0px"
    });

    pageSections.forEach((section) => {
        sectionObserver.observe(section);
    });

}


/* =========================================================
   8. PROJECT / MUSIC SLIDESHOW CONTROLLER
   =========================================================
   NORMAL_SLIDE_DELAY = normal automatic slideshow speed.
   HOVER_SLIDE_DELAY  = slideshow speed while hovering.

   Values are in milliseconds:
   4200 = 4.2 seconds
   1800 = 1.8 seconds
*/

const NORMAL_SLIDE_DELAY = 4200; // CHANGE NORMAL SPEED HERE.
const HOVER_SLIDE_DELAY = 1800;  // CHANGE HOVER SPEED HERE.

const slideshowStates = new Map();


/* Create slideshow navigation dots. */

function createDots(container, imageList, onSelect) {

    if (!container) return;

    container.innerHTML = "";

    imageList.forEach((image, index) => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = `slide-dot${index === 0 ? " active" : ""}`;

        dot.setAttribute("aria-label", `Show image ${index + 1}`);

        dot.addEventListener("click", () => {
            onSelect(index);
        });

        container.appendChild(dot);

    });

}


/* Update the active slideshow dot. */

function updateDots(container, activeIndex) {

    if (!container) return;

    [...container.children].forEach((dot, index) => {

        dot.classList.toggle("active", index === activeIndex);

    });

}


/* Display a selected slideshow image. */

function setSlideshowImage(card, gallery, index) {

    const imageElement = card.querySelector(".slide-image");
    const counter = card.querySelector(".slide-counter");
    const dots = card.querySelector(".slide-dots");

    if (!imageElement || !gallery.images.length) return;

    const safeIndex =
        (index + gallery.images.length) % gallery.images.length;

    const imageData = gallery.images[safeIndex];

    imageElement.classList.add("is-changing");

    imageElement.onload = () => {
        imageElement.classList.remove("is-changing");
    };

    imageElement.onerror = () => {
        imageElement.classList.remove("is-changing");
        imageElement.alt = `Image not found: ${imageData.src}`;
    };

    imageElement.src = imageData.src;
    imageElement.alt = imageData.caption || gallery.title;

    if (counter) {
        counter.textContent = `${safeIndex + 1} / ${gallery.images.length}`;
    }

    updateDots(dots, safeIndex);

    const state = slideshowStates.get(card);

    if (state) {
        state.index = safeIndex;
    }

}


/* Start or restart automatic slideshow. */

function startSlideshow(card, speed = NORMAL_SLIDE_DELAY) {

    const galleryName = card.dataset.gallery;
    const gallery = galleries[galleryName];

    if (!gallery || gallery.images.length < 2) return;

    const existing = slideshowStates.get(card);

    if (existing?.timer) {
        window.clearInterval(existing.timer);
    }

    const state = existing || {
        index: 0,
        timer: null
    };

    state.timer = window.setInterval(() => {

        setSlideshowImage(card, gallery, state.index + 1);

    }, speed);

    slideshowStates.set(card, state);

}


/* Stop automatic slideshow. */

function stopSlideshow(card) {

    const state = slideshowStates.get(card);

    if (state?.timer) {

        window.clearInterval(state.timer);
        state.timer = null;

    }

}


/* Move to previous or next image. */

function moveSlideshow(card, direction) {

    const gallery = galleries[card.dataset.gallery];
    const state = slideshowStates.get(card);

    if (!gallery || !state || gallery.images.length < 2) return;

    setSlideshowImage(card, gallery, state.index + direction);

}


/* Initialize every slideshow card in the HTML. */

document.querySelectorAll(".slideshow[data-gallery]").forEach((card) => {

    const gallery = galleries[card.dataset.gallery];

    if (!gallery || gallery.images.length === 0) return;

    const dots = card.querySelector(".slide-dots");

    const state = {
        index: 0,
        timer: null
    };

    slideshowStates.set(card, state);

    // Create the navigation dots.
    if (dots) {

        createDots(dots, gallery.images, (index) => {

            setSlideshowImage(card, gallery, index);
            startSlideshow(card);

        });

    }

    // Display the first image.
    setSlideshowImage(card, gallery, 0);

    // Start automatic slideshow.
    startSlideshow(card);

    // Faster slideshow while hovering.
    card.addEventListener("mouseenter", () => {
        startSlideshow(card, HOVER_SLIDE_DELAY);
    });

    card.addEventListener("mouseleave", () => {
        startSlideshow(card, NORMAL_SLIDE_DELAY);
    });

    // Previous image button.
    const previous = card.querySelector(".slide-prev");

    previous?.addEventListener("click", (event) => {

        event.stopPropagation();

        moveSlideshow(card, -1);
        startSlideshow(card);

    });

    // Next image button.
    const next = card.querySelector(".slide-next");

    next?.addEventListener("click", (event) => {

        event.stopPropagation();

        moveSlideshow(card, 1);
        startSlideshow(card);

    });

});


/* =========================================================
   9. GENERATE CERTIFICATE CARDS
   ========================================================= */

const certificateGrid = document.getElementById("certificateGrid");

if (certificateGrid) {

    certificateItems.forEach((certificate) => {

        const card = document.createElement("article");

        card.className = "glass-card certificate-card reveal";

        card.tabIndex = 0;

        card.setAttribute("role", "button");

        card.setAttribute(
            "aria-label",
            `View certificate: ${certificate.title}`
        );

        card.innerHTML = `
            <div class="certificate-image">

                <img
                    src="${certificate.image}"
                    alt="${certificate.title}"
                    onerror="
                        this.style.display='none';
                        this.nextElementSibling.style.display='grid';
                    "
                >

                <div
                    class="certificate-fallback"
                    style="display:none;"
                >
                    ${certificate.title}
                </div>

            </div>

            <div class="certificate-info">

                <h3>${certificate.title}</h3>

                <p>${certificate.issuer} · ${certificate.year}</p>

            </div>
        `;

        // IMPORTANT:
        // These cards are created dynamically after the page loads.
        // Add "visible" so the reveal animation does not leave them hidden.
        card.classList.add("visible");

        // Open the certificate in the gallery modal.
        const openCertificate = () => {

            openSingleImage(
                certificate.image,
                certificate.title,
                certificate.issuer
            );

        };

        card.addEventListener("click", openCertificate);

        // Keyboard accessibility.
        card.addEventListener("keydown", (event) => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                openCertificate();

            }

        });

        certificateGrid.appendChild(card);

    });

}


/* =========================================================
   10. GALLERY MODAL
   =========================================================
   Opens project photographs in a larger preview.
   Supports previous / next navigation.
*/

const galleryModal = document.getElementById("galleryModal");

const modalTitle = document.getElementById("modalTitle");
const modalEyebrow = document.getElementById("modalEyebrow");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const modalDots = document.getElementById("modalDots");

const modalPrev = document.getElementById("modalPrev");
const modalNext = document.getElementById("modalNext");

let activeGallery = null;
let activeGalleryIndex = 0;


/* Display an image inside the modal. */

function showModalImage(index) {

    if (!activeGallery || activeGallery.images.length === 0) return;

    activeGalleryIndex =
        (index + activeGallery.images.length) % activeGallery.images.length;

    const imageData = activeGallery.images[activeGalleryIndex];

    modalImage.src = imageData.src;
    modalImage.alt = imageData.caption || activeGallery.title;

    modalCaption.textContent = imageData.caption || "";

    updateDots(modalDots, activeGalleryIndex);

}


/* Open a project or music gallery. */

function openGallery(galleryName) {

    const gallery = galleries[galleryName];

    if (!gallery || gallery.images.length === 0) {

        window.alert(
            "No photographs have been added to this gallery yet. Add image paths in the matching array in script.js."
        );

        return;

    }

    activeGallery = gallery;
    activeGalleryIndex = 0;

    modalTitle.textContent = gallery.title;
    modalEyebrow.textContent = "PROJECT / PHOTO GALLERY";

    createDots(modalDots, gallery.images, showModalImage);

    showModalImage(0);

    galleryModal.classList.add("open");

    galleryModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

}


/* Open one certificate image in the same modal. */

function openSingleImage(imagePath, title, issuer) {

    activeGallery = {

        title: title,

        images: [
            {
                src: imagePath,
                caption: issuer
            }
        ]

    };

    activeGalleryIndex = 0;

    modalTitle.textContent = title;
    modalEyebrow.textContent = "CERTIFICATE PREVIEW";

    createDots(modalDots, activeGallery.images, showModalImage);

    showModalImage(0);

    galleryModal.classList.add("open");

    galleryModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

}


/* Close the gallery modal. */

function closeGallery() {

    galleryModal.classList.remove("open");

    galleryModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

}


/* Connect project gallery buttons. */

document.querySelectorAll(".open-gallery").forEach((button) => {

    button.addEventListener("click", () => {

        openGallery(button.dataset.gallery);

    });

});


/* Connect close buttons and modal background. */

document.querySelectorAll("[data-close-gallery]").forEach((element) => {

    element.addEventListener("click", closeGallery);

});


/* Previous and next buttons inside the modal. */

modalPrev?.addEventListener("click", () => {

    showModalImage(activeGalleryIndex - 1);

});

modalNext?.addEventListener("click", () => {

    showModalImage(activeGalleryIndex + 1);

});


/* =========================================================
   11. KEYBOARD CONTROLS FOR THE OPEN GALLERY
   ========================================================= */

document.addEventListener("keydown", (event) => {

    if (!galleryModal?.classList.contains("open")) return;

    if (event.key === "Escape") {
        closeGallery();
    }

    if (event.key === "ArrowLeft") {
        showModalImage(activeGalleryIndex - 1);
    }

    if (event.key === "ArrowRight") {
        showModalImage(activeGalleryIndex + 1);
    }

});


/* =========================================================
   12. RESUME BUTTON
   =========================================================
   Currently a placeholder. Connect your actual resume later.
*/

const resumeButton = document.getElementById("resumeButton");

resumeButton?.addEventListener("click", () => {

    window.alert("Your resume will be available here soon.");

});


/* =========================================================
   13. AUTOMATIC FOOTER YEAR
   ========================================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================================
   END OF PORTFOLIO JAVASCRIPT
   ========================================================= */
