<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import {
    isTextInput,
    resolveCursorAction,
    type CursorAction
} from '~/composables/useCursorAction';

/**
 * Eigener Mauszeiger: ein Punkt, der über Klickbarem zum handgezeichneten Kreis wird
 * und Play, Vollbild oder Lesen nennt, sonst nur etwas größer wird. Der System-Zeiger ist dann
 * ausgeblendet, nur in Textfeldern bleibt der normale Text-Cursor.
 * Tastatur und Screenreader bekommen die Information über die Labels der Elemente.
 * Nur bei feinem Zeiger (Maus/Trackpad), nicht auf Touch.
 */
const HTML_CLASS = 'has-action-cursor';

const dotEl = ref<HTMLElement | null>(null);
const ringEl = ref<HTMLElement | null>(null);
const enabled = ref(false);
const visible = ref(false);
const overText = ref(false);
const action = ref<CursorAction>(null);
const drawKey = ref(0);
const pressed = ref(false);

let targetX = 0;
let targetY = 0;
let x = 0;
let y = 0;
let frame = 0;
let lastTarget: EventTarget | null = null;
let reducedMotion = false;

const setAction = (next: CursorAction) => {
    if (next === action.value) return;
    // Bei neuer Beschriftung wird der Kreis neu gezeichnet
    if (next !== null) drawKey.value++;
    action.value = next;
};

const place = (el: HTMLElement | null, px: number, py: number) => {
    if (el) el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
};

// Der Punkt sitzt immer genau auf der Zeigerspitze, nur der Kreis zieht leicht nach
const render = () => {
    const ease = reducedMotion ? 1 : 0.3;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    place(ringEl.value, x, y);
    frame =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.1
            ? requestAnimationFrame(render)
            : 0;
};

const queueRender = () => {
    if (!frame) frame = requestAnimationFrame(render);
};

const handleMove = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return;

    targetX = event.clientX;
    targetY = event.clientY;
    if (!visible.value) {
        // Ohne Nachziehen an der Einstiegsstelle beginnen
        x = targetX;
        y = targetY;
        visible.value = true;
    }
    place(dotEl.value, targetX, targetY);

    lastTarget = event.target;
    overText.value = isTextInput(event.target);
    setAction(resolveCursorAction(event.target));
    queueRender();
};

// Nach einem Klick kann sich die Aktion ändern (FAQ geöffnet, Vollbild offen …)
const handleClick = () => {
    setTimeout(() => {
        const under = document.elementFromPoint(targetX, targetY) ?? lastTarget;
        setAction(resolveCursorAction(under));
    }, 0);
};

const handleDown = () => (pressed.value = true);
const handleUp = () => (pressed.value = false);
const handleLeave = () => (visible.value = false);

onMounted(() => {
    const finePointer = globalThis.matchMedia(
        '(hover: hover) and (pointer: fine)'
    );
    if (!finePointer.matches) return;

    reducedMotion = globalThis.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;
    enabled.value = true;
    document.documentElement.classList.add(HTML_CLASS);

    globalThis.addEventListener('pointermove', handleMove, { passive: true });
    globalThis.addEventListener('pointerdown', handleDown, { passive: true });
    globalThis.addEventListener('pointerup', handleUp, { passive: true });
    globalThis.addEventListener('click', handleClick, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
});

onUnmounted(() => {
    cancelAnimationFrame(frame);
    document.documentElement.classList.remove(HTML_CLASS);
    globalThis.removeEventListener('pointermove', handleMove);
    globalThis.removeEventListener('pointerdown', handleDown);
    globalThis.removeEventListener('pointerup', handleUp);
    globalThis.removeEventListener('click', handleClick);
    document.documentElement.removeEventListener('pointerleave', handleLeave);
});
</script>

<template>
    <div
        v-if="enabled"
        class="action-cursor"
        :class="{ 'is-hidden': !visible || overText }"
        aria-hidden="true"
    >
        <span ref="dotEl" class="action-cursor__pos">
            <span
                class="action-cursor__dot"
                :class="{ 'is-shrunk': !!action, 'is-pressed': pressed }"
            />
        </span>
        <div ref="ringEl" class="action-cursor__pos">
            <div
                class="action-cursor__body"
                :class="{
                    'is-active': action !== null,
                    'has-label': !!action,
                    'is-pressed': pressed
                }"
            >
                <svg
                    :key="drawKey"
                    class="action-cursor__sketch"
                    viewBox="0 0 100 100"
                    fill="none"
                >
                    <path
                        pathLength="1"
                        d="M79 21C63 6 27 7 13 34C1 59 22 91 53 90C84 89 98 62 90 37C84 19 64 9 42 13"
                    />
                    <path
                        class="action-cursor__second"
                        pathLength="1"
                        d="M24 20C40 9 71 11 84 30C95 47 89 76 67 86"
                    />
                </svg>
                <span class="action-cursor__label">{{ action }}</span>
            </div>
        </div>
    </div>
</template>

<style scoped>
.action-cursor {
    position: fixed;
    top: 0;
    left: 0;
    z-index: var(--z-index-tooltip);
    pointer-events: none;
    transition: opacity 0.15s ease;
}

.action-cursor__pos {
    position: absolute;
    top: 0;
    left: 0;
    will-change: transform;
}

.action-cursor.is-hidden {
    opacity: 0;
}

/* Der Punkt ist die eigentliche Zeigerspitze, mit hellem Rand auf dunklen Bildern sichtbar */
.action-cursor__dot {
    position: absolute;
    width: 0.625rem;
    height: 0.625rem;
    margin: -0.3125rem 0 0 -0.3125rem;
    border-radius: 50%;
    background: var(--color-primary);
    box-shadow: 0 0 0 1.5px var(--color-white);
    transition: transform 0.2s ease;
}

.action-cursor__dot.is-shrunk {
    transform: scale(0.5);
}

.action-cursor__dot.is-pressed {
    transform: scale(1.6);
}

.action-cursor__body {
    --size: 5.5rem;
    position: absolute;
    width: var(--size);
    height: var(--size);
    margin: calc(var(--size) / -2) 0 0 calc(var(--size) / -2);
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: color-mix(in srgb, var(--color-white) 82%, transparent);
    backdrop-filter: blur(6px);
    opacity: 0;
    transform: scale(0.3) rotate(-12deg);
    transition:
        opacity 0.2s ease,
        transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.action-cursor__body.is-active {
    opacity: 1;
    transform: scale(0.6) rotate(-4deg);
}

.action-cursor__body.is-active.has-label {
    transform: scale(1) rotate(-4deg);
}

.action-cursor__body.is-active.is-pressed {
    transform: scale(0.85) rotate(-8deg);
}

.action-cursor__sketch {
    position: absolute;
    inset: -8%;
    width: 116%;
    height: 116%;
    stroke: var(--color-primary);
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.action-cursor__sketch path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    animation: sketch-draw 0.45s ease-out forwards;
}

.action-cursor__sketch .action-cursor__second {
    stroke-width: 1.4;
    opacity: 0.55;
    animation-delay: 0.2s;
}

.action-cursor__label {
    position: relative;
    max-width: 80%;
    color: var(--color-black);
    font-size: var(--text-xs);
    font-weight: 600;
    letter-spacing: 0.04em;
    line-height: 1.1;
    text-align: center;
    text-transform: uppercase;
}

@keyframes sketch-draw {
    to {
        stroke-dashoffset: 0;
    }
}

@media (prefers-reduced-motion: reduce) {
    .action-cursor__dot,
    .action-cursor__body {
        transition: opacity 0.2s ease;
    }

    .action-cursor__sketch path {
        animation: none;
        stroke-dashoffset: 0;
    }
}
</style>

<style>
/* System-Zeiger aus, sobald der eigene Zeiger läuft; Textfelder behalten den Text-Cursor */
html.has-action-cursor,
html.has-action-cursor * {
    cursor: none !important;
}

html.has-action-cursor :is(input, textarea, select, [contenteditable='true']) {
    cursor: text !important;
}

html.has-action-cursor select {
    cursor: default !important;
}
</style>
