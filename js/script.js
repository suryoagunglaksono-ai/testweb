// ======================================
// MENU HAMBURGER
// ======================================

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// ======================================
// TUTUP MENU SETELAH DIKLIK (HP)
// ======================================

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// ======================================
// NAVBAR BERUBAH SAAT SCROLL
// ======================================

const navbar = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "#ffffff";
        navbar.style.boxShadow = "0 5px 15px rgba(0,0,0,.1)";

    }else{

        navbar.style.background = "#ffffff";
        navbar.style.boxShadow = "none";

    }

});

particlesJS("particles-js", {

    particles: {

        number: {
            value: 90,
            density: {
                enable: true,
                value_area: 800
            }
        },

        color: {
            value: "#ffffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5,
            random: true
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: true,
            distance: 150,
            color: "#ffffff",
            opacity: 0.25,
            width: 1
        },

        move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: false,
            straight: false,
            out_mode: "out"
        }

    },

    interactivity: {

        detect_on: "canvas",

        events: {

            onhover: {
                enable: true,
                mode: "grab"
            },

            onclick: {
                enable: true,
                mode: "push"
            }

        },

        modes: {

            grab: {
                distance: 150,
                line_linked: {
                    opacity: 0.7
                }
            },

            push: {
                particles_nb: 4
            }

        }

    },

    retina_detect: true

});

// ======================================
// SMOOTH SCROLL
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const tujuan = document.querySelector(this.getAttribute("href"));

        tujuan.scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ======================================
// FAQ ACCORDION
// ======================================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const jawaban = item.querySelector("p");

    jawaban.style.display = "none";

    item.addEventListener("click", ()=>{

        if(jawaban.style.display === "block"){

            jawaban.style.display = "none";

        }else{

            faqItems.forEach(x=>{

                x.querySelector("p").style.display="none";

            });

            jawaban.style.display="block";

        }

    });

});

// ======================================
// BACK TO TOP BUTTON
// ======================================

const topButton = document.createElement("button");

topButton.innerHTML = "↑";

topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.right = "20px";
topButton.style.bottom = "90px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.cursor = "pointer";
topButton.style.fontSize = "22px";
topButton.style.color = "#fff";
topButton.style.background = "#0056b3";
topButton.style.display = "none";
topButton.style.zIndex = "999";

window.addEventListener("scroll",()=>{

    if(window.scrollY > 400){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }

});

topButton.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ======================================
// ACTIVE MENU
// ======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if(scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

// ======================================
// EFEK MUNCUL SAAT SCROLL
// ======================================

const revealElements = document.querySelectorAll(
".service-box,.card,.gallery-container img,.about-image,.about-text,.faq-item,.contact-info"
);

function reveal(){

    const windowHeight = window.innerHeight;

    revealElements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < windowHeight - 100){

            el.style.opacity="1";
            el.style.transform="translateY(0)";

        }

    });

}

revealElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(50px)";
    el.style.transition=".8s";

});

window.addEventListener("scroll", reveal);

reveal();