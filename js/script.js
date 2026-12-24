const menuIcon = document.querySelector('#menu-icon')
const navLinks = document.querySelector('.nav-links')

menuIcon.onclick =()=>{
    navLinks.classList.toggle('active');
}


// THEME TOGGLE

const themeToggle = document.querySelector("#theme-toggle");

const themes = ["system", "light", "dark"];

const icons = {
    system: '<i class="fa-solid fa-desktop"></i>',
    light: '<i class="fa-regular fa-sun"></i>',
    dark: '<i class="fa-regular fa-moon"></i>'
};

// Load saved theme
let currentTheme = localStorage.getItem("theme") || "system";

function applyTheme(theme) {

    if (theme === "system") {

        const systemDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

        document.documentElement.setAttribute(
            "data-theme",
            systemDark ? "dark" : "light"
        );

    } else {

        document.documentElement.setAttribute(
            "data-theme",
            theme
        );
    }

    themeToggle.innerHTML = icons[theme];

    localStorage.setItem("theme", theme);
}

// Click to cycle through themes
themeToggle.addEventListener("click", () => {

    let currentIndex = themes.indexOf(currentTheme);

    currentIndex = (currentIndex + 1) % themes.length;

    currentTheme = themes[currentIndex];

    applyTheme(currentTheme);
});

// Apply theme on page load
applyTheme(currentTheme);