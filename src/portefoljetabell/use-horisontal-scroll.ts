import {RefObject, useCallback, useEffect, useRef, useState} from 'react';

const LINJEHOYDE_PX = 16;

/**
 * En scrollcontainer rundt tabellen hindrer headeren i å være sticky mot siden.
 * Tabellen klippes derfor i stedet, og flyttes horisontalt med transform styrt av en egen scrollbar.
 * Forhåpentligvis vil Aksel legge inn sticky header med tilhørende valg øverst så vi kan forenkle denne logikken.
 */
export function useHorisontalScroll(tabellRef: RefObject<HTMLTableElement | null>) {
    const scrollbarRef = useRef<HTMLDivElement>(null);
    const [innholdsbredde, setInnholdsbredde] = useState(0);
    const [synligBredde, setSynligBredde] = useState(0);
    const [tabell, setTabell] = useState<HTMLTableElement | null>(null);

    const settTabellRef = useCallback(
        (element: HTMLTableElement | null) => {
            tabellRef.current = element;
            setTabell(element);
        },
        [tabellRef]
    );

    useEffect(() => {
        const flate = tabell?.parentElement;
        const scrollbar = scrollbarRef.current;
        if (!tabell || !flate || !scrollbar) {
            return;
        }

        const flytt = () => {
            tabell.style.transform = scrollbar.scrollLeft ? `translateX(${-scrollbar.scrollLeft}px)` : '';
        };

        const observer = new ResizeObserver(() => {
            setInnholdsbredde(tabell.offsetWidth);
            setSynligBredde(flate.clientWidth);
            requestAnimationFrame(flytt);
        });
        observer.observe(tabell);
        observer.observe(flate);

        const hjul = (event: WheelEvent) => {
            const delta =
                Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.shiftKey ? event.deltaY : 0;
            if (!delta) {
                return;
            }
            const forrige = scrollbar.scrollLeft;
            scrollbar.scrollLeft += event.deltaMode === WheelEvent.DOM_DELTA_LINE ? delta * LINJEHOYDE_PX : delta;
            if (scrollbar.scrollLeft !== forrige) {
                event.preventDefault();
                flytt();
            }
        };

        const visFokusertCelle = (event: FocusEvent) => {
            const element = event.target as HTMLElement;
            const celle = element.closest('td, th') ?? element;
            const synlig = flate.getBoundingClientRect();
            const {left, right} = celle.getBoundingClientRect();
            if (left < synlig.left) {
                scrollbar.scrollLeft -= synlig.left - left;
            } else if (right > synlig.right) {
                scrollbar.scrollLeft += Math.min(right - synlig.right, left - synlig.left);
            }
            flytt();
        };

        scrollbar.addEventListener('scroll', flytt, {passive: true});
        flate.addEventListener('wheel', hjul, {passive: false});
        flate.addEventListener('focusin', visFokusertCelle);

        return () => {
            observer.disconnect();
            scrollbar.removeEventListener('scroll', flytt);
            flate.removeEventListener('wheel', hjul);
            flate.removeEventListener('focusin', visFokusertCelle);
        };
    }, [tabell]);

    return {settTabellRef, scrollbarRef, innholdsbredde, synligBredde};
}
