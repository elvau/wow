# Recherche: WoW Forever Buffs, Debuffs und Hyjal

**Stand:** 2026-12-10 · Client 1.60.1

## Quellen

- Wowhead Forever Zauberdatenbank (https://www.wowhead.com/forever/) – Tooltips direkt geprüft
- Blizzard Hotfixes bis 8.12.2026
- Icy Veins / Wowhead News "Raid-wide buffs" (Beta-Build), ConquestCapped, RankedBoost (Fanseiten, teils widersprüchlich)
- Progress-Video Hyjal (Shindigg): https://www.youtube.com/watch?v=itCVJvogAM0
- Danis Erfahrung im Spiel (Vorrang bei Widersprüchen)

## Bestätigt über Wowhead-Tooltips

| Zauber | Forever-Tooltip (gekürzt) |
|--------|---------------------------|
| Leader of the Pack | Katze/Bär: +3 % Critical Strike für Gruppe/Raid in 45 m |
| Moonkin Aura / Form | +3 % Critical Strike für Gruppe/Raid in 45 m → gleicher Buff wie Rudelführer |
| Trueshot Aura | +90 Ranged AP, Gruppe/Raid 45 m, 30 min |
| Hunter's Mark | +90 Ranged AP |
| Windfury / Flametongue / Grace of Air / Strength of Earth | Gruppe/Raid in 30 m |
| Fire Resistance Totem | Gruppe/Raid in 30 m, +60 |
| Aspect of the Wild | Gruppe/Raid in 30 m, +60 Natur |
| Mana Spring / Mana Tide | nur Gruppe |
| Vampiric Embrace | Gruppe, 10 % des Schattenschadens |
| Fire Vulnerability (Imp. Scorch) | "Fire damage taken from the Mage" → nur Anwender |
| Stormstrike | nur eigener nächster Zauber |
| Greater Blessing of Kings/Might/Wisdom | pro Klasse, ein Segen pro Paladin |
| Curse of Recklessness | −505 Rüstung, ein Fluch pro Hexer |

## Nicht in der Forever-Datenbank

Blessing of Salvation (1038), Greater Blessing of Salvation (25895), Blessing of Light (19977), Blessing of Sanctuary (20911), Curse of Shadow (17937), Tranquil Air Totem (25908), Mass Salvation.

## Widersprüche

- Fanseiten nennen Rudelführer und Mondkin teils "stapelbar", teils "exklusiv". Tooltips sind identisch, Dani: derselbe Buff → ein Eintrag.
- Beta-Notizen nannten "Salvation" als Nicht-Segen; live laut Datenbank und Dani nicht vorhanden.
- Debuff-Limit für Forever ist nicht dokumentiert.

## Hyjal Summit

- 20 Spieler, 13 Bosse, wöchentlicher Reset, keine Einstimmung.
- Reihenfolge laut Video: Bandalar → Old Gloomlurker → drei Flügel frei wählbar (Untot: Gharalis, Kathris · Schnee: Anara, Minderel, Stillwind · Dritter: Ancient of Decay, Time-Lost Battalion, Sylvestris) → Council of Thorns → Nythus → The Wild King.
- Taktiken stehen in `site/data/hyjal.json`.

## Totems (geprüft 2026-12-10)

| Element | Raidweit | Nur Gruppe | Gegner |
|---------|----------|------------|--------|
| Erde | Erdstärke | Steinhaut, Erdstoß | Erdbindung, Steinklaue |
| Feuer | Flammenzunge, Frostwiderstand | – | Verbrennung, Magma, Feuernova |
| Wasser | Feuerwiderstand | Manaquelle, Manaflut, Heilender Fluss, Gift-/Krankheitsreinigung | – |
| Luft | Windzorn, Luftgleiche Anmut, Naturwiderstand | Erdung, Windmauer | – |
