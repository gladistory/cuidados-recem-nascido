/* =========================================================
   Cuidados com o Recém-Nascido — scripts da landing page
   Vanilla JS, sem dependências.
   ========================================================= */

/* ---------------------------------------------------------
   1) CONFIGURAÇÃO — é só aqui que você mexe
   --------------------------------------------------------- */

/** Link de checkout da Kiwify. Todos os botões de compra usam este valor. */
const KIWIFY_CHECKOUT_URL = "[LINK_CHECKOUT_KIWIFY]";

/** Preço exibido na página (texto livre, ex.: "R$ 27,90"). */
const PRECO = "R$ [PREÇO]";

/** Prazo da garantia, só o número (ex.: "7"). */
const DIAS_GARANTIA = "[Nº]";

/** Contato de suporte exibido no FAQ e no rodapé (e-mail ou WhatsApp). */
const CONTATO_SUPORTE = "[E-MAIL OU WHATSAPP DE SUPORTE]";

/** Link do contato de suporte. Ex.: "mailto:contato@seudominio.com.br"
 *  ou "https://wa.me/5511999999999". Deixe vazio para não virar link. */
const CONTATO_SUPORTE_LINK = "";

/* ---------------------------------------------------------
   2) Aplica a configuração no HTML
   --------------------------------------------------------- */
(function aplicarConfig() {
  // Botões de compra
  document.querySelectorAll("a.js-checkout").forEach(function (a) {
    a.href = KIWIFY_CHECKOUT_URL;
  });

  // Textos variáveis
  const vars = {
    preco: PRECO,
    dias: DIAS_GARANTIA,
    suporte: CONTATO_SUPORTE,
    ano: String(new Date().getFullYear()),
  };
  Object.keys(vars).forEach(function (chave) {
    document.querySelectorAll('[data-var="' + chave + '"]').forEach(function (el) {
      el.textContent = vars[chave];
    });
  });

  // Link de suporte do rodapé
  document.querySelectorAll('[data-var="suporte-link"]').forEach(function (el) {
    el.textContent = CONTATO_SUPORTE;
    if (CONTATO_SUPORTE_LINK) {
      el.href = CONTATO_SUPORTE_LINK;
    } else {
      el.removeAttribute("href");
    }
  });
})();

/* ---------------------------------------------------------
   3) Header sticky — sombra ao rolar
   --------------------------------------------------------- */
(function headerScroll() {
  const header = document.getElementById("header");
  if (!header) return;

  let ticking = false;
  function atualizar() {
    header.classList.toggle("is-stuck", window.scrollY > 8);
    ticking = false;
  }
  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(atualizar);
        ticking = true;
      }
    },
    { passive: true }
  );
  atualizar();
})();

/* ---------------------------------------------------------
   4) Barra de compra fixa no mobile — aparece depois do hero
   --------------------------------------------------------- */
(function stickyBar() {
  const bar = document.getElementById("stickyBar");
  const hero = document.querySelector(".hero");
  if (!bar || !hero) return;

  bar.hidden = false;
  document.body.classList.add("has-sticky");

  function mostrar(visivel) {
    bar.classList.toggle("is-visible", visivel);
  }

  if ("IntersectionObserver" in window) {
    // Visível quando o hero sai da tela; escondida de novo ao voltar ao topo.
    const obs = new IntersectionObserver(
      function (entries) {
        mostrar(!entries[0].isIntersecting);
      },
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );
    obs.observe(hero);
  } else {
    window.addEventListener(
      "scroll",
      function () {
        mostrar(window.scrollY > hero.offsetHeight);
      },
      { passive: true }
    );
  }
})();

/* ---------------------------------------------------------
   5) FAQ — <details> nativo (funciona sem JS) + aria-expanded
      e comportamento de accordion (um aberto por vez)
   --------------------------------------------------------- */
(function faq() {
  const grupo = document.querySelector(".js-faq");
  if (!grupo) return;

  const itens = Array.prototype.slice.call(grupo.querySelectorAll("details.faq-item"));

  itens.forEach(function (item) {
    const resumo = item.querySelector("summary");
    if (!resumo) return;

    resumo.setAttribute("aria-expanded", item.open ? "true" : "false");

    item.addEventListener("toggle", function () {
      resumo.setAttribute("aria-expanded", item.open ? "true" : "false");

      // Fecha os demais ao abrir um item
      if (item.open) {
        itens.forEach(function (outro) {
          if (outro !== item && outro.open) outro.open = false;
        });
      }
    });
  });
})();

/* ---------------------------------------------------------
   6) RASTREAMENTO (tráfego pago) — implementar quando precisar
   ---------------------------------------------------------
   O código base do Facebook Pixel / Google Tag Manager vai no <head>
   do index.html (há um comentário marcando o lugar).

   Aqui entrariam os eventos de conversão disparados no clique do CTA.
   Exemplo, quando o Pixel estiver instalado:

   document.querySelectorAll("a.js-checkout").forEach(function (a) {
     a.addEventListener("click", function () {
       if (typeof fbq === "function") {
         fbq("track", "InitiateCheckout", { content_name: "Cuidados com o Recem-Nascido" });
       }
       if (Array.isArray(window.dataLayer)) {
         window.dataLayer.push({ event: "clique_checkout" });
       }
     });
   });
   --------------------------------------------------------- */
