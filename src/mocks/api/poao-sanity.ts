import type {RequestHandler} from 'msw';
import {http, HttpResponse} from 'msw/http';

export const poaoSanityHandlers: RequestHandler[] = [
    http.get('https://poao-sanity.intern.nav.no/systemmeldinger', async () => {
        return HttpResponse.json([]);
    })
];
