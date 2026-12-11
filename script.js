
// =================================
// 1. MOBILE NAVIGATION
// =================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =================================
// 2. DARK AND LIGHT MODE
// =================================

const themeToggle = document.getElementById("themeToggle");


// Check previously saved theme

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {

    document.body.classList.add("light-mode");

    themeToggle.textContent = "☀️";

} else {

    themeToggle.textContent = "🌙";

}


// Change theme when button is clicked

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    const isLight =
        document.body.classList.contains("light-mode");

    themeToggle.textContent = isLight ? "☀️" : "🌙";

    localStorage.setItem(
        "portfolioTheme",
        isLight ? "light" : "dark"
    );

});

// =================================
// IMAGE GALLERY PREVIEW
// =================================

const galleryImages = document.querySelectorAll(
    ".gallery-item img"
);

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        const preview = document.createElement("div");

        preview.className = "image-preview";

        preview.innerHTML = `
            <button class="preview-close"
                    aria-label="Close image preview">
                &times;
            </button>

            <img src="${image.src}"
                 alt="${image.alt}">
        `;

        document.body.appendChild(preview);

        const closeButton =
            preview.querySelector(".preview-close");

        closeButton.addEventListener("click", () => {
            preview.remove();
        });

        preview.addEventListener("click", event => {
            if (event.target === preview) {
                preview.remove();
            }
        });

        document.addEventListener("keydown", function closeOnEscape(event) {
            if (event.key === "Escape") {
                preview.remove();
                document.removeEventListener(
                    "keydown",
                    closeOnEscape
                );
            }
        });

    });

});
