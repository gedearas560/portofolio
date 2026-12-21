// Menunggu halaman selesai dimuat
document.addEventListener("DOMContentLoaded", () => {

    // Animasi elemen ketika muncul di layar
    const revealSections = document.querySelectorAll(
        ".about-section, .projects-section, .contact-section"
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    revealSections.forEach((section) => {
        section.classList.add("hidden");
        observer.observe(section);
    });

    // Efek animasi pada judul utama
    const title = document.querySelector(".hero h1");

    if (title) {
        title.style.opacity = "0";

        setTimeout(() => {
            title.style.transition = "opacity 1.5s ease";
            title.style.opacity = "1";
        }, 300);
    }

    // Membuat partikel bercahaya
    const canvas = document.createElement("canvas");

    canvas.id = "particles";
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "-1";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    let particles = [];
    let meteors = [];
    let mouse = {
        x: null,
        y: null,
        radius: 120
    };

    let wavePosition = -200;
    let waveSpeed = 1.5;

    window.addEventListener("mousemove", (event) => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    window.addEventListener("mouseout", () => {
        mouse.x = null;
        mouse.y = null;
    });

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function createParticles() {
        particles = [];

        for (let i = 0; i < 55; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 1.8 + 0.5,
                speed: Math.random() * 0.6 + 0.3,
                opacity: Math.random() * 0.5 + 0.3, 
            });
        }
    }

    // MEMBUAT METEOR
    function createMeteor() {
        meteors.push({
            x: Math.random() * canvas.width,
            y: Math.random() * (canvas.height / 2),
            length: Math.random() * 80 + 40,
            speed: Math.random() * 4 + 3,
            opacity: Math.random() * 0.5 + 0.5
        });
    }

    function animateParticles() {
        ctx.fillStyle = "#080812";
ctx.    fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle) => {
            particle.previousX = particle.x;
            particle.previousY = particle.y;

            particle.y -= particle.speed;

            if (mouse.x !== null && mouse.y !== null) {
                let dx = particle.x - mouse.x;
                let dy = particle.y - mouse.y;

                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouse.radius && distance > 0) {
                    let force = (mouse.radius - distance) / mouse.radius;

                    particle.x += (dx / distance) * force * 2;
                    particle.y += (dy / distance) * force * 2;
                }
            }

            particle.opacity += (Math.random() - 0.5) * 0.02;
            particle.opacity = Math.max(0.2, Math.min(0.8, particle.opacity));

            if (particle.y < 0) {
                particle.y = canvas.height;
                particle.x = Math.random() * canvas.width;
            }

            ctx.beginPath();
            ctx.shadowBlur = 15;
            ctx.shadowColor = "#8b5cf6";

            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.shadowBlur = 18;
            ctx.shadowColor = "#a855f7";

            ctx.fillStyle = `rgba(56, 189, 248, ${particle.opacity})`;
            ctx.fill();

            ctx.shadowBlur = 0;

        });

        // KEMUNCULAN METEOR
        if (Math.random() < 0.008 && meteors.length < 3) {
            createMeteor();
        }

        // ANIMASI METEOR
        meteors.forEach((meteor, index) => {
            meteor.x += meteor.speed;
            meteor.y += meteor.speed * 0.6;

            ctx.beginPath();

            ctx.moveTo(meteor.x, meteor.y);

            ctx.lineTo(
                meteor.x - meteor.length,
                meteor.y - meteor.length * 0.6
            );

            ctx.strokeStyle = `rgba(56, 189, 248, ${meteor.opacity})`;
            ctx.lineWidth = 2;

            ctx.shadowBlur = 15;
            ctx.shadowColor = "#a855f7";

            ctx.stroke();

            ctx.shadowBlur = 0;

            if (meteor.x > canvas.width + meteor.length ||
                meteor.y > canvas.height + meteor.length) {
                meteors.splice(index, 1);
            }

        });

        // GARIS PENGHUBUNG ANTAR PARTIKEL
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {

                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;

                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);

                    ctx.shadowBlur = 8;
                    ctx.shadowColor = "#8b5cf6";

                    ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - distance / 120) * 0.7})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();

                    ctx.shadowBlur = 0;
                }
            }
        }

        requestAnimationFrame(animateParticles);
    }

    resizeCanvas();
    createParticles();
    animateParticles();

    window.addEventListener("resize", () => {
        resizeCanvas();
        createParticles();
    });

    // ACTIVE NAVBAR
    const navLinks = document.querySelectorAll(".nav-links a");
    const pageSections = document.querySelectorAll("section");

    function updateActiveNavbar() {
        let current = "";

        pageSections.forEach((section) => {
            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", updateActiveNavbar);
    updateActiveNavbar();

    // LIGHTBOX DASHBOARD
    const dashboardPreview = document.getElementById("dashboard-preview");
    const imageLightbox = document.getElementById("image-lightbox");
    const lightboxClose = document.getElementById("lightbox-close");

    if (dashboardPreview && imageLightbox && lightboxClose) {

        dashboardPreview.addEventListener("click", () => {
            imageLightbox.classList.add("active");
        });

        lightboxClose.addEventListener("click", () => {
            imageLightbox.classList.remove("active");
        });
    
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                imageLightbox.classList.remove("active");
            }
        });
    }

    // LIGHTBOX GALERI
    const galleryImages = document.querySelectorAll(".gallery-item img");
    const galleryLightbox = document.getElementById("gallery-lightbox");
    const galleryLightboxImage = document.getElementById("gallery-lightbox-image");
    const galleryLightboxClose = document.getElementById("gallery-lightbox-close");

    if (galleryImages.length > 0 && galleryLightbox && galleryLightboxImage && galleryLightboxClose) {

        galleryImages.forEach((image) => {
            image.addEventListener("click", () => {
                galleryLightboxImage.src = image.src;
                galleryLightboxImage.alt = image.alt;
                galleryLightbox.classList.add("active");
            });
        });

        galleryLightboxClose.addEventListener("click", () => {
            galleryLightbox.classList.remove("active");
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                galleryLightbox.classList.remove("active");
            }
        });
    }

    // HAMBURGER MENU
    const menuToggle = document.getElementById("menu-toggle");
    const mobileNavLinks = document.querySelector(".nav-links");

    if (menuToggle && mobileNavLinks) {

        menuToggle.addEventListener("click", () => {
            mobileNavLinks.classList.toggle("show");
        });

        // Tutup menu setelah salah satu link diklik
        mobileNavLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                mobileNavLinks.classList.remove("show");
            });
        });
    }
});
