export enum Sorteringsrekkefolge {
    ikke_satt = 'ikke_satt',
    stigende = 'stigende',
    synkende = 'synkende'
}

export enum Sorteringsfelt {
    IKKE_SATT = 'ikke_satt',
    VALGTE_AKTIVITETER = 'valgteaktiviteter',
    ETTERNAVN = 'etternavn',
    FODSELSNUMMER = 'fodselsnummer',
    OPPFOLGING_STARTET = 'oppfolging_startdato',
    TILDELT_TIDSPUNKT = 'tildelt_tidspunkt',
    UTLOPSDATO_AAP_OG_TILTAKSPENGER_ARENA = 'utlopsdato',

    NAVIDENT = 'veileder_id',

    DAGPENGER_UTLOP_UKE = 'dagputlopuke',
    DAGPENGER_PERM_UTLOP_UKE = 'permutlopuke',

    AAP_ARENA_TYPE = 'aap_type',
    AAP_ARENA_VURDERINGSFRIST = 'aap_vurderingsfrist',
    AAP_ARENA_MAXTID_UKE = 'aapmaxtiduke',
    AAP_ARENA_UNNTAK_UKER_IGJEN = 'aapunntakukerigjen',

    AAP_KEVLIN_VEDTAK_TOM_DATO = 'aap_kelvin_vedtak_tom_dato',
    AAP_KELVIN_MAKSDATO = 'aap_kelvin_maksdato',
    AAP_KELVIN_RETTIGHET = 'aap_kelvin_rettighetstype',

    TILTAKSPENGER_VEDTAKSDATO_TOM = 'tiltakspenger_vedtaksdato_tom',
    TILTAKSPENGER_RETTIGHET = 'tiltakspenger_rettighet',

    DAGPENGER_STANS = 'dagpenger_stans',
    DAGPENGER_ANTALL_RESTERENDE_DAGER = 'dagpenger_antall_resterende_dager',
    DAGPENGER_RETTIGHETSTYPE = 'dagpenger_rettighetstype',

    UNGDOMSPROGRAM_STARTDATO = 'ungdomsprogram_startdato',
    UNGDOMSPROGRAM_MAKSDATO = 'ungdomsprogram_maksdato',
    UNGDOMSPROGRAM_RETTIGHET = 'ungdomsprogram_rettighet',
    UNGDOMSPROGRAM_SLUTTDATO = 'ungdomsprogram_sluttdato',

    UFORETRYGD_VIRKNINGSDATO = 'uforetrygd_virkningsdato',
    UFORETRYGD_UFOREGRAD = 'uforetrygd_uforegrad',

    SYKMELDT_STARTDATO = 'sykmeldt_startdato',
    SYKMELDT_SLUTTDATO = 'sykmeldt_sluttdato',
    SYKMELDT_HAR_ARBEIDSGIVER = 'sykmeldt_har_arbeidsgiver',

    ARBEIDSSOEKERREGISTERET_PERIODE_STARTDATO = 'arbeidssoekerregisteret_periode_startdato',
    ARBEIDSSOEKERREGISTERET_PERIODE_AVSLUTTETDATO = 'arbeidssoekerregisteret_periode_avsluttetdato',

    VENTER_PA_SVAR_FRA_NAV = 'venterpasvarfranav',
    VENTER_PA_SVAR_FRA_BRUKER = 'venterpasvarfrabruker',

    I_AVTALT_AKTIVITET = 'iavtaltaktivitet',
    UTLOPTE_AKTIVITETER = 'utlopteaktiviteter',
    STARTDATO_FOR_AVTALT_AKTIVITET = 'aktivitet_start',
    NESTE_STARTDATO_FOR_AVTALT_AKTIVITET = 'neste_aktivitet_start',
    FORRIGE_DATO_FOR_AVTALT_AKTIVITET = 'forrige_aktivitet_start',

    AAP_RETTIGHETSPERIODE = 'aaprettighetsperiode',

    MOTER_MED_NAV_IDAG = 'moterMedNAVIdag',
    MOTESTATUS = 'motestatus',

    GJELDENDE_VEDTAK_14A_INNSATSGRUPPE = 'gjeldende_vedtak_14a_innsatsgruppe',
    GJELDENDE_VEDTAK_14A_HOVEDMAL = 'gjeldende_vedtak_14a_hovedmal',
    GJELDENDE_VEDTAK_14A_VEDTAKSDATO = 'gjeldende_vedtak_14a_vedtaksdato',

    UTKAST_14A_STATUS = 'utkast_14a_status',
    UTKAST_14A_STATUS_ENDRET = 'utkast_14a_status_endret',
    UTKAST_14A_ANSVARLIG_VEILEDER = 'utkast_14a_ansvarlig_veileder',

    SISTE_ENDRING_DATO = 'siste_endring_tidspunkt',

    FODELAND = 'fodeland',
    STATSBORGERSKAP = 'statsborgerskap',
    STATSBORGERSKAP_GYLDIG_FRA = 'statsborgerskap_gyldig_fra',

    BOSTED_KOMMUNE = 'kommunenummer',
    BOSTED_BYDEL = 'bydelsnummer',
    BOSTED_SIST_OPPDATERT = 'bostedSistOppdatert',

    TOLKESPRAK = 'tolkespraak',
    TOLKEBEHOV_SIST_OPPDATERT = 'tolkebehov_sistoppdatert',

    CV_SVARFRIST = 'neste_svarfrist_stilling_fra_nav',

    ENSLIGE_FORSORGERE_UTLOP_YTELSE = 'enslige_forsorgere_utlop_ytelse',
    ENSLIGE_FORSORGERE_VEDTAKSPERIODETYPE = 'enslige_forsorgere_vedtaksperiodetype',
    ENSLIGE_FORSORGERE_AKTIVITETSPLIKT = 'enslige_forsorgere_aktivitetsplikt',
    ENSLIGE_FORSORGERE_OM_BARNET = 'enslige_forsorgere_om_barnet',

    BARN_UNDER_18_AR = 'barn_under_18_aar',

    UTDANNING_OG_SITUASJON_SIST_ENDRET = 'utdanningOgSituasjonSistEndret',

    HUSKELAPP_KOMMENTAR = 'huskelapp_kommentar',
    HUSKELAPP_FRIST = 'huskelapp_frist',
    HUSKELAPP_SIST_ENDRET = 'huskelapp_sist_endret',
    HUSKELAPP = 'huskelapp',

    FARGEKATEGORI = 'fargekategori',

    TILTAKSHENDELSE_TEKST = 'tiltakshendelse_tekst',
    TILTAKSHENDELSE_DATO_OPPRETTET = 'tiltakshendelse_dato_opprettet',

    FILTERHENDELSE_DATO_OPPRETTET = 'filterhendelse_dato_opprettet',
    FILTERHENDELSE_DATO_FRIST = 'filterhendelse_dato_frist',
    FILTERHENDELSE_BESKRIVELSE_ENUM = 'filterhendelse_beskrivelse_enum',
    SISTE_OPPFOLGING = 'siste_oppfolging',
    TYPE_OPPFOLGING = 'type_oppfolging'
}
