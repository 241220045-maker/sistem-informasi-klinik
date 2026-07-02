/*==================================================
    SISTEM INFORMASI MANAJEMEN KLINIK
    script.js
===================================================*/

//==============================
// NAVBAR SCROLL
//==============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

//==============================
// FADE UP ANIMATION
//==============================

const sections = document.querySelectorAll("section");

sections.forEach(section => {

    section.classList.add("fade-up");

});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    observer.observe(section);

});

//==============================
// COUNTER ANIMATION
//==============================

const counters = document.querySelectorAll(".counter");

let counterStarted = false;

function startCounter() {

    if (counterStarted) return;

    const statistik = document.querySelector("#statistik");

    const posisi = statistik.getBoundingClientRect().top;

    if (posisi < window.innerHeight - 100) {

        counterStarted = true;

        counters.forEach(counter => {

            const target = Number(counter.innerText);

            let angka = 0;

            const speed = Math.max(10, target / 80);

            counter.innerText = "0";

            const update = () => {

                angka += speed;

                if (angka < target) {

                    counter.innerText = Math.floor(angka);

                    requestAnimationFrame(update);

                } else {

                    counter.innerText = target;

                }

            };

            update();

        });

    }

}

window.addEventListener("scroll", startCounter);
window.addEventListener("load", startCounter);

//==============================
// ACTIVE NAVBAR MENU
//==============================

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

//==============================
// SMOOTH SCROLL
//==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const tujuan = document.querySelector(this.getAttribute("href"));

        if (tujuan) {

            tujuan.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

//==============================
// BACK TO TOP BUTTON
//==============================

const backToTop = document.createElement("button");

backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

backToTop.id = "backToTop";

document.body.appendChild(backToTop);

backToTop.style.position = "fixed";
backToTop.style.bottom = "25px";
backToTop.style.right = "25px";
backToTop.style.width = "50px";
backToTop.style.height = "50px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "50%";
backToTop.style.background = "#0d6efd";
backToTop.style.color = "#fff";
backToTop.style.cursor = "pointer";
backToTop.style.boxShadow = "0 10px 25px rgba(0,0,0,.2)";
backToTop.style.display = "none";
backToTop.style.zIndex = "9999";
backToTop.style.transition = ".3s";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("mouseenter", () => {

    backToTop.style.transform = "scale(1.1)";

});

backToTop.addEventListener("mouseleave", () => {

    backToTop.style.transform = "scale(1)";

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

//==============================
// HERO IMAGE EFFECT
//==============================

const heroImage = document.querySelector(".hero-img");

if (heroImage) {

    window.addEventListener("mousemove", (e) => {

        const x = (window.innerWidth / 2 - e.pageX) / 60;
        const y = (window.innerHeight / 2 - e.pageY) / 60;

        heroImage.style.transform =
            `rotateY(${x}deg) rotateX(${-y}deg)`;

    });

    window.addEventListener("mouseleave", () => {

        heroImage.style.transform = "rotateY(0deg) rotateX(0deg)";

    });

}

//==============================
// LOADING PAGE
//==============================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = ".6s";

        document.body.style.opacity = "1";

    }, 100);

});

console.log("Sistem Informasi Manajemen Klinik berhasil dimuat.");