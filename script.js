const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const servicesToggle = document.getElementById("servicesToggle");
const servicesDropdown = document.getElementById("servicesDropdown");

if (menuToggle && navMenu) {
    if (!navMenu.querySelector(".nav-head")) {
        navMenu.insertAdjacentHTML("afterbegin", '<div class="nav-head"><a class="nav-logo" href="index.html"><img src="assets/UPGOTECH-W.png" alt="UPGO Technologies"></a><button class="nav-close" type="button" aria-label="Close menu"><span></span><span></span></button></div>');
    }
    const closeMenu = () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open menu");
    };
    menuToggle.addEventListener("click", () => {
        const open = navMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    navMenu.querySelector(".nav-close").addEventListener("click", closeMenu);
}

if (servicesToggle && servicesDropdown) {
    servicesToggle.addEventListener("click", (event) => {
        event.preventDefault();
        const open = servicesDropdown.classList.toggle("open");
        servicesToggle.setAttribute("aria-expanded", String(open));
    });
}

document.querySelectorAll(".stats").forEach((section) => {
    const counters = [...section.querySelectorAll("[data-count]")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paint = (el, value) => {
        el.textContent = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + "+";
    };
    if (reduce) {
        counters.forEach((el) => paint(el, Number(el.dataset.count)));
        return;
    }
    let frame = 0;
    let visible = false;
    const reset = () => {
        cancelAnimationFrame(frame);
        counters.forEach((el) => paint(el, 0));
    };
    const start = () => {
        cancelAnimationFrame(frame);
        const began = performance.now();
        const tick = (now) => {
            const progress = Math.min(1, (now - began) / 900);
            counters.forEach((el) => paint(el, Math.round(Number(el.dataset.count) * progress)));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
    };
    reset();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                if (visible) return;
                visible = true;
                start();
                return;
            }
            if (!visible) return;
            visible = false;
            reset();
        });
    }, { threshold: 0.4 });
    observer.observe(section);
});

const currentPage = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".footer-links a, .nav > a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) link.classList.add("is-current");
});

const servicePages = ["services.html", "responsive-web-design.html", "ui-ux-design.html", "landing-page-design.html", "wordpress-development.html", "logos-and-branding.html", "print-designs.html"];
if (servicePages.includes(currentPage)) {
    document.querySelector(".dropdown-toggle")?.classList.add("is-current");
}

document.querySelectorAll(".legal").forEach((legal) => {
    if (legal.querySelector(".to-top")) return;
    legal.insertAdjacentHTML("beforeend", '<a class="to-top" href="#top" aria-label="Scroll to top"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M34.9 289.5l-22.2-22.2c-9.4-9.4-9.4-24.6 0-33.9L207 39c9.4-9.4 24.6-9.4 33.9 0l194.3 194.3c9.4 9.4 9.4 24.6 0 33.9L413 289.4c-9.5 9.5-25 9.3-34.3-.4L264 168.6V456c0 13.3-10.7 24-24 24h-32c-13.3 0-24-10.7-24-24V168.6L69.2 289.1c-9.3 9.8-24.8 10-34.3.4z"/></svg></a>');
});

const toggleTop = () => {
    document.querySelectorAll(".to-top").forEach((button) => {
        button.classList.toggle("is-visible", window.scrollY > 300);
    });
};
toggleTop();
window.addEventListener("scroll", toggleTop, { passive: true });

document.querySelectorAll(".to-top").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});

document.querySelectorAll("form[data-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const note = form.querySelector(".form-note");
        if (note) {
            note.hidden = false;
            note.textContent = form.dataset.success;
        }
        form.reset();
    });
});
