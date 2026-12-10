# 04-01 Summary: Totem-Plan

**Status:** Complete · 2026-12-10

## Recherche (Wowhead Forever, Tooltips und Werkzeug-Element)

- Raidweit (30 m): Erdstärke, Windzorn, Luftgleiche Anmut, Flammenzunge, Feuer-, Frost-, Naturwiderstand.
- Nur Gruppe: Steinhaut, Erdstoß, Erdung, Windmauer, Manaquelle, Manaflut, Heilender Fluss, Gift-/Krankheitsreinigung.
- Elemente wie Classic: Naturwiderstand = Luft, Feuerwiderstand = Wasser, Frostwiderstand = Feuer.
- Totem der beruhigenden Winde existiert nicht.

## Umsetzung

- `buffs.json`: `totems` (21 Einträge mit Element, Reichweite, Kurzname) und `totemRegeln`.
- `kader.json`: `totems` (Standard je Schamane) und `totemsBoss` (Wechsel je Boss mit Notiz).
- Imba: Gruppentausch vorgeschlagen, damit beide Tanks bei KALLE (Steinhaut) stehen. Fubi übernimmt Resi-Wechsel.
- Lilly: Köfte und Bimb Steinhaut in den Tankgruppen, elvau Erdstärke raidweit, barty Erdstoß, Windmauer und Resi-Wechsel.
- Seite: Abschnitt "Totems", Gruppentotems unter den Gruppen, "Deine Totems", Totemwechsel in Bosskarten.
- `validate.mjs`: prüft Schamane, Element und Totemnamen.

## Verifikation

- `node scripts/validate.mjs` → Daten ok
- Playwright 1280 px: keine Konsolenfehler, Totem-Tabelle, Bosswechsel und "Deine Totems" sichtbar
