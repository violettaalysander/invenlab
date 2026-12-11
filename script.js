document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const toggle = document.getElementById("sidebarToggle");
    const toast = document.getElementById("demoToast");
    let toastTimer;

    if (toggle && sidebar) {
        toggle.addEventListener("click", () => {
            sidebar.classList.toggle("open");
        });
    }

    document.querySelectorAll("[data-demo-action]").forEach((element) => {
        element.addEventListener("click", (event) => {
            event.preventDefault();
            toast.textContent = "Maaf, ini versi demo. Fitur tersebut merupakan milik perusahaan dan tidak tersedia pada pratinjau.";
            toast.classList.add("show");
            window.clearTimeout(toastTimer);
            toastTimer = window.setTimeout(() => {
                toast.classList.remove("show");
            }, 3500);
        });
    });

    document.querySelectorAll('.nav-menu a[href^="#"]:not([data-demo-action])').forEach((link) => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-menu a").forEach((item) => {
                item.classList.remove("active");
            });
            link.classList.add("active");
            if (window.innerWidth <= 880 && sidebar) {
                sidebar.classList.remove("open");
            }
        });
    });
});
