
document.addEventListener("DOMContentLoaded", () => {

    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll("nav a");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Smooth navigation
    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: reducedMotion ? "instant" : "smooth"
                });

                history.replaceState(null, "", link.hash);
            }
        });
    });

    // Active navigation highlighting
    function updateNavigation() {

        const header = document.querySelector("header");
        const offset = header.offsetHeight + 60;
        let current = "home";

        sections.forEach(section => {
            if (section.getBoundingClientRect().top <= offset) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            const active =
                link.getAttribute("href") === "#" + current;

            link.style.background = active ? "#005b96" : "";

            if (active) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    window.addEventListener("scroll", updateNavigation, {
        passive: true
    });

    updateNavigation();

    // Section reveal animations
    if (!reducedMotion && "IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.animate(
                        [
                            {
                                opacity: 0.3,
                                transform: "translateY(20px)"
                            },
                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }
                        ],
                        {
                            duration: 650,
                            easing: "ease-out"
                        }
                    );

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        sections.forEach(section => {
            if (!section.classList.contains("hero")) {
                observer.observe(section);
            }
        });
    }

    // Dynamic copyright year
    const copyright = document.querySelector("footer p");

    if (copyright) {
        copyright.textContent =
            "© " + new Date().getFullYear() +
            " SPIE Student Chapter, IIIT Vadodara.";
    }

});
