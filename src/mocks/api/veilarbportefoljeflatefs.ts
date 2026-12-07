import type {RequestHandler} from 'msw';
import {http, HttpResponse} from 'msw/http';
import {mockFeatureToggles} from '../data/mockfeatures';
import {withAuth} from './auth';

export const veilarbportefoljeflatefsHandlers: RequestHandler[] = [
    http.get(
        '/veilarbportefoljeflatefs/api/feature',
        withAuth(async () => {
            return HttpResponse.json(mockFeatureToggles);
        })
    )
];
