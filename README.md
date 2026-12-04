# Lični sajt – Branislav Drašković

Statički sajt (HTML + CSS + malo JavaScripta). Srpski (latinica) je u korijenu, engleski u `en/`.

## Struktura
| Srpski | Engleski |
|---|---|
| `index.html` | `en/index.html` |
| `biografija.html` | `en/biography.html` |
| `blog.html` | `en/blog.html` |
| `muzika.html` | `en/music.html` |
| `sport.html` | `en/sport.html` |
| `life.html` | `en/life.html` |
| `zanimljivosti.html` | `en/interesting.html` |
| `top100.html` | `en/top100.html` |
| `clanak-sablon.html` | `en/article-template.html` |

Zajedničko: `style.css`, `top100.js`, `data/songs.js` (lista pjesama), `slike/` (slike).

## Objava na GitHub Pages
1. Napravi repozitorij (npr. `bd`) i otpremi sve fajlove, **zajedno sa folderima** `en`, `data`, `slike`.
2. `Settings → Pages → Branch: main / (root) → Save`.
3. Sajt je na `https://KORISNIK.github.io/bd/`.
4. Ako je URL drugačiji, promijeni `BASE` u linkovima `hreflang` (u `<head>` svake stranice).

## Dodavanje novog teksta (ručno)
1. Kopiraj `clanak-sablon.html` pod novim imenom, npr. `bih-reprezentacija.html` (isto za engleski: `en/article-template.html`).
2. Promijeni `<title>`, naslov, podnaslov, datum i tekst. Svaki pasus je jedan `<p>`.
3. U rubrici (`blog.html`, `sport.html`…) kopiraj jedan blok `<article class="article-row">…</article>` i promijeni mu naslov, opis i `href`.
4. Isto uradi u engleskoj verziji, ako tekst postoji na oba jezika.
5. Ako tekst postoji samo na jednom jeziku, prekidač jezika (EN/SR) ostavi da vodi na početnu stranicu tog jezika.

## Top 100
Pjesme su u `data/songs.js`. Unos: `position`, `artist`, `title`, `year`, `youtubeId` (dio linka poslije `v=`), `wiki`, `comment`.
Provjeri naslove na pozicijama 6, 13, 23, 27 i 35 i dodaj YouTube ID za poziciju 34 (Bronski Beat).

## Slike
Stavi ih u `slike/` i u HTML koristi `<img src="slike/profil.jpg" alt="Opis">` (u `en/` stranicama `../slike/...`).
