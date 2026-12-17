import {RefCallback, useCallback, useEffect, useRef, useState} from 'react';

export function useElementBredde<T extends HTMLElement>(): [RefCallback<T>, number] {
    const [bredde, setBredde] = useState(0);
    const observer = useRef<ResizeObserver | null>(null);

    const ref = useCallback((element: T | null) => {
        observer.current?.disconnect();
        if (!element) {
            return;
        }
        observer.current = new ResizeObserver(([entry]) => {
            setBredde(entry.contentBoxSize?.[0]?.inlineSize ?? entry.contentRect.width);
        });
        observer.current.observe(element);
    }, []);

    useEffect(() => () => observer.current?.disconnect(), []);

    return [ref, bredde];
}
