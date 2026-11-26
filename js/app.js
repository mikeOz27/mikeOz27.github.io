(function () {
    "use strict";

    document.documentElement.classList.add("js");

    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Navegación: fondo al hacer scroll
    var nav = document.getElementById("nav");
    function onScroll() {
        nav.classList.toggle("is-scrolled", window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Menú móvil
    var toggle = document.getElementById("navToggle");
    var menu = document.getElementById("navMenu");
    function setMenu(open) {
        menu.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    }
    toggle.addEventListener("click", function () {
        setMenu(!menu.classList.contains("is-open"));
    });
    menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setMenu(false);
    });

    // Enlace activo según la sección visible
    var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]:not(.btn)'));
    if ("IntersectionObserver" in window) {
        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var id = "#" + entry.target.id;
                links.forEach(function (a) {
                    a.classList.toggle("is-active", a.getAttribute("href") === id);
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        links.forEach(function (a) {
            var section = document.querySelector(a.getAttribute("href"));
            if (section) sectionObserver.observe(section);
        });
    }

    // Aparición al hacer scroll
    var reveals = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
        reveals.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
        var revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        reveals.forEach(function (el) { revealObserver.observe(el); });
    }

    // Texto que se escribe en el hero
    var typedEl = document.getElementById("typed");
    var phrases = [
        "APIs con Laravel",
        "interfaces con Vue",
        "apps con React y Angular",
        "servicios con Node.js y NestJS",
        "microservicios con Spring Boot"
    ];
    if (typedEl && !reduceMotion) {
        var phraseIndex = 0;
        var charIndex = phrases[0].length;
        var deleting = true;
        var tick = function () {
            var current = phrases[phraseIndex];
            charIndex += deleting ? -1 : 1;
            typedEl.textContent = current.slice(0, charIndex);

            var delay = deleting ? 35 : 75;
            if (!deleting && charIndex === current.length) {
                deleting = true;
                delay = 1800;
            } else if (deleting && charIndex === 0) {
                deleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 350;
            }
            setTimeout(tick, delay);
        };
        setTimeout(tick, 2000);
    }

    // Brillo que sigue al cursor en las tarjetas de proyectos
    document.querySelectorAll(".project").forEach(function (card) {
        card.addEventListener("pointermove", function (e) {
            var rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
            card.style.setProperty("--my", (e.clientY - rect.top) + "px");
        });
    });

    // Copiar correo
    var copyBtn = document.getElementById("copyEmail");
    if (copyBtn && navigator.clipboard) {
        copyBtn.addEventListener("click", function () {
            var label = copyBtn.querySelector("span");
            navigator.clipboard.writeText(copyBtn.getAttribute("data-email")).then(function () {
                label.textContent = "¡Copiado!";
                setTimeout(function () { label.textContent = "Copiar correo"; }, 2000);
            });
        });
    } else if (copyBtn) {
        copyBtn.hidden = true;
    }

    // Año del footer
    var year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();
})();
