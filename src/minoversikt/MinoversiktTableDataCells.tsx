import {NavnData} from '../components/tabell/dataCells/NavnData';
import {FnrData} from '../components/tabell/dataCells/FnrData';
import {BrukerModell} from '../typer/bruker-modell';
import {FiltervalgModell} from '../typer/filtervalg-modell';
import {Kolonne, OversiktType} from '../ducks/ui/valgte-kolonner';
import {SisteEndringData} from '../components/tabell/dataCells/SisteEndringData';
import {FodelandData} from '../components/tabell/dataCells/FodelandData';
import {StatsborgerskapData} from '../components/tabell/dataCells/StatsborgerskapData';
import {StatsborgerskapGyldigFraData} from '../components/tabell/dataCells/StatsborgerskapGyldigFraData';
import {GeografiskBostedData} from '../components/tabell/dataCells/GeografiskBostedData';
import {GeografiskBostedDetaljerData} from '../components/tabell/dataCells/GeografiskBostedDetaljerData';
import {GeografiskBostedSistOppdatertData} from '../components/tabell/dataCells/GeografiskBostedSistOppdatertData';
import {TolkebehovData} from '../components/tabell/dataCells/TolkebehovData';
import {TolkesprakData} from '../components/tabell/dataCells/TolkesprakData';
import {TolkebehovSistOppdatertData} from '../components/tabell/dataCells/TolkebehovSistOppdatertData';
import {OppfolgingStartetData} from '../components/tabell/dataCells/OppfolgingStartetData';
import {NesteMoteData, SisteOppfolgingData} from '../components/tabell/dataCells/SisteOppfolgingData';
import {VenterPaSvarFraNavData} from '../components/tabell/dataCells/VenterPaSvarFraNavData';
import {VenterPaSvarFraBrukerData} from '../components/tabell/dataCells/VenterPaSvarFraBrukerData';
import {FilterhendelseLenkeData} from '../components/tabell/dataCells/FilterhendelseLenkeData';
import {FilterhendelseDatoOpprettetData} from '../components/tabell/dataCells/FilterhendelseDatoOpprettetData';
import {TiltakshendelseLenkeData} from '../components/tabell/dataCells/TiltakshendelseLenkeData';
import {TiltakshendelseDatoOpprettetData} from '../components/tabell/dataCells/TiltakshendelseDatoOpprettetData';
import {UtlopteAktiviteterData} from '../components/tabell/dataCells/UtlopteAktiviteterData';
import {AvtaltAktivitetNesteUtlopsdatoData} from '../components/tabell/dataCells/AvtaltAktivitetNesteUtlopsdatoData';
import {MoteIDagKlokkeslettData} from '../components/tabell/dataCells/MoteIDagKlokkeslettData';
import {MoteIDagVarighetData} from '../components/tabell/dataCells/MoteIDagVarighetData';
import {MoteIDagAvtaltData} from '../components/tabell/dataCells/MoteIDagAvtaltData';
import {Utkast14aVedtaksstatusData} from '../components/tabell/dataCells/Utkast14aVedtaksstatusData';
import {Utkast14aVedtaksstatusEndretData} from '../components/tabell/dataCells/Utkast14aVedtaksstatusEndretData';
import {Utkast14aAnsvarligVeilederData} from '../components/tabell/dataCells/Utkast14aAnsvarligVeilederData';
import {SisteEndringDatoData} from '../components/tabell/dataCells/SisteEndringDatoData';
import {SvarfristCvData} from '../components/tabell/dataCells/SvarfristCvData';
import {GjeldendeVedtak14aInnsatsgruppeData} from '../components/tabell/dataCells/GjeldendeVedtak14aInnsatsgruppeData';
import {GjeldendeVedtak14aHovedmalData} from '../components/tabell/dataCells/GjeldendeVedtak14aHovedmalData';
import {GjeldendeVedtak14aVedtaksdatoData} from '../components/tabell/dataCells/GjeldendeVedtak14aVedtaksdatoData';
import {EnsligeForsorgereUtlopOvergangsstonadData} from '../components/tabell/dataCells/EnsligeForsorgereUtlopOvergangsstonadData';
import {EnsligeForsorgereVedtaksperiodeData} from '../components/tabell/dataCells/EnsligeForsorgereVedtaksperiodeData';
import {EnsligeForsorgereAktivitetspliktData} from '../components/tabell/dataCells/EnsligeForsorgereAktivitetspliktData';
import {EnsligeForsorgereOmBarnetData} from '../components/tabell/dataCells/EnsligeForsorgereOmBarnetData';
import {UtdanningOgSituasjonSistEndretData} from '../components/tabell/dataCells/UtdanningOgSituasjonSistEndretData';
import {BarnUnder18AarData} from '../components/tabell/dataCells/BarnUnder18AarData';
import {HuskelappKommentarData} from '../components/tabell/dataCells/min-oversikt/HuskelappKommentarData';
import {HuskelappFristData} from '../components/tabell/dataCells/min-oversikt/HuskelappFristData';
import {HuskelappSistEndretData} from '../components/tabell/dataCells/min-oversikt/HuskelappSistEndretData';
import {AapKelvinVedtakTilOgMedDatoData} from '../components/tabell/dataCells/AapKelvinVedtakTilOgMedDatoData';
import {AapKelvinRettighetData} from '../components/tabell/dataCells/AapKelvinRettighetData';
import {UngdomsprogramStartdatoData} from '../components/tabell/dataCells/UngdomsprogramStartdatoData';
import {UngdomsprogramMaksdatoData} from '../components/tabell/dataCells/UngdomsprogramMaksdatoData';
import {UngdomsprogramSluttdatoData} from '../components/tabell/dataCells/UngdomsprogramSluttdatoData';
import {UngdomsprogramRettighetData} from '../components/tabell/dataCells/UngdomsprogramRettighetData';
import {TildeltTidspunktData} from '../components/tabell/dataCells/TildeltTidspunktData';
import {AapArenaYtelsestypeData} from '../components/tabell/dataCells/AapArenaYtelsestypeData';
import {AapArenaVurderingsfristData} from '../components/tabell/dataCells/AapArenaVurderingsfristData';
import {AapArenaVedtaksperiodeData} from '../components/tabell/dataCells/AapArenaVedtaksperiodeData';
import {AapArenaRettighetsperiodeData} from '../components/tabell/dataCells/AapArenaRettighetsperiodeData';
import {TiltakspengerArenaGjenstaendeUkerVedtakData} from '../components/tabell/dataCells/TiltakspengerArenaGjenstaendeUkerVedtakData';
import {DagpengerArenaGjenstaendeUkerRettighetData} from '../components/tabell/dataCells/DagpengerArenaGjenstaendeUkerRettighetData';
import {TiltakspengerVedtakTilOgMedDatoData} from '../components/tabell/dataCells/TiltakspengerVedtakTilOgMedDatoData';
import {TiltakspengerRettighetData} from '../components/tabell/dataCells/TiltakspengerRettighetData';
import {AktivitetNesteUtlopsdatoValgtAktivitetData} from '../components/tabell/dataCells/AktivitetNesteUtlopsdatoValgtAktivitetData';
import {AvtaltAktivitetStartdatoAktivitetData} from '../components/tabell/dataCells/min-oversikt/AvtaltAktivitetStartdatoAktivitetData';
import {AvtaltAktivitetNesteStartdatoAktivitetData} from '../components/tabell/dataCells/min-oversikt/AvtaltAktivitetNesteStartdatoAktivitetData';
import {AvtaltAktivitetForrigeStartdatoAktivitetData} from '../components/tabell/dataCells/min-oversikt/AvtaltAktivitetForrigeStartdatoAktivitetData';
import './minoversikt.css';
import {DagpengerRettighetData} from '../components/tabell/dataCells/DagpengerRettighetData';
import {DagpengerStansDatoData} from '../components/tabell/dataCells/DagpengerStansDatoData';
import {DagpengerResterendeDagerData} from '../components/tabell/dataCells/DagpengerResterendeDagerData';
import {AapKelvinMaksdatoData} from '../components/tabell/dataCells/AapKelvinMaksdatoData';
import {FilterhendelseDatoFristData} from '../components/tabell/dataCells/FilterhendelseDatoFristData';
import {UforetrygdVirkningsdatoData} from '../components/tabell/dataCells/UforetrygdVirkningsdatoData';
import {UforetrygdUforegradData} from '../components/tabell/dataCells/UforetrygdUforegradData';
import {SykmeldtStartdatoData} from '../components/tabell/dataCells/SykmeldtStartdatoData';
import {SykmeldtSluttdatoData} from '../components/tabell/dataCells/SykmeldtSluttdatoData';
import {SykmeldtHarArbeidsgiverData} from '../components/tabell/dataCells/SykmeldtHarArbeidsgiverData';
import {ArbeidssoekerPeriodeStartdatoData} from '../components/tabell/dataCells/ArbeidssoekerPeriodeStartdatoData';
import {ArbeidssoekerPeriodeAvsluttetdatoData} from '../components/tabell/dataCells/ArbeidssoekerPeriodeAvsluttetdatoData';

interface Props {
    bruker: BrukerModell;
    enhetId: string;
    filtervalg: FiltervalgModell;
    valgteKolonner: Kolonne[];
}

export function MinoversiktTableDataCells({bruker, enhetId, filtervalg, valgteKolonner}: Props) {
    return (
        <div className="brukerliste__innhold flex flex--center">
            <NavnData bruker={bruker} enhetId={enhetId} />
            <FnrData bruker={bruker} />

            <FodelandData bruker={bruker} valgteKolonner={valgteKolonner} />
            <StatsborgerskapData bruker={bruker} valgteKolonner={valgteKolonner} />
            <StatsborgerskapGyldigFraData bruker={bruker} valgteKolonner={valgteKolonner} />

            <TolkebehovData bruker={bruker} valgteKolonner={valgteKolonner} filtervalg={filtervalg} />
            <TolkesprakData bruker={bruker} valgteKolonner={valgteKolonner} filtervalg={filtervalg} />
            <TolkebehovSistOppdatertData bruker={bruker} valgteKolonner={valgteKolonner} />

            <GeografiskBostedData bruker={bruker} valgteKolonner={valgteKolonner} />
            <GeografiskBostedDetaljerData bruker={bruker} valgteKolonner={valgteKolonner} />
            <GeografiskBostedSistOppdatertData bruker={bruker} valgteKolonner={valgteKolonner} />

            <OppfolgingStartetData bruker={bruker} valgteKolonner={valgteKolonner} />
            <TildeltTidspunktData bruker={bruker} valgteKolonner={valgteKolonner} />
            <SisteOppfolgingData
                bruker={bruker}
                valgteKolonner={valgteKolonner}
                enhetId={enhetId}
                oversikt={OversiktType.minOversikt}
            />
            <NesteMoteData bruker={bruker} valgteKolonner={valgteKolonner} enhetId={enhetId} />

            <DagpengerArenaGjenstaendeUkerRettighetData
                bruker={bruker}
                valgteKolonner={valgteKolonner}
                filtervalg={filtervalg}
            />

            <TiltakspengerArenaGjenstaendeUkerVedtakData bruker={bruker} valgteKolonner={valgteKolonner} />

            <AapArenaYtelsestypeData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AapArenaVurderingsfristData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AapArenaVedtaksperiodeData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AapArenaRettighetsperiodeData bruker={bruker} valgteKolonner={valgteKolonner} filtervalg={filtervalg} />

            <VenterPaSvarFraNavData bruker={bruker} valgteKolonner={valgteKolonner} />
            <VenterPaSvarFraBrukerData bruker={bruker} valgteKolonner={valgteKolonner} />

            <FilterhendelseLenkeData bruker={bruker} valgteKolonner={valgteKolonner} enhetId={enhetId} />
            <FilterhendelseDatoOpprettetData bruker={bruker} valgteKolonner={valgteKolonner} />
            <FilterhendelseDatoFristData bruker={bruker} valgteKolonner={valgteKolonner} />

            <TiltakshendelseLenkeData bruker={bruker} valgteKolonner={valgteKolonner} enhetId={enhetId} />
            <TiltakshendelseDatoOpprettetData bruker={bruker} valgteKolonner={valgteKolonner} />

            <UtlopteAktiviteterData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AvtaltAktivitetNesteUtlopsdatoData bruker={bruker} valgteKolonner={valgteKolonner} />

            <MoteIDagKlokkeslettData bruker={bruker} valgteKolonner={valgteKolonner} />
            <MoteIDagVarighetData bruker={bruker} valgteKolonner={valgteKolonner} />
            <MoteIDagAvtaltData bruker={bruker} valgteKolonner={valgteKolonner} />

            <Utkast14aVedtaksstatusData bruker={bruker} valgteKolonner={valgteKolonner} />
            <Utkast14aVedtaksstatusEndretData bruker={bruker} valgteKolonner={valgteKolonner} />
            <Utkast14aAnsvarligVeilederData bruker={bruker} valgteKolonner={valgteKolonner} />

            <AktivitetNesteUtlopsdatoValgtAktivitetData bruker={bruker} valgteKolonner={valgteKolonner} />

            <AvtaltAktivitetStartdatoAktivitetData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AvtaltAktivitetNesteStartdatoAktivitetData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AvtaltAktivitetForrigeStartdatoAktivitetData bruker={bruker} valgteKolonner={valgteKolonner} />

            <SisteEndringData bruker={bruker} enhetId={enhetId} valgteKolonner={valgteKolonner} />
            <SisteEndringDatoData bruker={bruker} valgteKolonner={valgteKolonner} />

            <SvarfristCvData bruker={bruker} valgteKolonner={valgteKolonner} />

            <GjeldendeVedtak14aInnsatsgruppeData bruker={bruker} valgteKolonner={valgteKolonner} />
            <GjeldendeVedtak14aHovedmalData bruker={bruker} valgteKolonner={valgteKolonner} />
            <GjeldendeVedtak14aVedtaksdatoData bruker={bruker} valgteKolonner={valgteKolonner} />

            <EnsligeForsorgereUtlopOvergangsstonadData bruker={bruker} valgteKolonner={valgteKolonner} />
            <EnsligeForsorgereVedtaksperiodeData bruker={bruker} valgteKolonner={valgteKolonner} />
            <EnsligeForsorgereAktivitetspliktData bruker={bruker} valgteKolonner={valgteKolonner} />
            <EnsligeForsorgereOmBarnetData bruker={bruker} valgteKolonner={valgteKolonner} />

            <BarnUnder18AarData bruker={bruker} valgteKolonner={valgteKolonner} />

            <UtdanningOgSituasjonSistEndretData bruker={bruker} valgteKolonner={valgteKolonner} />

            <HuskelappKommentarData bruker={bruker} valgteKolonner={valgteKolonner} />
            <HuskelappFristData bruker={bruker} valgteKolonner={valgteKolonner} />
            <HuskelappSistEndretData bruker={bruker} valgteKolonner={valgteKolonner} />

            <AapKelvinVedtakTilOgMedDatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AapKelvinMaksdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <AapKelvinRettighetData bruker={bruker} valgteKolonner={valgteKolonner} />

            <TiltakspengerVedtakTilOgMedDatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <TiltakspengerRettighetData bruker={bruker} valgteKolonner={valgteKolonner} />

            <DagpengerResterendeDagerData bruker={bruker} valgteKolonner={valgteKolonner} />
            <DagpengerRettighetData bruker={bruker} valgteKolonner={valgteKolonner} />
            <DagpengerStansDatoData bruker={bruker} valgteKolonner={valgteKolonner} />

            <UngdomsprogramStartdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <UngdomsprogramMaksdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <UngdomsprogramSluttdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <UngdomsprogramRettighetData bruker={bruker} valgteKolonner={valgteKolonner} />

            <UforetrygdVirkningsdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <UforetrygdUforegradData bruker={bruker} valgteKolonner={valgteKolonner} />
            <SykmeldtStartdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <SykmeldtSluttdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <SykmeldtHarArbeidsgiverData bruker={bruker} valgteKolonner={valgteKolonner} />
            <ArbeidssoekerPeriodeStartdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
            <ArbeidssoekerPeriodeAvsluttetdatoData bruker={bruker} valgteKolonner={valgteKolonner} />
        </div>
    );
}
