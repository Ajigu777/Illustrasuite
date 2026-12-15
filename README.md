# Illustrasuite website

Open `index.html` in a browser (needs internet for the animation libraries and icons loaded from CDNs).

## Structure
- `index.html`: all pages (home, about, portfolio, contact, services, projects) as hash views: `#about-me`, `#portfolio`, `#contact-us`, `#service-1`..`#service-7`, `#project-1`..`#project-7`
- `css/styles.css`: styles; brand colours are variables at the top (`--ob` teal, `--ch` lime, `--tp` green)
- `js/main.js`: services list `S`, gallery images `IMG` and `W`, slider, router
- `assets/images/`: sample images (replace with your own work; keep the same file names or update `IMG` in `js/main.js`)
- `assets/fonts/`: Aspekta variable font (OFL licence included)

## To do before launch
- Replace sample images, "Project title" and client text, and the SAMPLE testimonials
- Add real email, phone and social links (`.soc` icons are not linked yet)
- Hosting: upload the whole folder to any static host
