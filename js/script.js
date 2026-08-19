/* =========================================================
   Cuidados com o Recém-Nascido — scripts da landing page
   Vanilla JS, sem dependências.
   ========================================================= */

/* ---------------------------------------------------------
   1) CONFIGURAÇÃO — é só aqui que você mexe
   --------------------------------------------------------- */

/** Link de checkout da Kiwify. Todos os botões de compra usam este valor. */
const KIWIFY_CHECKOUT_URL = "https://pay.kiwify.com.br/M22Tfao";

/** Preço exibido na página (texto livre, ex.: "R$ 27,90"). */
const PRECO = "R$ 57,90";

/** Prazo da garantia, só o número (ex.: "7"). */
const DIAS_GARANTIA = "7";

/** Contato de suporte exibido no FAQ e no rodapé (e-mail ou WhatsApp). */
const CONTATO_SUPORTE = "mngp.ent@gmail.com";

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
   6) Carrossel de depoimentos em vídeo (player estilo Instagram)
      - toque em qualquer ponto do vídeo: play/pause
      - começa mudo (exigência dos navegadores para autoplay)
      - toca sozinho quando entra na tela, pausa quando sai
      - barra de progresso clicável
   --------------------------------------------------------- */
(function reels() {
  // Monta todos os carrosséis da página, não só o primeiro.
  Array.prototype.forEach.call(document.querySelectorAll(".js-reels"), montarCarrossel);

  function montarCarrossel(raiz) {
    const trilho = raiz.querySelector(".js-reels-track");
    const slides = Array.prototype.slice.call(raiz.querySelectorAll(".reel"));
    const btnAnterior = raiz.querySelector(".js-reels-prev");
    const btnProximo = raiz.querySelector(".js-reels-next");
    const pontos = raiz.querySelector(".js-reels-dots");
    if (!trilho || !slides.length) return;

    const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const varios = slides.length > 1;
    if (varios) raiz.classList.add("has-many");

    /* ----- índice do slide mais próximo do centro ----- */
    function indiceAtivo() {
      const centro = trilho.getBoundingClientRect().left + trilho.clientWidth / 2;
      let melhor = 0;
      let menor = Infinity;
      slides.forEach(function (slide, i) {
        const r = slide.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - centro);
        if (d < menor) {
          menor = d;
          melhor = i;
        }
      });
      return melhor;
    }

    function irPara(i) {
      const slide = slides[i];
      if (!slide) return;
      const deslocamento =
        slide.getBoundingClientRect().left -
        trilho.getBoundingClientRect().left -
        (trilho.clientWidth - slide.clientWidth) / 2;
      trilho.scrollBy({ left: deslocamento, behavior: semMovimento ? "auto" : "smooth" });
    }

    /* ----- pontinhos de navegação ----- */
    if (pontos && varios) {
      slides.forEach(function (_, i) {
        const li = document.createElement("li");
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Ir para o depoimento " + (i + 1));
        b.addEventListener("click", function () {
          irPara(i);
        });
        li.appendChild(b);
        pontos.appendChild(li);
      });
    }

    function atualizarNavegacao() {
      const atual = indiceAtivo();
      if (pontos) {
        Array.prototype.forEach.call(pontos.querySelectorAll("button"), function (b, i) {
          if (i === atual) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
      }
      if (btnAnterior) btnAnterior.disabled = atual === 0;
      if (btnProximo) btnProximo.disabled = atual === slides.length - 1;
    }

    if (btnAnterior) {
      btnAnterior.addEventListener("click", function () {
        irPara(Math.max(0, indiceAtivo() - 1));
      });
    }
    if (btnProximo) {
      btnProximo.addEventListener("click", function () {
        irPara(Math.min(slides.length - 1, indiceAtivo() + 1));
      });
    }

    trilho.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        irPara(Math.min(slides.length - 1, indiceAtivo() + 1));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        irPara(Math.max(0, indiceAtivo() - 1));
      }
    });

    let aguardando = false;
    trilho.addEventListener(
      "scroll",
      function () {
        if (aguardando) return;
        aguardando = true;
        window.requestAnimationFrame(function () {
          atualizarNavegacao();
          aguardando = false;
        });
      },
      { passive: true }
    );

    /* ----- player de cada vídeo ----- */
    slides.forEach(function (slide) {
      const video = slide.querySelector("video");
      const superficie = slide.querySelector(".js-reel-toggle");
      const btnSom = slide.querySelector(".js-reel-sound");
      const progresso = slide.querySelector(".js-reel-progress");
      const barra = slide.querySelector(".js-reel-bar");
      if (!video || !superficie) return;

      slide.classList.add("is-muted");

      function sincronizar() {
        const tocando = !video.paused && !video.ended;
        slide.classList.toggle("is-playing", tocando);
        superficie.setAttribute(
          "aria-label",
          tocando ? "Pausar depoimento em vídeo" : "Reproduzir depoimento em vídeo"
        );
      }

      video.addEventListener("play", sincronizar);
      video.addEventListener("pause", sincronizar);
      video.addEventListener("ended", sincronizar);

      // Esconde o aviso de som depois de alguns segundos tocando
      video.addEventListener(
        "playing",
        function () {
          window.setTimeout(function () {
            slide.classList.add("is-hint-done");
          }, 4500);
        },
        { once: true }
      );

      if (barra) {
        video.addEventListener("timeupdate", function () {
          if (!video.duration) return;
          barra.style.width = (video.currentTime / video.duration) * 100 + "%";
        });
      }

      superficie.addEventListener("click", function () {
        if (video.paused) video.play().catch(function () {});
        else video.pause();
      });

      if (btnSom) {
        btnSom.addEventListener("click", function (e) {
          e.stopPropagation();
          const vaiLigarSom = video.muted;

          // Só um vídeo com som por vez
          if (vaiLigarSom) {
            slides.forEach(function (outro) {
              if (outro === slide) return;
              const v = outro.querySelector("video");
              const b = outro.querySelector(".js-reel-sound");
              if (!v) return;
              v.muted = true;
              outro.classList.add("is-muted");
              outro.classList.remove("is-unmuted");
              if (b) {
                b.setAttribute("aria-pressed", "false");
                b.setAttribute("aria-label", "Ativar som");
              }
            });
          }

          video.muted = !vaiLigarSom;
          slide.classList.toggle("is-muted", video.muted);
          slide.classList.toggle("is-unmuted", !video.muted);
          slide.classList.add("is-hint-done");
          btnSom.setAttribute("aria-pressed", String(!video.muted));
          btnSom.setAttribute("aria-label", video.muted ? "Ativar som" : "Desativar som");

          if (video.paused) video.play().catch(function () {});
        });
      }

      if (progresso) {
        progresso.addEventListener("click", function (e) {
          e.stopPropagation();
          if (!video.duration) return;
          const r = progresso.getBoundingClientRect();
          const p = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
          video.currentTime = p * video.duration;
        });
      }
    });

    /* ----- toca ao entrar na tela, pausa ao sair ----- */
    if (!semMovimento && "IntersectionObserver" in window) {
      const observador = new IntersectionObserver(
        function (entradas) {
          entradas.forEach(function (entrada) {
            const video = entrada.target.querySelector("video");
            if (!video) return;
            if (entrada.isIntersecting) video.play().catch(function () {});
            else video.pause();
          });
        },
        { threshold: 0.5 }
      );
      slides.forEach(function (slide) {
        observador.observe(slide);
      });
    }

    atualizarNavegacao();
  }
})();

/* ---------------------------------------------------------
   7) RASTREAMENTO (tráfego pago) — implementar quando precisar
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
