import type { SoftwareProject } from '~/types';

/** Projekte der Seite „Software Projekte“. Verlinkt werden nur öffentliche Repos und öffentliche Seiten. */
export const softwareProjects: Array<SoftwareProject> = [
    {
        name: 'Bühnenpost',
        kind: 'Redaktionswerkzeug für WordPress',
        app: { category: 'BusinessApplication', operatingSystem: 'macOS' },
        image: {
            src: '/images/buehnenpost.webp',
            alt: 'Dashboard von Bühnenpost: links die Pressemitteilungen aus dem Postfach, rechts der daraus geschriebene Entwurf',
            caption: 'Demo-Modus mit erfundenen Mails und Bands'
        },
        description: [
            'In einer Musikredaktion landen täglich Pressemitteilungen im Postfach: neue Alben, Tourdaten, Zusatztermine. Bühnenpost macht daraus fertige Entwürfe für WordPress. Ich habe es für das Musikmagazin Tribe Online entwickelt.',
            'Ein Sprachmodell prüft, ob eine Mail wirklich eine Neuigkeit ist, und schreibt daraus einen eigenständigen Beitrag im Stil der Redaktion. Standardmäßig läuft das Modell lokal auf dem Mac, ohne laufende Kosten. Online geht ein Beitrag erst, wenn ein Mensch ihn geprüft und freigegeben hat.'
        ],
        technologies: ['Bun', 'TypeScript', 'Vue', 'SQLite', 'Ollama', 'WordPress'],
        details: {
            title: 'Was Bühnenpost alles kann',
            features: [
                {
                    title: 'Postfächer sortieren',
                    description:
                        'Liest mehrere Postfächer samt PDF- und Word-Anhängen. Rechnungen und Werbung fliegen raus, doppelt verschickte Mitteilungen werden zusammengefasst.'
                },
                {
                    title: 'Beiträge schreiben',
                    description:
                        'Erstellt Überschrift, Text, Tourdaten, Kategorie, Schlagwörter und SEO-Angaben nach einem Stil-Regelwerk. Aus eigenen Stichpunkten entsteht genauso ein Beitrag.'
                },
                {
                    title: 'Fakten prüfen',
                    description:
                        'Gleicht Termine und Links mit der Original-Mail ab und meldet, was fehlt oder erfunden ist. Bei Sperrfristen warnt es und fragt vor der Freigabe nach.'
                },
                {
                    title: 'Bilder und Videos',
                    description:
                        'Sammelt die Bilder aus der Mail, schlägt passende Fotos aus der Mediathek vor und bindet YouTube-Videos ohne Cookies ein.'
                },
                {
                    title: 'Veröffentlichen und pflegen',
                    description:
                        'Beiträge gehen sofort oder zum geplanten Termin online. Kommt ein Zusatztermin, ergänzt Bühnenpost nach Freigabe den vorhandenen Beitrag.'
                },
                {
                    title: 'Social Media',
                    description:
                        'Schreibt zu jedem Beitrag auf Wunsch kurze Texte für Instagram und Facebook, zum Bearbeiten und Kopieren.'
                },
                {
                    title: 'Statistik',
                    description:
                        'Zeigt Aufrufe, Google-Klicks, Suchbegriffe und Herkunft der Besucher und erkennt, welche Länder vermutlich nur Bots schicken.'
                },
                {
                    title: 'SEO verbessern',
                    description:
                        'Findet Beiträge mit fehlenden oder unpassend langen SEO-Titeln und Beschreibungen und schreibt Vorschläge, die man gesammelt freigeben kann.'
                },
                {
                    title: 'Vorschläge im Hintergrund',
                    description:
                        'Bereitet mehrmals am Tag von selbst einen Entwurf vor und meldet sich mit einer Mitteilung. Themen, die gut laufen, kommen zuerst.'
                }
            ],
            highlight: {
                title: 'Der Konzertkalender auf Tribe Online',
                description: [
                    'Welche Konzerte gibt es diese Woche in der Nähe? Die Antwort steht sonst verstreut auf vielen Websites. Bühnenpost sammelt die Termine von Clubs, Veranstaltern und Ticketmaster für Freiburg, Basel, Karlsruhe und Umgebung, gleicht sie ab und führt doppelte Einträge zusammen.',
                    'Ein eigenes WordPress-Plugin zeigt sie auf Tribe Online. Jeder Termin nennt Datum, Künstler und Location und führt zum Veranstalter.'
                ],
                features: [
                    'Suche nach Band oder Location, Auswahl nach Monat und Ort',
                    'Karte mit allen Locations, geladen erst nach Zustimmung',
                    'Eigene Seiten für Freiburg und Basel',
                    'Termine mit einem Klick im eigenen Kalender speichern',
                    'Kompakte Liste der nächsten Konzerte für die Seitenleiste',
                    'Tipps der Redaktion lassen sich hervorheben'
                ],
                image: {
                    src: '/images/konzertkalender.webp',
                    alt: 'Konzertkalender auf Tribe Online: Karte vom Oberrhein bis in die Schweiz mit der Zahl der Konzerte je Ort, darunter die Termine mit Uhrzeit, Location und Ticketlink'
                }
            }
        },
        links: [
            { label: 'Zum Konzertkalender', href: 'https://www.tribe-online.de/konzerte/' },
            { label: 'Tribe Online besuchen', href: 'https://www.tribe-online.de/' }
        ]
    },
    {
        name: 'Guitar Coach',
        kind: 'Mac-App',
        app: { category: 'EducationalApplication', operatingSystem: 'macOS 14 oder neuer', url: 'https://github.com/AdrianSailerArt/guitar-coach' },
        image: {
            src: '/images/guitar-coach.webp',
            alt: 'Guitar Coach im Spielmodus: Die Noten laufen auf sechs Saiten nach links, darunter zeigt ein Griffbrett den nächsten Ton'
        },
        description: [
            'Gitarre lernen auf dem Mac: Die App hört über das Mikrofon zu und erkennt, ob der Ton stimmt. Klappt ein Griff nicht, sagt sie dir, welche Saite das Problem ist.',
            'Der Kurs beginnt bei der Haltung und dem ersten Lied mit einem Finger und führt über offene Akkorde bis zu Barré und Blues. Dazu kommen Stimmgerät, Liederbuch, Techniklektionen und ein Spielmodus, der auch den Rhythmus bewertet. Eigene Songs lassen sich aus Guitar Pro importieren.',
            'Die App ist kostenlos, auf Deutsch und Englisch, und lässt sich für Linkshänder spiegeln.'
        ],
        links: [
            {
                label: 'Auf GitHub ansehen',
                href: 'https://github.com/AdrianSailerArt/guitar-coach/blob/main/README.de.md'
            }
        ]
    },
    {
        name: 'Discover with Friends',
        kind: 'Web-App',
        app: { category: 'TravelApplication', operatingSystem: 'Webbrowser', url: 'https://github.com/AdrianSailerArt/discoverWithFriends' },
        image: {
            src: '/images/discover-with-friends.webp',
            alt: 'Discover with Friends: Karte von Schottland mit markierten Reiseideen, daneben die Liste mit den Stimmen der Gruppe',
            caption: 'Beispielreise mit erfundenen Personen'
        },
        description: [
            'Reisen gemeinsam planen, ohne dass Ideen im Gruppenchat untergehen: Alle tragen ihre Wunschorte auf einer Karte ein und stimmen darüber ab. Eingeladen wird per Link.',
            'Aus den Favoriten wird eine Route mit Tagesetappen, Fahrzeiten und Unterkünften in der Nähe. Die App teilt außerdem die Ausgaben auf, führt eine gemeinsame Packliste und sammelt Buchungen samt Bestätigungen.'
        ],
        technologies: ['Nuxt', 'TypeScript', 'MapLibre', 'Supabase'],
        links: [
            {
                label: 'Auf GitHub ansehen',
                href: 'https://github.com/AdrianSailerArt/discoverWithFriends'
            }
        ]
    },
    {
        name: 'Amazon Preisvergleich',
        kind: 'Erweiterung für Chrome und Brave',
        app: { category: 'ShoppingApplication', operatingSystem: 'Chrome, Brave' },
        image: {
            src: '/images/amazon-preisvergleich.webp',
            alt: 'Preisvergleich für einen Kopfhörer: Tabelle mit Shops, Preisen und dem Unterschied zum Amazon-Preis',
            caption: 'Beispiel mit erfundenen Preisen'
        },
        description: [
            'Ist Amazon wirklich am günstigsten? Die Erweiterung zeigt direkt auf der Produktseite, was dasselbe Produkt bei MediaMarkt, Saturn, Otto, Cyberport oder Alternate kostet.',
            'Sie gleicht die Modellnummer ab und sortiert Zubehör und auffällig billige Treffer aus. Eigene Shops lassen sich ergänzen. Sperrt ein Shop die Abfrage, führt ein Link direkt zur Suche dort.'
        ],
        technologies: ['JavaScript']
    },
    {
        name: 'adriansailer.de',
        kind: 'Website',
        image: {
            src: '/images/adriansailer-website.webp',
            alt: 'Startseite von adriansailer.de: Schwarzweiß-Portrait mit dem Schriftzug Emotion, Menschen, Schwarzwald'
        },
        description: [
            'Die Seite, auf der du gerade bist: mein Portfolio als Fotograf, selbst gestaltet und entwickelt.',
            'Alle Seiten werden vorab fertig erzeugt und die Fotos automatisch verkleinert, damit auch große Galerien schnell laden. Jedes Bild trägt meine Urheberangaben, und die Schrift kommt vom eigenen Server.'
        ],
        technologies: ['Nuxt', 'TypeScript', 'Tailwind CSS'],
        links: [
            {
                label: 'Auf GitHub ansehen',
                href: 'https://github.com/AdrianSailerArt/adriansailerart'
            }
        ]
    }
];
