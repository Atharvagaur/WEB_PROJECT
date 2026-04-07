function loadPage(page, clickedItem) {
    document.getElementById("frame").src = page;
    fetch(page)
        .then(response => response.text())
        .then(data => {
            const codeEl = document.getElementById("code");
            codeEl.textContent = data;
            codeEl.removeAttribute("data-highlighted");
            hljs.highlightElement(codeEl);
        })
}
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
    document.querySelector(".container").classList.toggle("shift");
}