import type { SoftwareProject } from '~/types';

/**
 * Beschreibt die Projekte einer Seite für Suchmaschinen als Liste von schema.org `SoftwareApplication`,
 * mit Adrian Sailer als Urheber (gleiche @id wie auf „Über mich“).
 * Projekte ohne `app`-Angaben, etwa die Website selbst, bleiben außen vor.
 */
export const useSoftwareProjectSchema = (projects: Array<SoftwareProject>) => {
    const { url } = useSiteConfig();
    const base = url.replace(/\/$/, '');
    const personId = `${base}/#adrian-sailer`;

    useSchemaOrg([
        {
            '@type': 'Person',
            '@id': personId,
            name: 'Adrian Sailer',
            jobTitle: ['Softwareentwickler', 'Fotograf'],
            description: 'Softwareentwickler mit Schwerpunkt Agentic Coding und Fotograf aus Sexau bei Freiburg, Medieninformatiker (B.Sc.).',
            image: `${base}/adrian-sailer.jpg`,
            url: `${base}/about/`,
            knowsAbout: ['Softwareentwicklung', 'Agentic Coding', 'KI-Agenten', 'TypeScript', 'Vue', 'Nuxt', 'WordPress'],
            sameAs: ['https://github.com/AdrianSailerArt']
        },
        {
            '@type': 'ItemList',
            name: 'Software Projekte von Adrian Sailer',
            itemListElement: projects
                .flatMap((project) => (project.app ? [{ project, app: project.app }] : []))
                .map(({ project, app }, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    item: {
                        '@type': 'SoftwareApplication',
                        name: project.name,
                        description: project.description.join(' '),
                        image: `${base}${project.image.src}`,
                        applicationCategory: app.category,
                        operatingSystem: app.operatingSystem,
                        author: { '@id': personId },
                        ...(project.details
                            ? { featureList: project.details.features.map((feature) => feature.title) }
                            : {}),
                        ...(app.url ? { url: app.url } : {})
                    }
                }))
        }
    ]);
};
