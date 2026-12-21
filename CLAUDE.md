# Our New Europe – Projektanleitung

Website für das Online-Referendum «Our New Europe» (Inhaber: H.L. Schmid, Herrenschwanden, CH).
Test-Hosting auf Vercel (Push auf `main` = neue Version; `vercel.json` setzt das Framework auf Next.js). Die Domain our-new-europe.org wird später umgestellt.

**Lies zuerst `AGENTS.md` und die Next.js-Doku in `node_modules/next/dist/docs/`.** Diese Next-Version (16) kann von deinem Wissen abweichen (z. B. `proxy.ts` statt `middleware.ts`).

## Technik
- Next.js (App Router), TypeScript, Tailwind CSS 4, `motion` für Animationen (`motion/react`).
- Schriften lokal über npm (`@fontsource-variable/inter`, `@fontsource-variable/source-serif-4`), inkl. Kyrillisch. Keine Google-Fonts-Anfragen.
- Vor jedem Commit: `npm run lint` und `npm run build` – beide müssen fehlerfrei sein.

## Sprachen
Deutsch (Vorlage), Französisch, Italienisch, Englisch, Russisch.
- Routen: `/[lang]/…`. `src/proxy.ts` leitet nach Cookie `NEXT_LOCALE` und Browsersprache um.
- Texte: `src/i18n/dict/<sprache>.ts`. **`de.ts` definiert Struktur und Typ**; neue Felder zuerst dort, dann in allen anderen vier Dateien.
- Seiten-Slugs sind in allen Sprachen gleich: bruessel-plus, buerger-plus, about, contact, faq, statistik, begriffe, dokumente, kurzfassung, blog.
- Länderlisten stehen als ISO-Codes im Wörterbuch; die Namen erzeugt `Intl.DisplayNames`.
- FR, IT, EN, RU sind maschinell übersetzt und müssen von Muttersprachlern gegengelesen werden. Besonders Russisch (politische Texte).
- Alte WordPress-URLs werden in `next.config.ts` auf die neuen Seiten (Deutsch) umgeleitet.

## Aufbau
- `src/app/[lang]/…` Seiten (`page.tsx` lädt Wörterbuch, `view.tsx` zeigt es an).
- `src/components/` Header, Footer, Dots (51 Punkte = 51 Länder), ScenarioToggle, Timeline, Counter, LiveEmbed, DocFilter, Reveal.
- Design-Tokens in `src/app/globals.css`: Papier `#f7f3ea`, Tinte (Schwarz) `#16171b`, Bürger+ Morgenrot `#e8502f`, Brüssel+ Kobalt `#2744c8`.
- Logo: Datei des Kunden (rundes Flaggen-Mosaik) als `public/images/logo.webp`, eingebunden in `src/components/Logo.tsx`; Favicon `src/app/icon.png` und `src/app/apple-icon.png` sind daraus erzeugt (zugeschnitten auf einen Kreis). Bei einem neuen Logo alle drei Dateien ersetzen.
- Animationen respektieren «Bewegung reduzieren» (`MotionConfig reducedMotion="user"`).

## Externe Dienste (bleiben bestehen)
- Abstimmung: LimeSurvey auf our-new-europe.de, Umfrage 712368 (`voteUrl()` in `src/i18n/config.ts`).
- Live-Auswertung, Statistik, Petitionskarte: bestehende Seiten (auswertung_start.php, auswertungA.php, auswertungB.php, petition_map.php), eingebettet per `LiveEmbed`.
  Falls der Einbettungs-Schutz (X-Frame-Options) das verhindert, bleibt der Link «in neuem Tab öffnen».

## Regeln für Inhalte
- Nichts erfinden: keine Zahlen, Zitate, Personen. Die Live-Zähler zeigen nur echte Werte der Auswertungsseiten.
- Keine Fotos von Personen des öffentlichen Lebens. Bilder lokal in `public/images` (WebP), nie von fremden Seiten verlinken.
- Aussagen des Kunden nicht abschwächen oder umdeuten.
- Texte sind knapp und eigenständig formuliert und brauchen die Freigabe von H.L. Schmid.

## Offene Punkte
- **Brüssel+**: Seite war auf der alten Website passwortgeschützt; Inhalt fehlt (Platzhalter).
- **Dokumente**: Manifest und Verfassung als PDF fehlen; Petition-PDF verlinkt noch auf die alte Seite. Dateien nach `public/documents/` legen und `href` setzen.
- **Blog**: Beiträge verlinken auf die alte Website; Volltexte als Markdown übernehmen und übersetzen.
- **Erklärvideo** (`simpleshow_Europa.mp4`) von der alten Seite einbauen, sobald die Datei vorliegt.
- **Domain**: Es kommen our-new-europe.org, .ch und .de vor; klären, welche gilt. Danach `SITE` in `src/i18n/config.ts` setzen.
- **Suchmaschinen**: `src/app/robots.ts` sperrt aktuell alles (Testseite). Vor dem Domain-Wechsel öffnen.
- Impressum/Datenschutz fehlen (auf der alten Seite nicht gefunden); mit dem Kunden klären.
