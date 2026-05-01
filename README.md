# Le Monde — Clone layout

Esercitazione per il corso *Progettazione e Produzione Multimediale* (a.a. 2025/2026).

🔗 **Demo live:** [lucasmeloalves.github.io/FrontEnd_PPM](https://lucasmeloalves.github.io/FrontEnd_PPM/)

Riproduzione del layout della home page di [lemonde.fr](https://www.lemonde.fr/) con HTML, CSS e JavaScript. I contenuti (testi e immagini) sono placeholder (Lorem ipsum + placehold.co).

## Struttura del progetto

```
elaboratoFrontEnd/
├── index.html
├── css/
│   ├── bootstrap.min.css   ← Bootstrap 5.3.3 (locale)
│   ├── variables.css       ← design token (colori, font, spaziature)
│   ├── base.css            ← reset e tipografia
│   ├── layout.css          ← spaziature, hero, footer
│   └── components.css      ← header, card, live bar, newsletter, ecc.
├── js/
│   ├── bootstrap.bundle.min.js
│   └── main.js             ← menu mobile, pannello live, scroll, newsletter
└── README.md
```

## Tecnologie

- **HTML5** semantico (`<header>`, `<main>`, `<article>`, `<section>`, `<nav>`, `<aside>`, `<figure>`, `<time>`)
- **Bootstrap 5.3.3** per il sistema a griglia (file locali, no CDN)
- **CSS custom** con variabili per colori, font e spaziature
- **JavaScript** vanilla per le interazioni (menu mobile, pannello live, validazione newsletter)
- **Google Fonts**: Playfair Display + UnifrakturMaguntia

## Responsive

Mobile-first con i breakpoint di Bootstrap:

- `< 576px` — 1 colonna
- `576–991px` — 2 colonne
- `≥ 992px` — layout desktop completo

## Come aprirlo

Il progetto è pubblicato su **GitHub Pages**: [lucasmeloalves.github.io/FrontEnd_PPM](https://lucasmeloalves.github.io/FrontEnd_PPM/)

In alternativa, apri `index.html` direttamente nel browser o con un server locale:

```bash
python3 -m http.server 8000
```

## Note

Il font originale di Le Monde non è disponibile open-source: viene usato Playfair Display come alternativa. Il colore principale è `#e2000f` (rosso brand Le Monde).
