# Roadmap: Raid-Briefing WoW Forever

## Overview

Erst die Daten mit korrekten WoW-Forever-Regeln, dann die Briefing-Seite darauf, dann Veröffentlichung auf GitHub Pages.

## Phases

- [x] **Phase 1: Daten und Forever-Regeln** - Kader, Buffkatalog, Hyjal-Taktiken, Erinnerungen als JSON plus Prüfskript
- [x] **Phase 2: Briefing-Seite** - Statische Seite mit Gruppen, Buffs, Debuffs, Taktiken, Erinnerungen und "Ich bin"-Sicht
- [ ] **Phase 3: Veröffentlichung** - Prüf-Action, GitHub Pages, Anleitung für Raidleiter

## Phase Details

### Phase 1: Daten und Forever-Regeln
**Goal**: Alle Inhalte liegen als gepflegte JSON-Dateien vor und stimmen für WoW Forever
**Depends on**: Nothing (first phase)
**Requirements**: DATA-01, DATA-02, DATA-03, DATA-04, DATA-05
**Success Criteria** (what must be TRUE):
  1. Kein Buff im Katalog, den es in Forever nicht gibt (Rettung, Licht, Refugium, Fluch der Schatten)
  2. Mondkin-Aura und Rudelführer sind ein Eintrag
  3. `node scripts/validate.mjs` meldet "Daten ok"
**Plans**: 1 plan

Plans:
- [x] 01-01: Datenmodell, Forever-Recherche, Hyjal-Taktiken aus Progress-Video

### Phase 2: Briefing-Seite
**Goal**: Jeder Raider sieht alles Wichtige auf einen Blick, auch am Handy
**Depends on**: Phase 1
**Requirements**: BRIEF-01..09
**Success Criteria** (what must be TRUE):
  1. Kader-Umschalter und "Ich bin"-Auswahl funktionieren und bleiben gespeichert
  2. Fehlende Buffs werden rot markiert
  3. Keine Konsolenfehler, Layout bei 390 px Breite lesbar
**Plans**: 1 plan

Plans:
- [x] 02-01: Seite, Stil, Rendering aus JSON

### Phase 3: Veröffentlichung
**Goal**: Der Raid erreicht die Seite über einen Link, Datenfehler fallen vor dem Deploy auf
**Depends on**: Phase 2
**Requirements**: PUB-01, PUB-02, PUB-03
**Success Criteria** (what must be TRUE):
  1. Action "Daten prüfen" läuft bei Push und PR
  2. Seite unter https://elvau.github.io/wow/ erreichbar
**Plans**: 1 plan

Plans:
- [ ] 03-01: Workflows, README; Pages aktivieren nach Freigabe

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Daten und Forever-Regeln | 1/1 | Complete | 2026-12-10 |
| 2. Briefing-Seite | 1/1 | Complete | 2026-12-10 |
| 3. Veröffentlichung | 0/1 | In progress | - |
