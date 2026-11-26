
/* =================================
   NOVA BANK - MODERN JAVASCRIPT
================================= */

document.addEventListener("DOMContentLoaded", () => {

    // 1. DARK / LIGHT MODE
    const themeButton = document.createElement("button");
    themeButton.className = "theme-button";
    themeButton.innerHTML = "☾";
    themeButton.setAttribute("aria-label", "Rang rejimini almashtirish");

    const navbar = document.querySelector(".nav-content");

    if (navbar) {
        navbar.appendChild(themeButton);
    }

    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        themeButton.innerHTML =
            document.body.classList.contains("dark-mode")
                ? "☀"
                : "☾";
    });


    // 2. MOBILE MENU
    const menuButton = document.createElement("button");
    menuButton.className = "mobile-menu-button";
    menuButton.innerHTML = "☰";
    menuButton.setAttribute("aria-label", "Menyuni ochish");

    if (navbar) {
        navbar.appendChild(menuButton);
    }

    const mobileMenu = document.createElement("div");
    mobileMenu.className = "mobile-menu";

    mobileMenu.innerHTML = `
        <a href="#home">Bosh sahifa</a>
        <a href="#cards">Kartalar</a>
        <a href="#services">Xizmatlar</a>
        <a href="#about">Biz haqimizda</a>
    `;

    document.body.appendChild(mobileMenu);

    menuButton.addEventListener("click", () => {
        mobileMenu.classList.toggle("active");

        menuButton.innerHTML =
            mobileMenu.classList.contains("active")
                ? "✕"
                : "☰";
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            menuButton.innerHTML = "☰";
        });
    });


    // 3. SCROLL ANIMATION
    const revealElements = document.querySelectorAll(
        ".service-card, .section-heading, .cards-text, " +
        ".about-text, .about-image, .hero-text, .hero-visual"
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // 4. COUNTER ANIMATION
    const counters = document.querySelectorAll(
        ".hero-statistics h3"
    );

    counters.forEach(counter => {
        const originalText = counter.textContent.trim();

        if (!originalText.includes("%")) return;

        const target = parseInt(originalText);

        if (isNaN(target)) return;

        counter.textContent = "0%";

        const counterObserver = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) {
                    let current = 0;

                    const interval = setInterval(() => {
                        current++;

                        counter.textContent = current + "%";

                        if (current >= target) {
                            clearInterval(interval);
                        }
                    }, 25);

                    counterObserver.disconnect();
                }
            },
            { threshold: 0.5 }
        );

        counterObserver.observe(counter);
    });


    // 5. CARD HOVER EFFECT
    const bankCards = document.querySelectorAll(".bank-card");

    bankCards.forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 15;
            const rotateY = (x - centerX) / 15;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) ` +
                `rotateY(${rotateY}deg) scale(1.03)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });


    // 6. TOAST NOTIFICATION
    const toast = document.createElement("div");
    toast.className = "nova-toast";

    document.body.appendChild(toast);

    let toastTimeout;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
    }

    document.querySelectorAll(".service-link").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            showToast(
                "Bu xizmat Nova Bank loyihasining namoyish qismi."
            );
        });
    });


    // 7. BACK TO TOP BUTTON
    const topButton = document.createElement("button");
    topButton.className = "back-to-top";
    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Tepaga qaytish");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });


    // 8. NAVBAR SCROLL EFFECT
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar?.classList.add("scrolled");
        } else {
            navbar?.classList.remove("scrolled");
        }
    });


    // 9. CURRENT YEAR
    const footerText = document.querySelector(".footer-content > p");

    if (footerText) {
        footerText.textContent =
            `© ${new Date().getFullYear()} Nova Bank. Informatika loyihasi.`;
    }

});
