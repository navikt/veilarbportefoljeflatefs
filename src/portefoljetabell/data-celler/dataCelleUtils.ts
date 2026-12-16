import dayjs from 'dayjs';
import {BarnUnder18AarModell, BrukerModell, Innsatsgruppe, Tolkebehov} from '../../typer/bruker-modell';
import {FiltervalgModell} from '../../typer/filtervalg-modell';
import {VeilederModell} from '../../typer/enhet-og-veiledere-modeller';
import {truncateTekst} from '../../utils/tekst-utils';
import {
    filtrertPaBeggeAapFilterArena,
    filtrertPaOrdinarAapFilterArena,
    filtrertPaUnntakAapFilterArena
} from '../../utils/AapFiltermigreringUtils';
import {
    filtrertPaDagpengerArenaFilterMedPermittering,
    filtrertPaDagpengerArenaFilterUtenPermittering
} from '../../utils/dagpengerArenaKolonneUtils';

export const settSammenNavn = (bruker: BrukerModell) => {
    if (bruker.fornavn === '' && bruker.etternavn === '') {
        return null;
    }
    if (bruker.fornavn === '') {
        return bruker.etternavn;
    }
    if (bruker.etternavn === '') {
        return bruker.fornavn;
    }
    return `${bruker.etternavn}, ${bruker.fornavn}`;
};

export const veilederNavn = (veiledere: VeilederModell[], bruker: BrukerModell) => {
    const veileder = veiledere.find(v => v.ident === bruker.veilederId);
    return veileder ? `${veileder.etternavn}, ${veileder.fornavn}` : '';
};

/** Viser kun tekst fram til første linjeskift eller maks 30 tegn, ref. truncateTekst() */
export const huskelappForhandsvisning = (kommentar?: string | null) =>
    kommentar ? truncateTekst(kommentar.trimStart().split('\n')[0]) : ' ';

export const barnUnder18AarTekst = (dataOmBarn: BarnUnder18AarModell[] | null | undefined) => {
    if (!dataOmBarn || dataOmBarn.length === 0) {
        return '-';
    }
    const aldre = dataOmBarn
        .map(barn => barn.alder)
        .sort((a, b) => (a < b ? -1 : 1))
        .map(alder => String(alder));
    return `${dataOmBarn.length} (${new Intl.ListFormat('no').format(aldre)} år)`;
};

export const aapArenaRettighetsperiodeUker = (bruker: BrukerModell, filtervalg: FiltervalgModell) => {
    const {aapmaxtidUke, aapUnntakUkerIgjen} = bruker.ytelser.ytelserArena;
    if (filtrertPaBeggeAapFilterArena(filtervalg)) {
        return aapmaxtidUke !== 0 ? aapmaxtidUke : aapUnntakUkerIgjen;
    }
    if (filtrertPaOrdinarAapFilterArena(filtervalg)) {
        return aapmaxtidUke;
    }
    if (filtrertPaUnntakAapFilterArena(filtervalg)) {
        return aapUnntakUkerIgjen;
    }
    return undefined;
};

/** Bruk ulik kjelde for "ukerIgjen" basert på kva dagpengetype det er filtrert på */
export const dagpengerArenaUkerIgjen = (bruker: BrukerModell, filtervalg: FiltervalgModell) => {
    if (filtrertPaDagpengerArenaFilterMedPermittering(filtervalg.ytelseDagpengerArena)) {
        return bruker.ytelser.ytelserArena.permutlopUke;
    }
    if (filtrertPaDagpengerArenaFilterUtenPermittering(filtervalg.ytelseDagpengerArena)) {
        return bruker.ytelser.ytelserArena.dagputlopUke;
    }
    return undefined;
};

export function tolkebehovTekst(filtervalg: FiltervalgModell, bruker: BrukerModell) {
    const trengerTalespraktolk = harTalespraktolkBehov(bruker.tolkebehov, filtervalg);
    const trengerTegnspraktolk = harTegnspraktolkBehov(bruker.tolkebehov, filtervalg);

    if (trengerTalespraktolk && trengerTegnspraktolk) {
        return 'Talespråktolk, tegnspråktolk';
    } else if (trengerTalespraktolk) {
        return 'Talespråktolk';
    } else if (trengerTegnspraktolk) {
        return 'Tegnspråktolk';
    }
    return '-';
}

function harTalespraktolkBehov(tolkebehov: Tolkebehov, filtervalg: FiltervalgModell): boolean {
    const filtrertPaTalespraktolkOgHarBehov =
        filtervalg.tolkebehov.includes('TALESPRAAKTOLK') && tolkebehov.talespraaktolk.length > 0;
    const filtrertPaBrukersTalesprak = filtervalg.tolkBehovSpraak.includes(tolkebehov.talespraaktolk);
    return filtrertPaTalespraktolkOgHarBehov || filtrertPaBrukersTalesprak;
}

function harTegnspraktolkBehov(tolkebehov: Tolkebehov, filtervalg: FiltervalgModell): boolean {
    const filtrertPaTegnspraktolkOgHarBehov =
        filtervalg.tolkebehov.includes('TEGNSPRAAKTOLK') && tolkebehov.tegnspraaktolk.length > 0;
    const filtrertPaBrukersTegnsprak = filtervalg.tolkBehovSpraak.includes(tolkebehov.tegnspraaktolk);
    return filtrertPaTegnspraktolkOgHarBehov || filtrertPaBrukersTegnsprak;
}

export const aapArenaVurderingsfrist = (bruker: BrukerModell) => {
    const {innsatsgruppe, ytelse, utlopsdato, aapordinerutlopsdato} = bruker.ytelser.ytelserArena;
    return aapVurderingsfrist(innsatsgruppe, ytelse, utlopsdato, aapordinerutlopsdato);
};

function aapVurderingsfrist(
    innsatsgruppe: Innsatsgruppe | null,
    brukerYtelse: string | undefined,
    utlopsdatoVedtak?: string,
    utlopsdatoOrdinerRettighet?: string
): string | undefined {
    const iDag = dayjs();
    if (brukerYtelse === 'AAP_MAXTID') {
        // makstid == ordinær rettighetsperiode
        if (utlopsdatoOrdinerRettighet) {
            // Hvis utlopsdatoOrdinerRettighet eksisterer så er brukeren BATT (filtreres backend)
            // 5 ukers frist er spesifisert av servicerutinen for AAP, på ordinær er den ikke nøyaktig på det vi får fra Arena, så setter den til 40 dager
            const vurderingsfrist = dayjs(utlopsdatoOrdinerRettighet).subtract(40, 'day');
            if (!vurderingsfrist.isValid()) {
                return undefined;
            }
            const vurderingsfristFormatert = vurderingsfrist.format('DD.MM.YYYY');
            return vurderingsfrist.isAfter(iDag) ? vurderingsfristFormatert : `Utløpt: ${vurderingsfristFormatert}`;
        }
        if (innsatsgruppe === Innsatsgruppe.BATT) {
            // Hvis bruker er BATT, så har vi ikke fått melding fra Arena som oppretter en ordinerutlopsdato
            return 'Mangler data';
        }
        return 'Ikke spesielt tilpasset innsats';
    }
    if (brukerYtelse === 'AAP_UNNTAK') {
        if (!utlopsdatoVedtak) {
            return undefined;
        }
        // 35 dager/5 ukers frist er spesifisert av servicerutinen for AAP
        const vurderingsfrist = dayjs(utlopsdatoVedtak).subtract(35, 'day');
        if (!vurderingsfrist.isValid()) {
            return undefined;
        }
        const vurderingsfristFormatert = vurderingsfrist.format('DD.MM.YYYY');
        return vurderingsfrist.isAfter(iDag) ? vurderingsfristFormatert : `Utløpt: ${vurderingsfristFormatert}`;
    }
    return undefined;
}
