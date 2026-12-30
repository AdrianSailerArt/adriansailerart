<script setup lang="ts">
import Text from '~/atomics/text/Text.vue';
import Icon from '~/atomics/icons/Icon.vue';
import { footerNavigation, navigationRoutes, ROUTES } from '~/statics/routes';
import { contactInformation } from '~/resources/contactInformation';

// Alle Bereiche stehen hier fest im HTML, weil das Hauptmenü erst beim Öffnen gerendert wird
const serviceNavigation = navigationRoutes.filter(
    (item) => item.path !== ROUTES.HOME && item.path !== ROUTES.CONTACT
);
</script>
<template>
    <footer class="bg-background pt-medium2 pb-large2 md:py-medium3">
        <div class="mx-auto max-w-7xl px-small2 lg:px-medium flex flex-col gap-small5">
            <nav aria-label="Bereiche">
                <ul class="flex flex-wrap justify-center gap-small4">
                    <li v-for="item in serviceNavigation" :key="item.path">
                        <NuxtLink :to="item.path" class="footer-link">
                            {{ item.name }}
                        </NuxtLink>
                    </li>
                </ul>
            </nav>
            <div
                class="flex flex-col items-center justify-between gap-4 md:flex-row text-center md:text-left"
            >
                <Text>
                    © {{ new Date().getFullYear() }} Adrian Sailer Art. All
                    rights reserved.
                </Text>
                <nav aria-label="Rechtliches und Kontakt">
                    <ul class="flex flex-wrap justify-center gap-small4">
                        <li>
                            <NuxtLink :to="ROUTES.CONTACT" class="footer-link">
                                Kontakt
                            </NuxtLink>
                        </li>
                        <li>
                            <a
                                :href="`tel:${contactInformation.telLink}`"
                                class="footer-link inline-flex items-center gap-small"
                            >
                                <Icon name="Phone" color="inherit" size="small5" />
                                {{ contactInformation.tel }}
                            </a>
                        </li>
                        <li>
                            <a
                                :href="contactInformation.whatsapp"
                                class="footer-link"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                WhatsApp
                                <span class="sr-only">(öffnet in neuem Tab)</span>
                            </a>
                        </li>
                        <li>
                            <a
                                :href="contactInformation.instagram"
                                class="footer-link inline-flex items-center gap-small"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Icon name="PlatformInstagram" color="inherit" size="small5" />
                                Instagram
                                <span class="sr-only">(öffnet in neuem Tab)</span>
                            </a>
                        </li>
                        <li>
                            <a
                                :href="contactInformation.kofi"
                                class="footer-link inline-flex items-center gap-small"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Icon name="Coffee" color="inherit" size="small5" />
                                Auf Ko-fi unterstützen
                                <span class="sr-only">(öffnet in neuem Tab)</span>
                            </a>
                        </li>
                        <li v-for="item in footerNavigation" :key="item.path">
                            <NuxtLink :to="item.path" class="footer-link">
                                {{ item.name }}
                            </NuxtLink>
                        </li>
                    </ul>
                </nav>
                <Text>
                    Made with <span role="img" aria-label="Liebe">❤️</span> by
                    Adrian Sailer
                </Text>
            </div>
        </div>
    </footer>
</template>

<style scoped>
.footer-link {
    text-underline-offset: 3px;
}

.footer-link:hover,
.footer-link:focus-visible {
    text-decoration: underline;
}
</style>
