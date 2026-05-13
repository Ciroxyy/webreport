console.log("Website Report Siswa loaded successfully!");

document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const themeToggle = document.getElementById("themeToggle");
    const backToTop = document.getElementById("backToTop");
    const typingText = document.getElementById("typingText");

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
        body.setAttribute("data-theme", savedTheme);
        if (themeToggle) {
            themeToggle.textContent = savedTheme === "dark" ? "☀" : "☾";
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const currentTheme = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
            if (currentTheme === "dark") {
                body.setAttribute("data-theme", "dark");
                themeToggle.textContent = "☀";
            } else {
                body.removeAttribute("data-theme");
                themeToggle.textContent = "☾";
            }
            localStorage.setItem("theme", currentTheme);
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    });

    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));

    if (backToTop) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    if (typingText) {
        const text = typingText.textContent.trim();
        typingText.textContent = "";
        let index = 0;

        const typeWriter = () => {
            if (index < text.length) {
                typingText.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 18);
            }
        };

        typeWriter();
    }
});
document.querySelectorAll(".fullscreen-btn").forEach(button => {
    button.addEventListener("click", () => {
        const targetId = button.getAttribute("data-target");
        const target = document.getElementById(targetId);

        if (target && target.requestFullscreen) {
            target.requestFullscreen();
        } else if (target && target.webkitRequestFullscreen) {
            target.webkitRequestFullscreen();
        } else {
            alert("Browser ini tidak mendukung fullscreen.");
        }
    });
});
