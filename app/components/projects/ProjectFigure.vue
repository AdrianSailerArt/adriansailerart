<script setup lang="ts">
import Text from '~/atomics/text/Text.vue';
import type { ProjectImage } from '~/types';

type ProjectFigureProps = {
    image: ProjectImage;
};

defineProps<ProjectFigureProps>();
</script>

<template>
    <figure>
        <NuxtImg
            :src="image.src"
            :alt="image.alt"
            width="1400"
            height="880"
            preset="static"
            sizes="xs:100vw lg:50vw 2xl:50vw"
            loading="lazy"
            class="h-auto w-full border border-black"
        />
        <figcaption v-if="image.caption">
            <Text variant="caption" class="mt-small2">{{ image.caption }}</Text>
        </figcaption>
    </figure>
</template>
