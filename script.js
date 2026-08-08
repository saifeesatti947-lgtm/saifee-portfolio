function toggleMenu() {
    const menu = document.querySelector("nav ul");
    menu.classList.toggle("active");
}

document.querySelectorAll("nav ul a").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelector("nav ul").classList.remove("active");
    });
});