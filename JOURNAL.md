# Journal

## Ziele

### Ubejd



### Maurice



### Stefan



## Konzept

Unser w3schools-store kann am Ende Kategorien, Kunden und Lieferanten anzeigen, Kategorien und Kunden erstellen, ändern und löschen, und die Daten durchsuchen, sortieren und filtern. Wir arbeiten mit den Entities `categories`, `customers` und `suppliers`.

## Vorgehen

Wir bauen die Use Cases nacheinander in drei Blöcken: Zuerst macht Ubejd die ersten drei, dann Maurice drei, dann Stefan drei. Die drei Features bauen wir am Schluss zusammen.

| # | Use Case | Methode | Person |
|---|---|---|---|
| 1 | Kategorien anzeigen | `GET` | Ubejd ✅ |
| 2 | Kategorie erstellen | `POST` | Ubejd ✅ |
| 3 | Kategorie ändern | `PATCH` | Ubejd |
| 4 | Kunden anzeigen | `GET` | Maurice |
| 5 | Kunde erstellen | `POST` | Maurice |
| 6 | Kunde ändern | `PATCH` | Maurice |
| 7 | Lieferanten anzeigen | `GET` | Stefan |
| 8 | Kategorie löschen | `DELETE` | Stefan |
| 9 | Kunde löschen | `DELETE` | Stefan |
| 10 | Kunden suchen | Feature | alle |
| 11 | Produkte nach Preis sortieren | Feature | alle |
| 12 | Produkte nach Kategorie filtern | Feature | alle |

### Wie wir Git einsetzen

Jeder Use Case bekommt einen eigenen Branch mit einem kurzen Namen auf Deutsch, z. B. `kategorie-erstellen`. Wer einen Pull Request erstellt, mergt ihn nicht selbst: Eine andere Person aus der Gruppe reviewt und mergt ihn. Das Journal committen wir direkt auf `main`.

17.12.2026: Pull Request #2 habe ich aus Versehen selbst gemergt. Ab jetzt mergt immer eine andere Person.

## Einträge

### Ubejd

#### 17.12.2026

- Gemacht:
  - Use Case «Kategorien anzeigen» (GET /categories) fertig gemacht: Liste der Kategorien mit Lade- und Fehlermeldung, Route `/categories`, Link im Menü und Tests. Pull Request #1, gemergt von Maurice.
  - Use Case «Kategorie erstellen» (POST /categories) gebaut: Formular mit Name und Beschreibung, Methode `createCategory` im Service, Route `/categories/new`, Link im Menü und Tests. Den Request zuerst mit dem REST Client ausprobiert, dann im Browser getestet und mit GET geprüft, ob die Kategorie in der Datenbank ist. Pull Request #2.
  - Zusammen die Aufteilung der Use Cases festgelegt.
- Gut gelaufen: Beide Use Cases funktionieren, und alle 27 Tests sind grün. Ich verstehe jetzt, wie Branch, Commit, Push, Pull Request und Merge zusammenhängen und welche Dateien bei einem Request beteiligt sind (Seite → Service → REST-API → Datenbank).
- Nicht so gut gelaufen: Beim ersten POST mit dem REST Client kam ein Fehler 500, weil die Kategorie-ID 1234 schon existierte. Die ID vergibt die Datenbank selbst. Ein paar Tippfehler (fehlende Klammern, `ture` statt `true`, ein `:` zu viel) haben die App kurz blockiert. Den Pull Request #2 habe ich selbst gemergt, statt ihn von jemand anderem reviewen zu lassen.

#### 30.11.2026

- Gemacht: Journal aus der Vorlage angelegt und auf GitHub hochgeladen.
- Gut gelaufen: Fork, Einladungen und der erste Push haben funktioniert.
- Nicht so gut gelaufen: –

### Maurice

### Stefan
