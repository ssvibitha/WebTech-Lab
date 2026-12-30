function toggleTheme() {
    const themeBtn = document.getElementById("theme-button");
    const bodyElement = document.body;
    const isDarkMode = bodyElement.classList.toggle("dark-mode");
    if (isDarkMode) {
        themeBtn.textContent = "Switch to Light Mode"
    } else {
        themeBtn.textContent = "Switch to Dark Mode"
    }
}