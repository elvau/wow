# Requirements: Raid-Briefing WoW Forever

**Defined:** 2026-12-10
**Core Value:** Jeder Raider findet vor dem Pull in unter einer Minute heraus, was er buffen muss und was er bei welchem Boss tun soll.

## v1 Requirements

### Daten

- [x] **DATA-01**: Kader (Name, Tag, Uhrzeit, Raid, Gruppen mit Klasse/Spec/Rolle, Ersatz) liegen in `site/data/kader.json`
- [x] **DATA-02**: Buff- und Debuffkatalog mit WoW-Forever-Regeln (raidweit, Gruppe, Klasse; optional; Klassen/Specs) liegt in `site/data/buffs.json`
- [x] **DATA-03**: Bosstaktiken pro Raid (Flügel, Kurzfassung, Mechaniken, Tank/Heiler/DPS, Achtung) liegen in `site/data/<raid>.json`
- [x] **DATA-04**: Erinnerungen (vor dem Raid, im Raid) liegen in `site/data/erinnerungen.json`
- [x] **DATA-05**: Ein Prüfskript meldet Tippfehler (unbekannte Klasse, Buff-ID, Boss, doppelte Namen, volle Gruppen)

### Briefing

- [x] **BRIEF-01**: Kader umschalten (Imba/Lilly), Link mit `#imba` / `#lilly`
- [x] **BRIEF-02**: Countdown zum nächsten Raidtermin
- [x] **BRIEF-03**: Gruppen in Klassenfarben mit Gruppenbuffs je Gruppe
- [x] **BRIEF-04**: Buff- und Debufftabellen mit Status (eingeteilt, offen, fehlt im Kader, optional)
- [x] **BRIEF-05**: Kennzahlen im Kopf (Buffs/Debuffs eingeteilt, Rollenverteilung, Fehlendes)
- [x] **BRIEF-06**: "Ich bin"-Auswahl: eigene Buffaufgaben, Gruppenbuffs und Rollentipps je Boss, Hervorhebung in Gruppen/Tabellen/Taktiken
- [x] **BRIEF-07**: Taktiken nach Flügel filterbar, aufklappbar, mit Quelle
- [x] **BRIEF-08**: Erinnerungen und Forever-Regeln ("gibt es nicht", "nur Anwender")
- [x] **BRIEF-09**: Nutzbar am Handy

### Veröffentlichung

- [x] **PUB-01**: GitHub Action prüft die Daten bei jedem Push
- [ ] **PUB-02**: Seite läuft öffentlich auf GitHub Pages (wartet auf Danis Freigabe)
- [x] **PUB-03**: README erklärt Raidleitern, wie sie Einteilungen ändern

## v2 Requirements

- **TAKT-01**: Eigene Einteilung pro Boss und Kader (`taktik` in kader.json), z. B. Kick-Reihenfolge Kathris
- **RAID-01**: Barrow Deeps und Onyxia als weitere Raids
- **POS-01**: Positionsskizzen pro Boss

## Out of Scope

| Feature | Reason |
|---------|--------|
| Anmeldung | läuft über raid-helper |
| Login/Bearbeiten im Browser | Pflege über GitHub reicht |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| DATA-01..05 | Phase 1 | Complete |
| BRIEF-01..09 | Phase 2 | Complete |
| PUB-01, PUB-03 | Phase 3 | Complete |
| PUB-02 | Phase 3 | Pending |

---
*Requirements defined: 2026-12-10*
