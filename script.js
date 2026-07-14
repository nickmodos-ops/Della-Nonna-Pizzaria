/* =====================================================================
   PIZZARIA DELLA NONNA — script.js
   JavaScript puro (sem dependências) responsável por:
   1) Header que ganha fundo sólido ao rolar a página
   2) Menu mobile (hambúrguer)
   3) Animações de entrada ao rolar (Intersection Observer)
   4) Fechamento automático do menu ao clicar em um link
===================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------
     1) HEADER SÓLIDO NO SCROLL
     Adiciona a classe "scrolled" quando o usuário desce a página,
     dando contraste ao menu que começa transparente sobre o hero.
  -------------------------------------------------------------- */
  const header = document.getElementById('siteHeader');

  const toggleHeaderBackground = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  toggleHeaderBackground();
  window.addEventListener('scroll', toggleHeaderBackground, { passive: true });


  /* -------------------------------------------------------------
     2) MENU MOBILE (HAMBÚRGUER)
  -------------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const closeMenu = () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Fecha o menu automaticamente ao escolher um link (comportamento esperado no mobile)
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });


  /* -------------------------------------------------------------
     3) ANIMAÇÕES DE ENTRADA AO ROLAR (SCROLL REVEAL)
     Elementos marcados com [data-reveal] recebem a classe
     "is-visible" assim que entram na viewport, disparando a
     transição suave definida no CSS.
  -------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Pequeno atraso escalonado para elementos dentro do mesmo grupo (cards, features etc.)
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback para navegadores muito antigos sem suporte a IntersectionObserver
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }


  /* -------------------------------------------------------------
     4) BOTÃO "FAZER PEDIDO" DESABILITADO
     Não existe canal de pedido real neste protótipo. Reforça
     visualmente (via alert leve) que a ação está indisponível,
     caso algum navegador ainda dispare o evento em elementos
     disabled através de teclado/acessibilidade.
  -------------------------------------------------------------- */
  document.querySelectorAll('.btn[disabled]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
    });
  });

});
