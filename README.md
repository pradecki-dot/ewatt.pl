# EWATT (ewatt.pl)

Statyczna witryna w języku polskim. Wersje językowe można później dodać w katalogach `/en/`, `/de/`, `/fr/`, `/zh/` przy tych samych ścieżkach.

**Tylko kopia lokalna.** Nic nie wgrywać na OVH ani nigdzie indziej bez zgody. Bez Netlify.

## Podgląd lokalny

```bash
python3 -m http.server 8102 --bind 127.0.0.1
```

Adres: `http://127.0.0.1:8102/`

## Strony

- `/`
- `/motocykle/`
- `/motocykle/beast-l/`
- `/baterie/`
- `/ladowarki/`
- `/o-ewatt/`
- `/kontakt/`
- `/polityka-prywatnosci/`
- `/motocykle/beast-m/`
- `/motocykle/beast-m-homologacja/`
- `/motocykle/beast-xs/`
- `/en/`
- `/en/motocykle/`
- `/en/motocykle/beast-l/`
- `/en/baterie/`
- `/en/ladowarki/`
- `/en/o-ewatt/`
- `/en/kontakt/`
- `/en/polityka-prywatnosci/`
- `/en/motocykle/beast-m/`
- `/en/motocykle/beast-m-homologacja/`
- `/en/motocykle/beast-xs/`
- `/de/`
- `/de/motocykle/`
- `/de/motocykle/beast-l/`
- `/de/baterie/`
- `/de/ladowarki/`
- `/de/o-ewatt/`
- `/de/kontakt/`
- `/de/polityka-prywatnosci/`
- `/de/motocykle/beast-m/`
- `/de/motocykle/beast-m-homologacja/`
- `/de/motocykle/beast-xs/`
- `/fr/`
- `/fr/motocykle/`
- `/fr/motocykle/beast-l/`
- `/fr/baterie/`
- `/fr/ladowarki/`
- `/fr/o-ewatt/`
- `/fr/kontakt/`
- `/fr/polityka-prywatnosci/`
- `/fr/motocykle/beast-m/`
- `/fr/motocykle/beast-m-homologacja/`
- `/fr/motocykle/beast-xs/`
- `/zh/`
- `/zh/motocykle/`
- `/zh/motocykle/beast-l/`
- `/zh/baterie/`
- `/zh/ladowarki/`
- `/zh/o-ewatt/`
- `/zh/kontakt/`
- `/zh/polityka-prywatnosci/`
- `/zh/motocykle/beast-m/`
- `/zh/motocykle/beast-m-homologacja/`
- `/zh/motocykle/beast-xs/`

## Publikacja (jeszcze nie robić)

1. W panelu OVH dodać domenę jako multisite do istniejącego hostingu e-offroad (osobny docroot).
2. Rekord A (i www) ustawić na `188.165.21.8` (opcjonalnie AAAA jak przy e-offroad.com).
3. Włączyć certyfikat SSL.
4. Wgrać zawartość tego katalogu do docrootu. Nie ruszać `www`, krcha.art, kh.art ani istniejącego docrootu e-offroad.com.
