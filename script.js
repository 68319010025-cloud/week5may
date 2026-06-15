document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".content-section");
    const navLinks = document.querySelectorAll(".sidebar ul li a");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 100) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });

        // ปุ่มอัปเดตสถานะ Back to Top
        const backToTopBtn = document.getElementById("backToTop");
        if (window.scrollY > 400) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    });

    document.getElementById("backToTop").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // ปุ่มสลับโหมดมืด
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const icon = themeBtn.querySelector("i");
        if (document.body.classList.contains("dark-mode")) {
            icon.className = "fas fa-sun";
        } else {
            icon.className = "fas fa-moon";
        }
    });

    // Typing Effect
    const textElement = document.querySelector(".typing-text");
    const textToType = "วิชาองค์ประกอบของคอมพิวเตอร์";
    let index = 0;

    function typeEffect() {
        if (index < textToType.length) {
            textElement.textContent += textToType.charAt(index);
            index++;
            setTimeout(typeEffect, 120);
        }
    }
    textElement.textContent = "";
    typeEffect();
});