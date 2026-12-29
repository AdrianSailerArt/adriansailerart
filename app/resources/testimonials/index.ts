/**
 * Rezensionen aus dem Google-Unternehmensprofil, Text unverändert übernommen.
 * Namen gekürzt (Vorname + Initial), Firmen mit vollem Namen.
 * Neue Rezensionen oben ergänzen und `googleRating` aktualisieren.
 */
export type Testimonial = {
    author: string;
    text: string;
    rating: number;
    /** Wie Google es anzeigt, z. B. "2019" */
    year: string;
};

export const googleRating = {
    average: 4.7,
    count: 14,
    /** Stand der Zahlen oben */
    checkedAt: 'Dezember 2026'
};

export const testimonials: Array<Testimonial> = [
    {
        author: 'ANORAK Management',
        rating: 5,
        year: '2026',
        text: 'Adi ist für uns nicht nur ein professioneller Fotograf, sondern jemand, dem wir zu 100 % vertrauen. Wir feiern nicht nur seine Arbeit, sondern auch seine Persönlichkeit. Bei unserm Shooting für unsere Metalcore-Band ANORAK, hat einmal mehr bewiesen, wie viel Expertise, Leidenschaft und Professionalität in seiner Arbeit steckt.\n\nWir kennen Adi schon seit vielen Jahren und schätzen nicht nur sein fotografisches Auge, sondern auch seine Flexibilität, seine zuverlässige Kommunikation und seinen professionellen Umgang mit Daten, Bildbearbeitung und allem, was dazugehört. Man merkt einfach, dass er weiß, was er tut und einen extrem hohen Anspruch an seine eigene Arbeit hat.\n\nWas genauso viel wert ist: Die Shootings mit ihm machen einfach verdammt viel Spaß! Es gibt immer was zu lachen und die gemeinsame Zeit bleibt definitiv unvergesslich. Umso mehr freue ich mich darauf, wenn er hoffentlich auch unsere zukünftigen Konzerte fotografisch begleiten wird.\n\nWer außergewöhnliche, individuelle und vor allem High-End-Fotos möchte, ist bei Adi genau richtig. Absolute Empfehlung und verdiente 5 Sterne! 🤘\n\nAll the love\nANORAK'
    },
    {
        author: 'Bernd W.',
        rating: 5,
        year: '2025',
        text: 'Adrian hat ein feines Gespür für Fotografie. Seine Bilder wirken durchdacht und gleichzeitig intuitiv – das zeigt sich auch in dem Kalender, den ich von ihm bekommen habe. Jeder Monat bringt eine neue Stimmung, eingefangen mit viel Gefühl für Licht und Komposition. Man merkt, dass hier jemand mit Leidenschaft hinter der Kamera steht.'
    },
    {
        author: 'Agnes K.',
        rating: 5,
        year: '2024',
        text: 'Klare Empfehlung: zuverlässig und professionell. Wir haben ein kleines Fotoshooting gemacht und sind mit den Ergebnissen sehr zufrieden.'
    },
    {
        author: 'Ralf',
        rating: 5,
        year: '2022',
        text: 'Netter, freundlicher, junger Fotograf. Klasse Bilder. Danke!'
    },
    {
        author: 'Elvira F.',
        rating: 5,
        year: '2021',
        text: 'Die Zusammenarbeit macht jedes mal aufs neue Spaß, die Ergebnisse sind schnell da und übertreffen stets die Erwartungen;) Adrian weiß auf jeden Fall mit Licht und Schatten umzugehen!'
    },
    {
        author: 'Florian S.',
        rating: 5,
        year: '2021',
        text: 'Super Fotograf. Schönes Studio. Tolle Fotos. Gerne wieder!'
    },
    {
        author: 'Heinz B.',
        rating: 5,
        year: '2020',
        text: 'Ich kann den Adrian nur empfehlen. Er macht hoch professionelle Fotos.'
    },
    {
        author: 'Mad Era',
        rating: 5,
        year: '2020',
        text: 'Rundum professionell und sehr zufrieden mit den Ergebnissen.'
    },
    {
        author: 'Eightrocks Photography',
        rating: 5,
        year: '2020',
        text: 'Adrian Sailer ist ein absoluter Profi mit dem Gespür für tolle Fotos. Er kennt sich mit Licht aus und weiß sofort wie er alles und jeden perfekt ablichtet. Es ist eine Freude mit ihm zu arbeiten.'
    }
];
