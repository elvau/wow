# Raid-Briefing WoW Forever

- Sprache: Deutsch. Boss- und Fähigkeitsnamen auf Englisch wie im Spiel, Klassen- und Buffnamen auf Deutsch.
- Spiel ist **WoW Forever**, nicht Classic. Buffregeln nie aus Classic-Wissen ableiten. Prüfen über https://www.wowhead.com/forever/ oder nachfragen. Bekannt: Mondkin-Aura = Rudelführer (ein Buff); Segen der Rettung, Segen des Lichts, Refugium, Fluch der Schatten gibt es nicht. Details: `.planning/research/WOW-FOREVER.md`.
- Inhalte nur in `site/data/*.json`, Darstellung in `site/js/app.js`. Kein Build-Schritt.
- Nach jeder Datenänderung: `node scripts/validate.mjs`.
- Planung läuft über GSD (`.planning/`).
