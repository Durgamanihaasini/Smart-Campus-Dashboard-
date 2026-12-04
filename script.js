 // Get the theme button
const themeButton = document.getElementById("theme-toggle");


// Check the previously saved theme
const savedTheme = localStorage.getItem("theme");


// Apply the saved theme or default to light mode
if (savedTheme === "dark") {

    document.documentElement.setAttribute("data-theme", "dark");

    themeButton.textContent = "☀️ Light Mode";

    themeButton.setAttribute("aria-pressed", "true");

} else {

    document.documentElement.setAttribute("data-theme", "light");

    themeButton.textContent = "🌙 Dark Mode";

    themeButton.setAttribute("aria-pressed", "false");

}


// Theme toggle button
themeButton.addEventListener("click", function () {

    // Check the current theme
    const currentTheme =
        document.documentElement.getAttribute("data-theme");


    // Switch between light and dark themes
    if (currentTheme === "light") {

        document.documentElement.setAttribute("data-theme", "dark");

        themeButton.textContent = "☀️ Light Mode";

        themeButton.setAttribute("aria-pressed", "true");

        localStorage.setItem("theme", "dark");

    } else {

        document.documentElement.setAttribute("data-theme", "light");

        themeButton.textContent = "🌙 Dark Mode";

        themeButton.setAttribute("aria-pressed", "false");

        localStorage.setItem("theme", "light");

    }

});
