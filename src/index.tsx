import {createRoot} from 'react-dom/client';
import {WebSocketNetworkFrame} from 'msw/experimental';
import {initializeFaro, WebVitalsInstrumentation} from '@grafana/faro-web-sdk';
import Application from './application';
import {ErrorBoundary} from './components/error-boundary/error-boundary';
import {EnvType, getEnv} from './utils/url-utils';
import env from './utils/environment';
import './style.css';
import {leggTilUmamiScript} from './umami/umami';

if (window.localStorage.getItem('filterVersjon') !== 'v1') {
    localStorage.setItem('filterVersjon', 'v1');
    localStorage.removeItem('veilederState');
    localStorage.removeItem('enhetsState');
}

const renderApp = () =>
    createRoot(document.getElementById('mainapp') as HTMLElement).render(
        <ErrorBoundary>
            <Application />
        </ErrorBoundary>
    );

if (env.isDemo) {
    // eslint-disable-next-line no-console
    console.log('==========================');
    // eslint-disable-next-line no-console
    console.log('======== MED MOCK ========');
    // eslint-disable-next-line no-console
    console.log('==========================');

    import('./mocks/index').then(({worker}) =>
        worker
            .start({
                serviceWorker: {url: `${import.meta.env.BASE_URL}mockServiceWorker.js`},
                onUnhandledFrame({frame, defaults}) {
                    if (
                        frame instanceof WebSocketNetworkFrame &&
                        frame.data.connection.client.url.href.startsWith('wss://modiacontextholder.intern.dev.nav.no/ws')
                    ) {
                        return; // ignore websocket handshake warnings
                    }
                    defaults.warn();
                }
            })
            .then(() => renderApp())
            .catch((e: Error) => {
                console.error('MSW - failed to start', e);
            })
    );
} else {
    leggTilUmamiScript();
    renderApp();
}

function hentMetrikkEndepunkt() {
    switch (getEnv().type) {
        case EnvType.prod:
            return 'https://telemetry.nav.no/collect';
        case EnvType.dev:
            return 'https://telemetry.ekstern.dev.nav.no/collect';
        case EnvType.local:
            return 'http://localhost:12347/collect';
        default:
            return null;
    }
}

function settOppCoreWebVitalsMetrikkRapportering() {
    // TODO: Erstatt med autoinjisert variabel: https://doc.nav.cloud.nais.io/observability/frontend/#auto-configuration
    const metrikkEndepunkt = hentMetrikkEndepunkt();

    if (metrikkEndepunkt) {
        initializeFaro({
            instrumentations: [new WebVitalsInstrumentation()],
            url: metrikkEndepunkt,
            app: {name: 'veilarbportefoljeflatefs', version: '0.0.1'}
        });
    } else {
        // eslint-disable-next-line no-console
        console.warn(
            'Klarte ikke å hente metrikkendepunkt, initialiserer ikke Core Web Vitals metrikk rapportering. Dersom du kjører appen lokalt og ønsker å teste mot tracing-demo bruk heller "npm run start:metrics".'
        );
    }
}

// Ved treghet/problemer relatert til rapportering av web vitals metrikker: fjern denne linjen og deploy på nytt
//settOppCoreWebVitalsMetrikkRapportering();
