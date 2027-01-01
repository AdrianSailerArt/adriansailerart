<script lang="ts" setup>
import Text from '~/atomics/text/Text.vue';
import ProjectCard from '~/components/projects/ProjectCard.vue';
import { softwareProjectsIntro } from '~/resources/intros';
import { softwareProjects } from '~/resources/softwareProjects';

useSocialImage('/adrian-sailer.jpg', 'Adrian Sailer mit Sofortbildkamera im Studio');

useSoftwareProjectSchema(softwareProjects);

useSeoMeta({
    title: 'Software Projekte & Agentic Coding',
    ogTitle: 'Software Projekte von Adrian Sailer',
    description:
        'Adrian Sailer, Softwareentwickler bei Freiburg mit Schwerpunkt Agentic Coding. Projekte: Bühnenpost mit Konzertkalender, Guitar Coach und mehr.',
    ogDescription: 'Apps, Web-Projekte und Werkzeuge von Softwareentwickler Adrian Sailer, Schwerpunkt Agentic Coding.',
    keywords: 'Softwareentwickler Freiburg, Agentic Coding, Software Projekte, WordPress Plugin, Nuxt, TypeScript',
    ogType: 'website'
});
</script>

<template>
    <div class="overflow-x-hidden pb-large">
        <Text as="h1" variant="h1" class="px-small4 pt-large text-center">Software Projekte</Text>

        <PageIntro :paragraphs="softwareProjectsIntro" />

        <div class="mx-auto mt-large grid max-w-7xl gap-large px-medium lg:grid-cols-2">
            <ProjectCard
                v-for="project in softwareProjects"
                :key="project.name"
                v-reveal="project.details ? false : undefined"
                :project="project"
            />
        </div>
    </div>
</template>
