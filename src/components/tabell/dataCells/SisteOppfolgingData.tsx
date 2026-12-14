import {useSelector} from 'react-redux';
import {Kolonne} from '../../../ducks/ui/valgte-kolonner';
import {AppState} from '../../../reducer';
import {Oppfolgingsoversikt} from '../../../filtrering/filtrering-status/filter-utils';
import {
    alleOppfolgingstyper,
    hentSisteOppfolging,
    Oppfolgingstype,
    oppfolgingstyper
} from '../../../filtrering/filtrering-status/siste-oppfolging-filter-utils';
import {SisteOppfolgingType} from '../../../typer/bruker-modell';
import {formaterTilNorskDateString} from '../../../utils/dato-utils';
import {getVeilarbpersonflateUrl} from '../../../utils/url-utils';
import {LenkeDataCellType} from '../dataCellTypes/LenkeDataCellType';
import {TekstDataCellType} from '../dataCellTypes/TekstDataCellType';
import {DataCellMedLenkeProps} from './DataCellProps';

const tooltipTekst: Record<Oppfolgingstype, string> = {
    mote: 'Gå til møtet i aktivitetsplanen',
    dialog: 'Gå til dialog',
    samtalereferat: 'Gå til samtalereferat i aktivitetsplanen'
};

interface DatoProps extends Pick<DataCellMedLenkeProps, 'bruker' | 'enhetId'> {
    hendelse?: SisteOppfolgingType | null;
    type: Oppfolgingstype;
    tomTekst?: string;
}

function Oppfolgingsdato({bruker, enhetId, hendelse, type, tomTekst = '–'}: DatoProps) {
    const dato = formaterTilNorskDateString(hendelse?.tidspunkt);
    if (!dato || !hendelse?.id || !bruker.fnr) {
        return <TekstDataCellType tekst={dato ?? tomTekst} skalVises className="col col-xs-2" />;
    }

    const id = encodeURIComponent(hendelse.id);
    const sti = type === 'dialog' ? `/dialog/vis/${id}` : `/aktivitet/vis/${id}`;
    const fragment = type === 'dialog' ? 'visDialog' : 'visAktivitetsplanen';
    return (
        <LenkeDataCellType
            bruker={bruker}
            enhetId={enhetId}
            lenke={`${getVeilarbpersonflateUrl(sti, enhetId)}#${fragment}`}
            lenketekst={dato}
            tooltip={tooltipTekst[type]}
            erAbsoluttLenke
            skalVises
            className="col col-xs-2"
        />
    );
}

export function SisteOppfolgingData({
    bruker,
    valgteKolonner,
    enhetId,
    oversikt
}: DataCellMedLenkeProps & {oversikt: Oppfolgingsoversikt}) {
    const {typer, fraDato} = useSelector((state: AppState) => state.sisteOppfolgingFilter[oversikt]);
    const visDato = valgteKolonner.includes(Kolonne.SISTE_OPPFOLGING);
    const visType = valgteKolonner.includes(Kolonne.TYPE_OPPFOLGING);
    if (!visDato && !visType) {
        return null;
    }
    const siste = hentSisteOppfolging(bruker.sisteOppfolging, typer.length ? typer : alleOppfolgingstyper, fraDato);
    return (
        <>
            {visDato && (
                <Oppfolgingsdato bruker={bruker} enhetId={enhetId} hendelse={siste} type={siste?.type ?? 'mote'} />
            )}
            {visType && (
                <TekstDataCellType
                    tekst={oppfolgingstyper.find(type => type.value === siste?.type)?.label ?? '–'}
                    skalVises
                    className="col col-xs-2"
                />
            )}
        </>
    );
}

export function NesteMoteData({bruker, valgteKolonner, enhetId}: DataCellMedLenkeProps) {
    if (!valgteKolonner.includes(Kolonne.NESTE_MOTE)) {
        return null;
    }
    return (
        <Oppfolgingsdato
            bruker={bruker}
            enhetId={enhetId}
            hendelse={bruker.sisteOppfolging?.nesteMotePlanlagt}
            type="mote"
            tomTekst="Ingen planlagte møter"
        />
    );
}
