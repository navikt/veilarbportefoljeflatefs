import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import {Kolonne, OversiktType} from '../../../ducks/ui/valgte-kolonner';
import {getFiltreringState} from '../../../ducks/ui/valgte-kolonner-selectors';
import {AppState} from '../../../reducer';
import {Filtervalg} from '../../../typer/filtervalg-modell';
import {CV_KAN_DELES_STILLING_FRA_NAV, KANDIDAT_FOR_UTMELDING} from '../../../filtrering/filter-konstanter';

interface Alternativ {
    tekstlabel: string;
}

export function useAlternativerConfig(oversiktType: OversiktType) {
    const filtervalg = useSelector((s: AppState) => getFiltreringState(s, oversiktType));
    const kandidatForUtmelding = filtervalg[Filtervalg.ferdigfilterListe].includes(KANDIDAT_FOR_UTMELDING);
    const cvKanDelesStillingFraNav = filtervalg[Filtervalg.ferdigfilterListe].includes(CV_KAN_DELES_STILLING_FRA_NAV);

    return useMemo(() => {
        const alternativerConfig = new Map<Kolonne, Alternativ>();
        alternativerConfig.set(Kolonne.TILDELT_TIDSPUNKT, {tekstlabel: 'Tildelingsdato'});
        alternativerConfig.set(Kolonne.OPPFOLGING_STARTET, {tekstlabel: 'Oppfølging startet'});
        alternativerConfig.set(Kolonne.SISTE_OPPFOLGING, {tekstlabel: 'Siste oppfølging'});
        alternativerConfig.set(Kolonne.TYPE_OPPFOLGING, {tekstlabel: 'Type oppfølging'});
        alternativerConfig.set(Kolonne.NESTE_MOTE, {tekstlabel: 'Neste møte'});
        alternativerConfig.set(Kolonne.VEILEDER, {tekstlabel: 'Veileder'});
        alternativerConfig.set(Kolonne.NAVIDENT, {tekstlabel: 'Nav-ident'});
        alternativerConfig.set(Kolonne.VENTER_SVAR_FRA_NAV_DATO, {tekstlabel: 'Dato på melding'});
        alternativerConfig.set(Kolonne.VENTER_SVAR_FRA_BRUKER_DATO, {tekstlabel: 'Dato på melding'});
        alternativerConfig.set(Kolonne.UTLOP_YTELSE, {tekstlabel: 'Utløp ytelse'});
        alternativerConfig.set(Kolonne.YTELSE_ARENA_GJENSTAENDE_UKER_RETTIGHET_DAGPENGER, {
            tekstlabel: 'Gjenstående uker rettighet dagpenger (Arena)'
        });
        alternativerConfig.set(Kolonne.YTELSE_ARENA_GJENSTAENDE_UKER_VEDTAK_TILTAKSPENGER, {
            tekstlabel: 'Gjenstående uker vedtak tiltakspenger (Arena)'
        });
        alternativerConfig.set(Kolonne.YTELSE_ARENA_VURDERINGSFRIST_AAP, {
            tekstlabel: 'Frist vurdering rett AAP (Arena)'
        });
        alternativerConfig.set(Kolonne.YTELSE_ARENA_YTELSESTYPE_AAP, {tekstlabel: 'Type AAP-periode (Arena)'});
        alternativerConfig.set(Kolonne.YTELSE_ARENA_VEDTAKSPERIODE_AAP, {
            tekstlabel: 'Gjenstående uker vedtak AAP (Arena)'
        });
        alternativerConfig.set(Kolonne.YTELSE_ARENA_RETTIGHETSPERIODE_AAP, {
            tekstlabel: 'Gjenstående uker rettighet AAP (Arena)'
        });
        alternativerConfig.set(Kolonne.UTLOP_AKTIVITET, {tekstlabel: 'Neste utløpsdato aktivitet'});
        alternativerConfig.set(Kolonne.UTLOPTE_AKTIVITETER, {tekstlabel: 'Utløpsdato aktivitet'});
        alternativerConfig.set(Kolonne.AVTALT_AKTIVITET, {tekstlabel: 'Neste utløpsdato aktivitet'});
        alternativerConfig.set(Kolonne.START_DATO_AKTIVITET, {tekstlabel: 'Startdato aktivitet'});
        alternativerConfig.set(Kolonne.NESTE_START_DATO_AKTIVITET, {tekstlabel: 'Neste startdato aktivitet'});
        alternativerConfig.set(Kolonne.FORRIGE_START_DATO_AKTIVITET, {tekstlabel: 'Passert startdato aktivitet'});
        alternativerConfig.set(Kolonne.MOTER_IDAG, {tekstlabel: 'Klokkeslett møte'});
        alternativerConfig.set(Kolonne.MOTER_VARIGHET, {tekstlabel: 'Varighet møte'});
        alternativerConfig.set(Kolonne.MOTE_ER_AVTALT, {tekstlabel: 'Møte er avtalt med Nav'});
        alternativerConfig.set(Kolonne.VEDTAKSTATUS, {tekstlabel: 'Status oppfølgingsvedtak § 14 a'});
        alternativerConfig.set(Kolonne.VEDTAKSTATUS_ENDRET, {
            tekstlabel: 'Dager siden statusendring på utkast for oppfølgingsvedtak § 14 a'
        });
        alternativerConfig.set(Kolonne.ANSVARLIG_VEILEDER_FOR_VEDTAK, {
            tekstlabel: 'Ansvarlig veileder på utkast for oppfølgingsvedtak § 14 a'
        });
        alternativerConfig.set(Kolonne.SISTE_ENDRING, {
            tekstlabel: 'Siste endring personen har gjort på aktivitet/mål'
        });
        alternativerConfig.set(Kolonne.SISTE_ENDRING_DATO, {
            tekstlabel: 'Dato for siste endring personen har gjort på aktivitet/mål'
        });
        alternativerConfig.set(Kolonne.FODELAND, {tekstlabel: 'Fødeland'});
        alternativerConfig.set(Kolonne.STATSBORGERSKAP, {tekstlabel: 'Statsborgerskap'});
        alternativerConfig.set(Kolonne.STATSBORGERSKAP_GYLDIG_FRA, {tekstlabel: 'Statsborgerskap gyldig fra'});
        alternativerConfig.set(Kolonne.BOSTED_KOMMUNE, {tekstlabel: 'Geografisk bosted'});
        alternativerConfig.set(Kolonne.BOSTED_BYDEL, {tekstlabel: 'Bosted detaljer'});
        alternativerConfig.set(Kolonne.BOSTED_SIST_OPPDATERT, {tekstlabel: 'Bosted sist oppdatert'});
        alternativerConfig.set(Kolonne.TOLKEBEHOV, {tekstlabel: 'Tolkebehov'});
        alternativerConfig.set(Kolonne.TOLKESPRAK, {tekstlabel: 'Tolkespråk'});
        alternativerConfig.set(Kolonne.TOLKEBEHOV_SIST_OPPDATERT, {tekstlabel: 'Tolkebehov sist oppdatert'});
        alternativerConfig.set(Kolonne.CV_SVARFRIST, {tekstlabel: 'Frist deling av CV'});
        alternativerConfig.set(Kolonne.GJELDENDE_VEDTAK_14A_INNSATSGRUPPE, {tekstlabel: 'Innsatsgruppe § 14 a-vedtak'});
        alternativerConfig.set(Kolonne.GJELDENDE_VEDTAK_14A_HOVEDMAL, {tekstlabel: 'Hovedmål § 14 a-vedtak'});
        alternativerConfig.set(Kolonne.GJELDENDE_VEDTAK_14A_VEDTAKSDATO, {tekstlabel: 'Vedtaksdato § 14 a-vedtak'});
        alternativerConfig.set(Kolonne.ENSLIGE_FORSORGERE_UTLOP_OVERGANGSSTONAD, {tekstlabel: 'Utløp overgangsstønad'});
        alternativerConfig.set(Kolonne.ENSLIGE_FORSORGERE_AKIVITETSPLIKT, {
            tekstlabel: 'Om aktivitetsplikt overgangsstønad'
        });
        alternativerConfig.set(Kolonne.ENSLIGE_FORSORGERE_VEDTAKSPERIODE, {
            tekstlabel: 'Type vedtaksperiode overgangsstønad'
        });
        alternativerConfig.set(Kolonne.ENSLIGE_FORSORGERE_OM_BARNET, {tekstlabel: 'Om barnet'});
        alternativerConfig.set(Kolonne.BARN_UNDER_18_AAR, {tekstlabel: 'Barn under 18 år'});
        alternativerConfig.set(Kolonne.UTDANNING_OG_SITUASJON_SIST_ENDRET, {
            tekstlabel: 'Situasjon/utdanning sist endret'
        });
        alternativerConfig.set(Kolonne.HUSKELAPP_KOMMENTAR, {tekstlabel: 'Huskelapp'});
        alternativerConfig.set(Kolonne.HUSKELAPP_FRIST, {tekstlabel: 'Frist huskelapp'});
        alternativerConfig.set(Kolonne.HUSKELAPP_SIST_ENDRET, {tekstlabel: 'Huskelapp sist endret'});
        alternativerConfig.set(Kolonne.TILTAKSHENDELSE_LENKE, {tekstlabel: 'Hendelse på tiltak (lenke)'});
        alternativerConfig.set(Kolonne.TILTAKSHENDELSE_DATO_OPPRETTET, {tekstlabel: 'Dato for hendelse på tiltak'});
        alternativerConfig.set(Kolonne.FILTERHENDELSE_LENKE, {
            tekstlabel: kandidatForUtmelding ? 'Årsak til avslutning' : 'Hendelse (lenke)'
        });
        alternativerConfig.set(Kolonne.FILTERHENDELSE_DATO_OPPRETTET, {
            tekstlabel: lagFilterhendelseDatoOpprettetLabel(kandidatForUtmelding, cvKanDelesStillingFraNav)
        });
        alternativerConfig.set(Kolonne.FILTERHENDELSE_DATO_FRIST, {
            tekstlabel: cvKanDelesStillingFraNav ? 'Frist deling av CV' : 'Automatisk avslutning'
        });
        alternativerConfig.set(Kolonne.AAP_KELVIN_TOM_VEDTAKSDATO, {tekstlabel: 'Vedtak AAP til og med-dato (Kelvin)'});
        alternativerConfig.set(Kolonne.AAP_KELVIN_MAKSDATO, {tekstlabel: 'Maksdato AAP (Kelvin)'});
        alternativerConfig.set(Kolonne.AAP_KELVIN_RETTIGHET, {tekstlabel: 'Rettighet AAP (Kelvin)'});
        alternativerConfig.set(Kolonne.TILTAKSPENGER_VEDTAKSDATO_TOM, {
            tekstlabel: 'Vedtak tiltakspenger til og med-dato (TPSAK)'
        });
        alternativerConfig.set(Kolonne.TILTAKSPENGER_RETTIGHET, {tekstlabel: 'Rettighet tiltakspenger (TPSAK)'});
        alternativerConfig.set(Kolonne.DAGPENGER_STANS, {tekstlabel: 'Utløp dagpenger (DPSAK)'});
        alternativerConfig.set(Kolonne.DAGPENGER_ANTALL_RESTERENDE_DAGER, {
            tekstlabel: 'Gjenstående dager dagpenger (DPSAK)'
        });
        alternativerConfig.set(Kolonne.DAGPENGER_RETTIGHETSTYPE, {tekstlabel: 'Rettighet dagpenger (DPSAK)'});
        alternativerConfig.set(Kolonne.UNGDOMSPROGRAM_STARTDATO, {tekstlabel: 'Ungdomsprogram-ytelse start'});
        alternativerConfig.set(Kolonne.UNGDOMSPROGRAM_MAKSDATO, {tekstlabel: 'Ungdomsprogram-ytelse maksdato'});
        alternativerConfig.set(Kolonne.UNGDOMSPROGRAM_SLUTTDATO, {tekstlabel: 'Ungdomsprogram-ytelse sluttdato'});
        alternativerConfig.set(Kolonne.UNGDOMSPROGRAM_RETTIGHET, {tekstlabel: 'Ungdomsprogram-ytelse rettighet'});
        alternativerConfig.set(Kolonne.UFORETRYGD_VIRKNINGSDATO, {tekstlabel: 'Første virkningsdato uføretrygd'});
        alternativerConfig.set(Kolonne.UFORETRYGD_UFOREGRAD, {tekstlabel: 'Uføregrad'});
        alternativerConfig.set(Kolonne.SYKMELDT_STARTDATO, {tekstlabel: 'Startdato sykmelding'});
        alternativerConfig.set(Kolonne.SYKMELDT_SLUTTDATO, {tekstlabel: 'Sluttdato sykmelding'});
        alternativerConfig.set(Kolonne.SYKMELDT_HAR_ARBEIDSGIVER, {tekstlabel: 'Sykmeldt har arbeidsgiver'});
        alternativerConfig.set(Kolonne.HAR_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET, {
            tekstlabel: 'Startdato arbeidssøkerperiode'
        });
        alternativerConfig.set(Kolonne.HAR_IKKE_AKTIV_PERIODE_I_ARBEIDSSOEKERREGISTERET, {
            tekstlabel: 'Avsluttet dato arbeidssøkerperiode'
        });

        return alternativerConfig;
    }, [kandidatForUtmelding, cvKanDelesStillingFraNav]);
}

const lagFilterhendelseDatoOpprettetLabel = (kandidatForUtmelding: boolean, cvKanDelesStillingFraNav: boolean) => {
    if (kandidatForUtmelding) {
        return 'Dato for årsak';
    }
    if (cvKanDelesStillingFraNav) {
        return 'Bruker svart ja til deling av CV';
    }
    return 'Dato for hendelse';
};
