
// Avisa o CSS que o JavaScript está ativo
document.documentElement.classList.add("js");

// ============ ANO NO RODAPÉ ============
const ano = document.getElementById("ano");

if (ano) {
    ano.textContent = new Date().getFullYear();
}

// ============ EFEITO DE DIGITAÇÃO ============
const frases = [
    "Estudante de Análise e Desenvolvimento de Sistemas",
    "Apaixonada por tecnologia",
    "Construindo soluções digitais"
];

const alvoDigitacao = document.getElementById("digitando");
const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function digitar() {
    if (!alvoDigitacao) return;

    let fraseAtual = 0;
    let letra = 0;
    let apagando = false;

    function passo() {
        const frase = frases[fraseAtual];

        letra += apagando ? -1 : 1;
        alvoDigitacao.textContent = frase.slice(0, letra);

        let espera = apagando ? 35 : 70;

        if (!apagando && letra === frase.length) {
            apagando = true;
            espera = 2000;
        } else if (apagando && letra === 0) {
            apagando = false;
            fraseAtual = (fraseAtual + 1) % frases.length;
            espera = 400;
        }

        setTimeout(passo, espera);
    }

    alvoDigitacao.textContent = "";
    setTimeout(passo, 600);
}

if (alvoDigitacao) {
    if (reduzirMovimento) {
        alvoDigitacao.textContent = frases[0];
    } else {
        digitar();
    }
}

// ============ CABEÇALHO AO ROLAR ============
const cabecalho = document.querySelector("header");

function aoRolar() {
    if (!cabecalho) return;

    cabecalho.classList.toggle("rolou", window.scrollY > 20);
}

window.addEventListener("scroll", aoRolar, { passive: true });
aoRolar();

// ============ MENU MOBILE ============
const botaoMenu = document.querySelector(".menu-toggle");
const menu = document.getElementById("menu");

function fecharMenu() {
    if (!menu || !botaoMenu) return;

    menu.classList.remove("aberto");
    botaoMenu.setAttribute("aria-expanded", "false");
}

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", () => {
        const aberto = menu.classList.toggle("aberto");

        botaoMenu.setAttribute("aria-expanded", String(aberto));
    });

    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", fecharMenu);
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            fecharMenu();
        }
    });
}

// ============ ANIMAÇÃO AO ROLAR ============
const elementosReveal = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observadorReveal = new IntersectionObserver(
        (entradas, observador) => {
            entradas.forEach((entrada) => {
                if (!entrada.isIntersecting) return;

                entrada.target.classList.add("visivel");

                entrada.target.querySelectorAll("[data-alvo]").forEach(contar);

                observador.unobserve(entrada.target);
            });
        },
        { threshold: 0.15 }
    );

    elementosReveal.forEach((elemento) => {
        observadorReveal.observe(elemento);
    });
} else {
    elementosReveal.forEach((elemento) => {
        elemento.classList.add("visivel");
        elemento.querySelectorAll("[data-alvo]").forEach(contar);
    });
}

// ============ CONTADORES ============
function contar(elemento) {
    const alvo = Number(elemento.dataset.alvo);

    if (reduzirMovimento) {
        elemento.textContent = alvo;
        return;
    }

    const duracao = 1200;
    const inicio = performance.now();

    function quadro(agora) {
        const progresso = Math.min(
            (agora - inicio) / duracao,
            1
        );

        elemento.textContent = Math.round(alvo * progresso);

        if (progresso < 1) {
            requestAnimationFrame(quadro);
        }
    }

    requestAnimationFrame(quadro);
}
