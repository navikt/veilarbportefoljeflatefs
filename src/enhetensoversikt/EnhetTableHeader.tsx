import {Kolonne, OversiktType} from '../ducks/ui/valgte-kolonner';
import {Header} from '../components/tabell/header';
import VelgalleCheckboks from '../components/toolbar/velgalle-checkboks';
import {NavnHeader} from '../components/tabell/headerCells/NavnHeader';
import {FnrHeader} from '../components/tabell/headerCells/FnrHeader';
import {FodelandHeader} from '../components/tabell/headerCells/FodelandHeader';
import {StatsborgerskapHeader} from '../components/tabell/headerCells/StatsborgerskapHeader';
import {StatsborgerskapGyldigFraHeader} from '../components/tabell/headerCells/StatsborgerskapGyldigFraHeader';
import {TolkebehovHeader} from '../components/tabell/headerCells/TolkebehovHeader';
import {TolkesprakHeader} from '../components/tabell/headerCells/TolkesprakHeader';
import {TolkebehovSistOppdatertHeader} from '../components/tabell/headerCells/TolkebehovSistOppdatertHeader';
import {GeografiskBostedHeader} from '../components/tabell/headerCells/GeografiskBostedHeader';
import {GeografiskBostedDetaljerHeader} from '../components/tabell/headerCells/GeografiskBostedDetaljerHeader';
import {GeografiskBostedSistOppdatertHeader} from '../components/tabell/headerCells/GeografiskBostedSistOppdatertHeader';
import {OppfolgingStartetHeader} from '../components/tabell/headerCells/OppfolgingStartetHeader';
import {SisteOppfolgingHeader} from '../components/tabell/headerCells/SisteOppfolgingHeader';
import {TypeOppfolgingHeader} from '../components/tabell/headerCells/TypeOppfolgingHeader';
import {SvarfristCvHeader} from '../components/tabell/headerCells/SvarfristCvHeader';
import {BarnUnder18AarHeader} from '../components/tabell/headerCells/BarnUnder18AarHeader';
import {UtdanningOgSituasjonSistEndretHeader} from '../components/tabell/headerCells/UtdanningOgSituasjonSistEndretHeader';
import {GjeldendeVedtak14aInnsatsgruppeHeader} from '../components/tabell/headerCells/GjeldendeVedtak14aInnsatsgruppeHeader';
import {GjeldendeVedtak14aHovedmalHeader} from '../components/tabell/headerCells/GjeldendeVedtak14aHovedmalHeader';
import {GjeldendeVedtak14aVedtaksdatoHeader} from '../components/tabell/headerCells/GjeldendeVedtak14aVedtaksdatoHeader';
import {FilterhendelseLenkeHeader} from '../components/tabell/headerCells/FilterhendelseLenkeHeader';
import {FilterhendelseDatoOpprettetHeader} from '../components/tabell/headerCells/FilterhendelseDatoOpprettetHeader';
import {TiltakshendelseDatoOpprettetHeader} from '../components/tabell/headerCells/TiltakshendelseDatoOpprettetHeader';
import {TiltakshendelseLenkeHeader} from '../components/tabell/headerCells/TiltakshendelseLenkeHeader';
import {EnsligeForsorgereOmBarnetHeader} from '../components/tabell/headerCells/EnsligeForsorgereOmBarnetHeader';
import {EnsligeForsorgereAktivitetspliktHeader} from '../components/tabell/headerCells/EnsligeForsorgereAktivitetspliktHeader';
import {EnsligeForsorgereVedtaksperiodeHeader} from '../components/tabell/headerCells/EnsligeForsorgereVedtaksperiodeHeader';
import {EnsligeForsorgereUtlopOvergangsstonadHeader} from '../components/tabell/headerCells/EnsligeForsorgereUtlopOvergangsstonadHeader';
import {SisteEndringDatoHeader} from '../components/tabell/headerCells/SisteEndringDatoHeader';
import {SisteEndringHeader} from '../components/tabell/headerCells/SisteEndringHeader';
import {VenterPaSvarFraNavHeader} from '../components/tabell/headerCells/VenterPaSvarFraNavHeader';
import {VenterPaSvarFraBrukerHeader} from '../components/tabell/headerCells/VenterPaSvarFraBrukerHeader';
import {UtlopteAktiviteterHeader} from '../components/tabell/headerCells/UtlopteAktiviteterHeader';
import {AvtaltAktivitetNesteUtlopsdatoHeader} from '../components/tabell/headerCells/AvtaltAktivitetNesteUtlopsdatoHeader';
import {MoteIDagKlokkeslettHeader} from '../components/tabell/headerCells/MoteIDagKlokkeslettHeader';
import {MoteIDagVarighetHeader} from '../components/tabell/headerCells/MoteIDagVarighetHeader';
import {MoteIDagAvtaltHeader} from '../components/tabell/headerCells/MoteIDagAvtaltHeader';
import {Utkast14aVedtaksstatusHeader} from '../components/tabell/headerCells/Utkast14aVedtaksstatusHeader';
import {Utkast14aVedtaksstatusEndretHeader} from '../components/tabell/headerCells/Utkast14aVedtaksstatusEndretHeader';
import {Utkast14aAnsvarligVeilederHeader} from '../components/tabell/headerCells/Utkast14aAnsvarligVeilederHeader';
import {FargekategoriHeader} from '../components/tabell/headerCells/min-oversikt/FargekategoriHeader';
import {VeilederNavidentHeader} from '../components/tabell/headerCells/enhetens-oversikt/VeilederNavidentHeader';
import {VeilederNavnHeader} from '../components/tabell/headerCells/enhetens-oversikt/VeilederNavnHeader';
import {AapKelvinVedtakTilOgMedDatoHeaderHeader} from '../components/tabell/headerCells/AapKelvinVedtakTilOgMedDatoHeaderHeader';
import {AapKelvinRettighetHeader} from '../components/tabell/headerCells/AapKelvinRettighetHeader';
import {UngdomsprogramStartdatoHeader} from '../components/tabell/headerCells/UngdomsprogramStartdatoHeader';
import {UngdomsprogramMaksdatoHeader} from '../components/tabell/headerCells/UngdomsprogramMaksdatoHeader';
import {UngdomsprogramSluttdatoHeader} from '../components/tabell/headerCells/UngdomsprogramSluttdatoHeader';
import {UngdomsprogramRettighetHeader} from '../components/tabell/headerCells/UngdomsprogramRettighetHeader';
import {TildeltTidspunktHeader} from '../components/tabell/headerCells/TildeltTidspunktHeader';
import {TiltakspengerVedtakTilOgMedDatoHeader} from '../components/tabell/headerCells/TiltakspengerVedtakTilOgMedDatoHeader';
import {TiltakspengerRettighetHeader} from '../components/tabell/headerCells/TiltakspengerRettighetHeader';
import {DagpengerArenaGjenstaendeUkerRettighetHeader} from '../components/tabell/headerCells/DagpengerArenaGjenstaendeUkerRettighetHeader';
import {TiltakspengerArenaGjenstaendeUkerVedtakHeader} from '../components/tabell/headerCells/TiltakspengerArenaGjenstaendeUkerVedtakHeader';
import {AapArenaYtelsestypeHeader} from '../components/tabell/headerCells/AapArenaYtelsestypeHeader';
import {AapArenaVurderingsfristHeader} from '../components/tabell/headerCells/AapArenaVurderingsfristHeader';
import {AapArenaVedtaksperiodeHeader} from '../components/tabell/headerCells/AapArenaVedtaksperiodeHeader';
import {AapArenaRettighetsperiodeHeader} from '../components/tabell/headerCells/AapArenaRettighetsperiodeHeader';
import {usePortefoljeSelector} from '../hooks/redux/use-portefolje-selector';
import {useSetPortefoljeSortering} from '../hooks/portefolje/use-sett-sortering';
import {AktivitetNesteUtlopsdatoValgtAktivitetHeader} from '../components/tabell/headerCells/AktivitetNesteUtlopsdatoValgtAktivitetHeader';
import {skalViseFargekategoriKolonne} from '../ducks/ui/valgte-kolonner-selectors';
import './enhetensoversikt.css';
import './brukerliste.css';
import {DagpengerRettighetHeader} from '../components/tabell/headerCells/DagpengerRettighetHeader';
import {DagpengerResterendeDagerHeader} from '../components/tabell/headerCells/DagpengerResterendeDagerHeader';
import {DagpengerStansDatoHeader} from '../components/tabell/headerCells/DagpengerStansDatoHeader';
import {AapKelvinVedtakMaksdatoHeader} from '../components/tabell/headerCells/AapKelvinVedtakMaksdatoHeader';
import {FilterhendelseDatoFristHeader} from '../components/tabell/headerCells/FilterhendelseDatoFristHeader';
import {UforetrygdVirkningsdatoHeader} from '../components/tabell/headerCells/UforetrygdVirkningsdatoHeader';
import {UforetrygdUforegradHeader} from '../components/tabell/headerCells/UforetrygdUforegradHeader';
import {SykmeldtStartdatoHeader} from '../components/tabell/headerCells/SykmeldtStartdatoHeader';
import {SykmeldtSluttdatoHeader} from '../components/tabell/headerCells/SykmeldtSluttdatoHeader';
import {SykmeldtHarArbeidsgiverHeader} from '../components/tabell/headerCells/SykmeldtHarArbeidsgiverHeader';
import {ArbeidssoekerPeriodeStartdatoHeader} from '../components/tabell/headerCells/ArbeidssoekerPeriodeStartdatoHeader';
import {ArbeidssoekerPeriodeAvsluttetdatoHeader} from '../components/tabell/headerCells/ArbeidssoekerPeriodeAvsluttetdatoHeader';

export function EnhetTableHeader() {
    const {
        filtervalg,
        sorteringsrekkefolge,
        sorteringsfelt,
        valgteKolonner: valgteKolonnerState
    } = usePortefoljeSelector(OversiktType.enhetensOversikt);
    const valgteKolonner = valgteKolonnerState.valgte;
    const settSorteringOgHentPortefolje = useSetPortefoljeSortering(OversiktType.enhetensOversikt);

    const sorteringTilHeaderCell = {
        gjeldendeSorteringsfelt: sorteringsfelt,
        valgteKolonner: valgteKolonner,
        rekkefolge: sorteringsrekkefolge,
        onClick: settSorteringOgHentPortefolje
    };
    const visFargekategoriKolonne = skalViseFargekategoriKolonne(filtervalg, OversiktType.enhetensOversikt);

    return (
        <div className="brukerliste__header brukerliste__sorteringheader">
            <VelgalleCheckboks />
            {visFargekategoriKolonne && <FargekategoriHeader {...sorteringTilHeaderCell} />}
            <div className="brukerliste__innhold" data-testid="brukerliste_innhold">
                <NavnHeader {...sorteringTilHeaderCell} />
                <FnrHeader {...sorteringTilHeaderCell} />

                <FodelandHeader {...sorteringTilHeaderCell} />
                <StatsborgerskapHeader {...sorteringTilHeaderCell} />
                <StatsborgerskapGyldigFraHeader {...sorteringTilHeaderCell} />

                <TolkebehovHeader {...sorteringTilHeaderCell} />
                <TolkesprakHeader {...sorteringTilHeaderCell} />
                <TolkebehovSistOppdatertHeader {...sorteringTilHeaderCell} />

                <GeografiskBostedHeader {...sorteringTilHeaderCell} />
                <GeografiskBostedDetaljerHeader {...sorteringTilHeaderCell} />
                <GeografiskBostedSistOppdatertHeader {...sorteringTilHeaderCell} />

                <OppfolgingStartetHeader {...sorteringTilHeaderCell} />

                <VeilederNavnHeader {...sorteringTilHeaderCell} />
                <VeilederNavidentHeader {...sorteringTilHeaderCell} />
                <TildeltTidspunktHeader {...sorteringTilHeaderCell} />
                <SisteOppfolgingHeader {...sorteringTilHeaderCell} />
                <TypeOppfolgingHeader {...sorteringTilHeaderCell} />
                <Header skalVises={valgteKolonner.includes(Kolonne.NESTE_MOTE)} className="col col-xs-2">
                    Neste møte
                </Header>

                <DagpengerArenaGjenstaendeUkerRettighetHeader {...sorteringTilHeaderCell} filtervalg={filtervalg} />

                <TiltakspengerArenaGjenstaendeUkerVedtakHeader {...sorteringTilHeaderCell} />

                <AapArenaYtelsestypeHeader {...sorteringTilHeaderCell} />
                <AapArenaVurderingsfristHeader {...sorteringTilHeaderCell} />
                <AapArenaVedtaksperiodeHeader {...sorteringTilHeaderCell} />
                <AapArenaRettighetsperiodeHeader {...sorteringTilHeaderCell} filtervalg={filtervalg} />

                <VenterPaSvarFraNavHeader {...sorteringTilHeaderCell} />
                <VenterPaSvarFraBrukerHeader {...sorteringTilHeaderCell} />

                <FilterhendelseLenkeHeader {...sorteringTilHeaderCell} filtervalg={filtervalg} />
                <FilterhendelseDatoOpprettetHeader {...sorteringTilHeaderCell} filtervalg={filtervalg} />
                <FilterhendelseDatoFristHeader {...sorteringTilHeaderCell} filtervalg={filtervalg} />

                <TiltakshendelseLenkeHeader {...sorteringTilHeaderCell} />
                <TiltakshendelseDatoOpprettetHeader {...sorteringTilHeaderCell} />

                <UtlopteAktiviteterHeader {...sorteringTilHeaderCell} />
                <AvtaltAktivitetNesteUtlopsdatoHeader {...sorteringTilHeaderCell} />

                <AktivitetNesteUtlopsdatoValgtAktivitetHeader {...sorteringTilHeaderCell} />

                <MoteIDagKlokkeslettHeader {...sorteringTilHeaderCell} />
                <MoteIDagVarighetHeader {...sorteringTilHeaderCell} />
                <MoteIDagAvtaltHeader {...sorteringTilHeaderCell} />

                <Utkast14aVedtaksstatusHeader {...sorteringTilHeaderCell} />
                <Utkast14aVedtaksstatusEndretHeader {...sorteringTilHeaderCell} />
                <Utkast14aAnsvarligVeilederHeader {...sorteringTilHeaderCell} />

                <SisteEndringHeader {...sorteringTilHeaderCell} />
                <SisteEndringDatoHeader {...sorteringTilHeaderCell} />

                <SvarfristCvHeader {...sorteringTilHeaderCell} />

                <GjeldendeVedtak14aInnsatsgruppeHeader {...sorteringTilHeaderCell} />
                <GjeldendeVedtak14aHovedmalHeader {...sorteringTilHeaderCell} />
                <GjeldendeVedtak14aVedtaksdatoHeader {...sorteringTilHeaderCell} />

                <EnsligeForsorgereUtlopOvergangsstonadHeader {...sorteringTilHeaderCell} />
                <EnsligeForsorgereVedtaksperiodeHeader {...sorteringTilHeaderCell} />
                <EnsligeForsorgereAktivitetspliktHeader {...sorteringTilHeaderCell} />
                <EnsligeForsorgereOmBarnetHeader {...sorteringTilHeaderCell} />

                <BarnUnder18AarHeader {...sorteringTilHeaderCell} />

                <UtdanningOgSituasjonSistEndretHeader {...sorteringTilHeaderCell} />

                <AapKelvinVedtakTilOgMedDatoHeaderHeader {...sorteringTilHeaderCell} />
                <AapKelvinVedtakMaksdatoHeader {...sorteringTilHeaderCell} />
                <AapKelvinRettighetHeader {...sorteringTilHeaderCell} />

                <TiltakspengerVedtakTilOgMedDatoHeader {...sorteringTilHeaderCell} />
                <TiltakspengerRettighetHeader {...sorteringTilHeaderCell} />

                <DagpengerResterendeDagerHeader {...sorteringTilHeaderCell} />
                <DagpengerRettighetHeader {...sorteringTilHeaderCell} />
                <DagpengerStansDatoHeader {...sorteringTilHeaderCell} />

                <UngdomsprogramStartdatoHeader {...sorteringTilHeaderCell} />
                <UngdomsprogramMaksdatoHeader {...sorteringTilHeaderCell} />
                <UngdomsprogramSluttdatoHeader {...sorteringTilHeaderCell} />
                <UngdomsprogramRettighetHeader {...sorteringTilHeaderCell} />

                <UforetrygdVirkningsdatoHeader {...sorteringTilHeaderCell} />
                <UforetrygdUforegradHeader {...sorteringTilHeaderCell} />
                <SykmeldtStartdatoHeader {...sorteringTilHeaderCell} />
                <SykmeldtSluttdatoHeader {...sorteringTilHeaderCell} />
                <SykmeldtHarArbeidsgiverHeader {...sorteringTilHeaderCell} />
                <ArbeidssoekerPeriodeStartdatoHeader {...sorteringTilHeaderCell} />
                <ArbeidssoekerPeriodeAvsluttetdatoHeader {...sorteringTilHeaderCell} />
            </div>
            <div className="brukerliste__gutter-right" />
        </div>
    );
}
