/* ==========================================================================
   Camila Cakes — Ateliê e Confeitaria
   Scripts do site (interações leves, vanilla JS)
   ========================================================================== */

(function () {
  'use strict';

  const cabecalho = document.querySelector('.cabecalho');
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  /* --- Menu mobile: abrir/fechar --- */
  function abrirMenu() {
    nav.classList.add('aberto');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu');
  }

  function fecharMenu() {
    nav.classList.remove('aberto');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  }

  function alternarMenu() {
    if (nav.classList.contains('aberto')) {
      fecharMenu();
    } else {
      abrirMenu();
    }
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', alternarMenu);

    /* fechar ao clicar em qualquer link do menu */
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', fecharMenu);
    });

    /* fechar ao apertar ESC */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('aberto')) {
        fecharMenu();
        menuToggle.focus();
      }
    });
  }

  /* --- Sombra do header após o scroll --- */
  if (cabecalho) {
    function atualizarSombra() {
      cabecalho.classList.toggle('rolado', window.scrollY > 10);
    }
    atualizarSombra();
    window.addEventListener('scroll', atualizarSombra, { passive: true });
  }

  /* --- Ano atual no rodapé (evita envelhecer o copyright) --- */
  const anoEl = document.getElementById('ano-atual');
  if (anoEl) anoEl.textContent = new Date().getFullYear();

  /* --- Título manuscrito: anima ao entrar na viewport (uma vez) --- */
  const tituloMao = document.querySelector('[data-anima-mao]');
  if (tituloMao) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('escrever');
          obs.unobserve(entry.target); // anima só uma vez
        }
      });
    }, { threshold: 0.4 });
    obs.observe(tituloMao);
  }

  /* --- Carrosséis Swiper: autoplay contínuo em loop, direções opostas --- */
  if (typeof Swiper !== 'undefined') {
    // Bolos — desliza para a esquerda
    new Swiper('.bolos-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 18,
      loop: true,
      speed: 6000,
      allowTouchMove: true,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
    });

    // Docinhos — desliza para a direita (sentido invertido)
    new Swiper('.docinhos-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 18,
      loop: true,
      speed: 6000,
      allowTouchMove: true,
      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
        reverseDirection: true,
      },
    });
  }
})();
