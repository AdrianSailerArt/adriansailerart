/**
 * Ermittelt für das Element unter der Maus, was der eigene Zeiger zeigt.
 * Beschriftet werden nur drei Aktionen: Play, Vollbild und Lesen.
 * Alles andere Klickbare bekommt einen etwas größeren Kreis ohne Text.
 *
 * - `data-cursor="Text"` setzt die Beschriftung ausdrücklich, `data-cursor=""` = Kreis ohne Text.
 * - `null` = nur Punkt, `''` = größerer Kreis ohne Text.
 */
export type CursorAction = string | null;

const TEXT_INPUT = 'input, textarea, select, [contenteditable="true"]';
const PLAY = 'video, [aria-label^="Video"], [aria-label*="abspielen" i]';
const INTERACTIVE =
    'a[href], button, summary, [role="button"], [role="tab"], label[for], .cursor-pointer, .cursor-grab, .cursor-grabbing';

/** Textfelder behalten den normalen Text-Cursor, dort tritt der eigene Zeiger zurück. */
export const isTextInput = (target: EventTarget | null) =>
    target instanceof Element && !!target.closest(TEXT_INPUT);

export const resolveCursorAction = (target: EventTarget | null): CursorAction => {
    if (!(target instanceof Element)) return null;

    const explicit = target.closest<HTMLElement>('[data-cursor]');
    if (explicit) return explicit.dataset.cursor ?? '';

    if (isTextInput(target)) return null;

    if (target.closest(PLAY)) return 'Play';

    if (target.closest('[aria-label^="Bild vergrößern"]')) return 'Vollbild';

    // Geschlossene FAQ-Frage: Antwort lesen; offene schließt nur noch
    const summary = target.closest('summary');
    if (summary) return summary.parentElement?.hasAttribute('open') ? '' : 'Lesen';

    const interactive = target.closest(INTERACTIVE);
    if (interactive && !interactive.matches(':disabled')) return '';

    return null;
};
