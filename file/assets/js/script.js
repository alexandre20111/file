document.addEventListener("DOMContentLoaded", () => {

    const pages = document.querySelectorAll("section");
    const links = document.querySelectorAll("nav a");

    function showPage(id) {
        pages.forEach(page => page.style.display = "none");

        const target = document.getElementById(id);
        if (target) {
            target.style.display = "block";
        }
    }

    links.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            const id = link.getAttribute("href").replace("#", "");
            showPage(id);
        });
    });

    showPage("videos");
});

