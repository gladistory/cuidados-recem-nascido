# Cuidados com o Recém-Nascido — página de vendas

Landing page estática (HTML + CSS + JS vanilla, sem frameworks) para o e-book
*Cuidados com o Recém-Nascido nos Primeiros Dias de Vida*.
O checkout é feito na Kiwify — a página só leva o visitante até lá.

```
index.html          página inteira
css/styles.css      paleta, tipografia e layout
js/script.js        configuração, header sticky, barra mobile, FAQ
assets/             (criar) capa do e-book e imagem de compartilhamento
```

## Antes de publicar — preencha estes 5 campos

Todos ficam no **topo de [js/script.js](js/script.js)**:

| Constante | O que é |
|---|---|
| `KIWIFY_CHECKOUT_URL` | link do checkout — alimenta **todos** os botões de compra |
| `PRECO` | preço exibido, ex.: `"R$ 27,90"` |
| `DIAS_GARANTIA` | só o número, ex.: `"7"` |
| `CONTATO_SUPORTE` | e-mail ou WhatsApp mostrado no FAQ e no rodapé |
| `CONTATO_SUPORTE_LINK` | link do contato, ex.: `"mailto:..."` ou `"https://wa.me/55..."` (opcional) |

Os mesmos textos estão escritos no HTML como fallback (`[PREÇO]`, `[Nº]`…), então,
se preferir, dá para trocar direto no `index.html` — mas mudar só o `script.js` já resolve.

## Falta preencher no HTML

- **Depoimentos** — os 3 cards em `#depoimentos` estão marcados `[DEPOIMENTO — SUBSTITUIR]`.
  Não publique com o texto placeholder.
- **Capa do e-book** — hoje há um mockup feito em CSS. Tendo o arquivo, salve em
  `assets/capa-ebook.png` e troque o bloco `.book-mock` pela `<img>` indicada no comentário do HTML.
- **URL final** — `<link rel="canonical">` e `og:url` estão com `https://exemplo.com.br/`.
- **`assets/og-image.jpg`** — imagem 1200×630 para compartilhamento em redes sociais.

## Tráfego pago

Há dois pontos comentados prontos para receber Facebook Pixel / Google Tag Manager:
o código base no `<head>` do [index.html](index.html) e o disparo de evento no clique
do CTA no fim do [js/script.js](js/script.js). Nada foi implementado.

O rodapé já traz o aviso de não-afiliação a Facebook/Instagram exigido em anúncios.

## Publicar

É um site estático: sobe direto em Netlify, Vercel, Cloudflare Pages, GitHub Pages
ou qualquer hospedagem comum. Não há build.

Para ver localmente, abra o `index.html` no navegador (ou rode `npx serve .`).
