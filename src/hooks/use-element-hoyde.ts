import {RefCallback, useCallback, useEffect, useRef, useState} from 'react';

export function useElementHoyde<T extends HTMLElement>(): [RefCallback<T>, number] {
    const [hoyde, setHoyde] = useState(0);
    const observer = useRef<ResizeObserver | null>(null);

    const ref = useCallback((element: T | null) => {
        observer.current?.disconnect();
        if (!element) {
            return;
        }
        observer.current = new ResizeObserver(([entry]) => {
            setHoyde(entry.borderBoxSize?.[0]?.blockSize ?? entry.target.getBoundingClientRect().height);
        });
        observer.current.observe(element);
    }, []);

    useEffect(() => () => observer.current?.disconnect(), []);

    return [ref, hoyde];
}
