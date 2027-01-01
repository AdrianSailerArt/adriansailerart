<script setup lang="ts">
import Icon from '~/atomics/icons/Icon.vue';
import Link from '~/atomics/link/Link.vue';
import Sheet from '~/atomics/Sheet.vue';
import Text from '~/atomics/text/Text.vue';
import ProjectFigure from '~/components/projects/ProjectFigure.vue';
import type { SoftwareProject } from '~/types';

type ProjectCardProps = {
    project: SoftwareProject;
};

defineProps<ProjectCardProps>();
</script>

<template>
    <Sheet :straight="!!project.details" :class="['flex flex-col', project.details && 'lg:col-span-2']">
        <div :class="['grid items-start gap-medium', project.details && 'lg:grid-cols-2 lg:gap-x-large']">
            <ProjectFigure :image="project.image" :class="project.details && 'lg:order-2'" />

            <div>
                <Text as="h2" variant="h3">{{ project.name }}</Text>
                <Text variant="bodySemibold" class="mt-small2">{{ project.kind }}</Text>
                <Text
                    v-for="paragraph in project.description"
                    :key="paragraph"
                    class="mt-small4 leading-relaxed"
                >
                    {{ paragraph }}
                </Text>
                <Text v-if="project.technologies" class="mt-small4">
                    <strong>Technik:</strong> {{ project.technologies.join(', ') }}
                </Text>
            </div>
        </div>

        <template v-if="project.details">
            <Text as="h3" variant="h4" class="mt-large">{{ project.details.title }}</Text>
            <ul role="list" class="mt-medium grid gap-medium sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-large">
                <li v-for="feature in project.details.features" :key="feature.title">
                    <Text variant="bodyBold">{{ feature.title }}</Text>
                    <Text class="mt-small2 leading-relaxed">{{ feature.description }}</Text>
                </li>
            </ul>

            <div class="mt-large grid items-start gap-medium lg:grid-cols-2 lg:gap-x-large">
                <ProjectFigure :image="project.details.highlight.image" />
                <div>
                    <Text as="h3" variant="h4">{{ project.details.highlight.title }}</Text>
                    <Text
                        v-for="paragraph in project.details.highlight.description"
                        :key="paragraph"
                        class="mt-small4 leading-relaxed"
                    >
                        {{ paragraph }}
                    </Text>
                    <ul role="list" class="mt-small4 space-y-small3">
                        <li
                            v-for="feature in project.details.highlight.features"
                            :key="feature"
                            class="flex items-start gap-small3"
                        >
                            <Icon name="Check" />
                            <Text as="span">{{ feature }}</Text>
                        </li>
                    </ul>
                </div>
            </div>
        </template>

        <div v-if="project.links" class="mt-auto flex flex-wrap gap-small4 pt-medium">
            <Link
                v-for="link in project.links"
                :key="link.href"
                :to="link.href"
                target="_blank"
                rel="noopener noreferrer"
            >
                {{ link.label }}
                <span class="sr-only"> – {{ project.name }} (öffnet in neuem Tab)</span>
            </Link>
        </div>
    </Sheet>
</template>
