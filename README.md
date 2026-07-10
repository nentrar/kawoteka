# Kawoteka — landing page

Prosty, w pełni statyczny landing page zbudowany w [Eleventy (11ty)](https://www.11ty.dev/) + [Tailwind CSS](https://tailwindcss.com/), gotowy do wdrożenia na Vercel (darmowy plan).

## Struktura projektu

```
kawoteka/
├── .eleventy.js          # konfiguracja Eleventy
├── tailwind.config.js    # tokeny kolorów, fontów (paleta marki)
├── vercel.json           # konfiguracja builda dla Vercel
├── package.json
└── src/
    ├── _includes/
    │   └── layout.njk    # wspólny szkielet HTML (head, fonty, script)
    ├── css/
    │   ├── input.css     # źródło Tailwind (@tailwind + komponenty)
    │   └── styles.css    # plik wygenerowany przez Tailwind (nie edytuj ręcznie)
    ├── js/
    │   └── main.js       # menu mobilne + obsługa formularza newslettera
    └── index.njk         # treść strony głównej
```

## Uruchomienie lokalnie

Wymagany Node.js (18+).

```bash
npm install
npm start
```

`npm start` najpierw buduje CSS przez Tailwind, potem odpala serwer Eleventy pod `http://localhost:8080`.

Jeśli edytujesz klasy Tailwind i chcesz live-reload CSS w trakcie pracy, w drugim terminalu:

```bash
npm run watch:css
```

Build produkcyjny (sprawdzenie przed deployem):

```bash
npm run build
```

Wynik pojawi się w katalogu `_site/`.

## Wdrożenie na Vercel (darmowy plan)

**Opcja A — przez GitHub (zalecane, auto-deploy przy każdym pushu):**

1. Załóż repozytorium na GitHub i wypchnij ten projekt:
   ```bash
   git init
   git add .
   git commit -m "Kawoteka landing page"
   git branch -M main
   git remote add origin https://github.com/TWOJ-LOGIN/kawoteka.git
   git push -u origin main
   ```
2. Wejdź na [vercel.com](https://vercel.com), zaloguj się (np. przez GitHub).
3. Kliknij **Add New → Project**, wybierz repozytorium `kawoteka`.
4. Vercel powinien sam rozpoznać framework Eleventy. Jeśli nie — ustaw ręcznie:
   - **Build Command:** `npm run build`
   - **Output Directory:** `_site`
5. Kliknij **Deploy**. Po chwili dostaniesz adres `https://kawoteka-xxxx.vercel.app`.
6. Każdy kolejny `git push` na `main` automatycznie zaktualizuje stronę.

**Opcja B — przez Vercel CLI (szybki podgląd bez GitHuba):**

```bash
npm install -g vercel
vercel login
vercel
```

Odpowiedz na pytania w konsoli (Vercel wykryje ustawienia z `vercel.json`), a na końcu wpisz `vercel --prod`, żeby opublikować wersję produkcyjną.

## Podpięcie własnej domeny (Cloudflare)

1. W panelu Vercel: **Project → Settings → Domains** → dodaj swoją domenę.
2. Vercel pokaże rekordy DNS do ustawienia (zwykle `CNAME` na `cname.vercel-dns.com`).
3. W Cloudflare dodaj wskazany rekord w zakładce DNS. Jeśli używasz Cloudflare Proxy (pomarańczowa chmurka), czasem trzeba ją tymczasowo wyłączyć (ustawić na "DNS only"), żeby Vercel poprawnie zweryfikował domenę.

## Formularz newslettera (Web3Forms)

Formularz w sekcji „Zapisz się” wysyła dane do [Web3Forms](https://web3forms.com) — usługi, która obsługuje formularze bez własnego backendu (działa więc w 100% na statycznej stronie z darmowego planu Vercel).

Aby formularz działał:
1. Załóż darmowe konto na web3forms.com i wygeneruj **Access Key**.
2. W pliku `src/index.njk` podmień wartość `WSTAW-SWOJ-ACCESS-KEY-Z-WEB3FORMS` na swój klucz.
3. Zrób ponowny deploy (push do GitHub lub `vercel --prod`).

## Co warto podmienić przed publikacją

- **Kolory i fonty marki** — wszystkie tokeny (kolory, fonty) są zdefiniowane w jednym miejscu: `tailwind.config.js`. Zmiana koloru tam automatycznie propaguje się po całej stronie.
- **Teksty** — wszystkie treści (`src/index.njk`) to przykładowe copy do celów szkoleniowych, do zastąpienia realnymi.
- **Logo** — obecnie logo jest tekstowe (`Kawoteka` w foncie Fraunces + prosta ikonka SVG filiżanki) w nagłówku i stopce. Można je podmienić na plik SVG/PNG wrzucony do `src/img/`.
- **Zdjęcia** — obecna wersja jest celowo beztekstowa/bezzdjęciowa (subtelny wzór kropek w tle hero zamiast fotografii), żeby uniknąć praw autorskich do przykładowych zdjęć. Realne zdjęcia produktowe lub wnętrza kawiarni można dodać jako tło sekcji hero (`background-image` w `src/index.njk`) lub jako `<img>` w kartach oferty.
- **Linki social media** — obecnie wskazują na przykładowe `instagram.com/kawoteka` i `tiktok.com/@kawoteka`.
- **Adres e-mail kontaktowy** — obecnie `czesc@kawoteka.pl`.
