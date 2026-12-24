# Osteopathie Kamila Pilat

Strona gabinetu po niemiecku, angielsku i polsku. GitHub Pages buduje ją sam (Jekyll), nic nie trzeba instalować.

## Włączenie strony

Settings → Pages → Source: **Deploy from a branch** → Branch: **main**, folder **/ (root)** → Save.
Po chwili strona działa pod adresem https://bartoszkrop.github.io/kamila/

## Jak coś zmienić

Otwórz plik na GitHubie, kliknij ołówek, zmień tekst i zapisz (Commit changes). Strona odświeży się sama po chwili.

| Co | Gdzie |
| --- | --- |
| Ceny, czas wizyt, godziny, e-mail, telefon, linki do Doctolib | `_data/praxis.yml` (raz dla wszystkich języków) |
| Opinie z Google | `_data/opinie.yml` (wzór w środku; tylko prawdziwe, słowo w słowo) |
| Teksty | `_data/de.yml`, `_data/en.yml`, `_data/pl.yml` |
| Zdjęcia | `assets/img/` (podmień plik, zostaw nazwę) |
| Kolory | początek `assets/css/style.css` |
| Impressum | `impressum.html` |

W plikach `.yml` zostaw wcięcia bez zmian. Tekst zawierający dwukropek ze spacją musi być w cudzysłowie.
Dni i godziny dla Google są osobno, w `_layouts/default.html` (`openingHoursSpecification`).

## Zanim strona zastąpi osteo-pilat.de

- [ ] Kamila akceptuje treść, zdjęcia i publikację
- [ ] Nowa polityka prywatności (Datenschutz). Obecna opisuje Squarespace, a link w `_data/praxis.yml` prowadzi do starej strony i po jej wyłączeniu przestanie działać
- [ ] Potwierdzony numer telefonu w Impressum (poprawiony na numer z profilu Google)
- [ ] Oryginalne zdjęcia zamiast obecnych kopii w `assets/img/`
- [ ] `oficjalna: true` w `_config.yml`, dopiero wtedy Google zacznie indeksować stronę
- [ ] Własna domena w Settings → Pages. Stare adresy podstron już mają przekierowania
