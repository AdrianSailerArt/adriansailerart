export type MediumReference = {
    id: number;
    alt?: string;
    title?: string;
    media: string;
    /** Bildausschnitt in quadratischen Vorschauen (CSS object-position), Standard ist die Mitte */
    objectPosition?: string;
};  
export type Plan = {
    name: string;
    price: number | string;
    description: string;
    features: Array<string>;
    highlight?: boolean;
    /** Preis ist ein Mindestpreis ("ab 149 €") */
    priceFrom?: boolean;
};

export type ProcessStep = {
    title: string;
    description: string;
};

export type FaqEntry = {
    question: string;
    answer: string;
};

/** Ein Ort zum Fotografieren, z. B. für die Fotospot-Seiten und ihr Schema */
export type PhotoSpot = {
    name: string;
    description: string;
    /** Ort, in dem der Spot liegt, z. B. „Freiburg im Breisgau“ */
    locality: string;
    latitude: number;
    longitude: number;
    image?: string;
};

/** Screenshot eines Projekts im Querformat, 1400 × 880 px. `caption` steht sichtbar darunter */
export type ProjectImage = {
    src: string;
    alt: string;
    caption?: string;
};

/** Ein Softwareprojekt auf der Seite „Software Projekte“ */
export type SoftwareProject = {
    name: string;
    /** Art des Projekts, z. B. „Mac-App“ */
    kind: string;
    /** Absätze der Beschreibung */
    description: Array<string>;
    image: ProjectImage;
    technologies?: Array<string>;
    /** Ausführliche Vorstellung, die Karte geht dann über die ganze Breite */
    details?: {
        title: string;
        features: Array<{ title: string; description: string }>;
        /** Teil des Projekts mit eigenem Bild */
        highlight: {
            title: string;
            description: Array<string>;
            features: Array<string>;
            image: ProjectImage;
        };
    };
    links?: Array<{ label: string; href: string }>;
    /** Angaben für Suchmaschinen (schema.org `SoftwareApplication`) */
    app?: { category: string; operatingSystem: string; url?: string };
};
