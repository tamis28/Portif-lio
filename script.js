/* ==========================================
MENU MOBILE
========================================== */

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

if (menuButton && navLinks) {


    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const menuAberto = navLinks.classList.contains("active");

        menuButton.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );

    });


}

/* ==========================================
FECHAR MENU AO CLICAR EM UM LINK
========================================== */

const menuLinks = document.querySelectorAll(".nav-links a");

menuLinks.forEach(function (link) {


    link.addEventListener("click", function () {

        if (navLinks) {
            navLinks.classList.remove("active");
        }

        if (menuButton) {
            menuButton.setAttribute(
                "aria-label",
                "Abrir menu"
            );
        }

    });


});

/* ==========================================
FOTO DO PERFIL DO GITHUB
========================================== */

async function loadGithubProfile() {


    const profileImage =
        document.getElementById("profileImage");

    if (!profileImage) {
        return;
    }

    try {

        const response = await fetch(
            "https://api.github.com/users/tamis28"
        );

        if (!response.ok) {
            throw new Error("Erro ao carregar perfil");
        }

        const data = await response.json();

        if (data.avatar_url) {

            profileImage.addEventListener(
                "error",
                function () {

                    profileImage.onerror = null;
                    profileImage.src = data.avatar_url;

                },
                {
                    once: true
                }
            );

        }

    } catch (error) {

        console.log(
            "Erro ao carregar perfil do GitHub:",
            error
        );

    }


}

/* ==========================================
ANIMAÇÃO DOS ELEMENTOS
========================================== */

function activateReveal() {


    const elements =
        document.querySelectorAll(".reveal");

    if (!elements.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {

        elements.forEach(function (element) {
            element.classList.add("visible");
        });

        return;
    }

    const observer =
        new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

    elements.forEach(function (element) {
        observer.observe(element);
    });


}

/* ==========================================
EFEITO SUAVE NOS CARDS
========================================== */

function activateProjectCards() {


    const cards =
        document.querySelectorAll(".project-card");

    cards.forEach(function (card) {

        card.addEventListener(
            "mouseenter",
            function () {

                card.style.zIndex = "5";

            }
        );

        card.addEventListener(
            "mouseleave",
            function () {

                card.style.zIndex = "";

            }
        );

    });


}

/* ==========================================
HEADER AO ROLAR A PÁGINA
========================================== */

function activateHeaderEffect() {


    const header =
        document.querySelector(".header");

    if (!header) {
        return;
    }

    function updateHeader() {

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        updateHeader
    );

    updateHeader();


}

/* ==========================================
INICIAR
========================================== */

document.addEventListener(
    "DOMContentLoaded",
    function () {


        loadGithubProfile();

        activateReveal();

        activateProjectCards();

        activateHeaderEffect();

    }


);
