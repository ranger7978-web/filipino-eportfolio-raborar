export type OutputCategory =
  | 'Akademikong Sulatin'
  | 'Mga Sanaysay at Talumpati'
  | 'Pagsusulit at Gawain'

export type OutputStatus = 'checked' | 'submitted'

export interface PortfolioOutput {
  id: number
  numberLabel: string
  title: string
  category: OutputCategory
  summary: string
  score?: string
  date?: string
  status: OutputStatus
  statusLabel: string
  slug: string
  pdfAvailable: boolean
}

export const PORTFOLIO_OUTPUTS: PortfolioOutput[] = [
  // Akademikong Sulatin (9)
  {
    id: 1,
    numberLabel: '01',
    title: 'Pagsulat ng Abstrak',
    category: 'Akademikong Sulatin',
    summary:
      'Maikli ngunit komprehensibong buod ng isang pananaliksik na naglalahad ng layunin, metodolohiya, pangunahing natuklasan, at kongklusyon.',
    score: '35/35',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '01-pagsulat-ng-abstrak',
    pdfAvailable: true,
  },
  {
    id: 2,
    numberLabel: '02',
    title: 'Palitang Pagkritik: Bionote ni Dr. Jose Rizal',
    category: 'Akademikong Sulatin',
    summary:
      'Mapanuring pagtatasa at pagbibigay-puna sa talambuhay na pang-akademiko ni Dr. Jose Rizal upang mapahusay ang kaisahan at katumpakan ng impormasyon.',
    score: '39/40',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '02-palitang-pagkritik-bionote-rizal',
    pdfAvailable: true,
  },
  {
    id: 3,
    numberLabel: '03',
    title: 'Bionote ni Lualhati Bautista',
    category: 'Akademikong Sulatin',
    summary:
      'Tiyak at siksik na talang pang-awtor na nagtatampok sa mahahalagang akda, parangal, at ambag ni Lualhati Bautista sa panitikang Pilipino.',
    score: '25/25',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '03-bionote-lualhati-bautista',
    pdfAvailable: true,
  },
  {
    id: 4,
    numberLabel: '04',
    title: 'Sintesis at Pagninilay',
    category: 'Akademikong Sulatin',
    summary:
      'Pinagsanib na paglalagom ng mahahalagang kaisipan mula sa binasang teksto na nilakipan ng personal na pananaw at pagninilay.',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '04-sintesis-at-pagninilay',
    pdfAvailable: true,
  },
  {
    id: 5,
    numberLabel: '05',
    title: 'Panukalang Proyekto: Proyektong DALOY-DUNAO',
    category: 'Akademikong Sulatin',
    summary:
      'Detalyadong panukalang pangkomunidad na naglalatag ng suliranin, rasyonal, badyet, at plano ng pagpapatupad para sa maayos na daluyan ng tubig sa Dunao.',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '05-panukalang-proyekto-daloy-dunao',
    pdfAvailable: true,
  },
  {
    id: 6,
    numberLabel: '06',
    title: 'Posisyong Papel: No-Expiry Mobile Data',
    category: 'Akademikong Sulatin',
    summary:
      'Matibay na pangangatwirang nakasalig sa ebidensya at karapatan ng mga konsyumer laban sa pagpapawalang-bisa ng hindi nagamit na mobile data.',
    date: 'Nob. 24, 2026',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '06-posisyong-papel-no-expiry-data',
    pdfAvailable: true,
  },
  {
    id: 7,
    numberLabel: '07',
    title: 'Adyenda at Katitikan ng Pulong (BKD / NDEP)',
    category: 'Akademikong Sulatin',
    summary:
      'Opisyal na tala ng mga paksang tinalakay, napagkasunduan, at takdang gawain sa pagpupulong ng Barkada Kontra Droga at NDEP sa paaralan.',
    date: 'Nob. 25, 2026',
    score: '40/40',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '07-adyenda-at-katitikan-bkd-ndep',
    pdfAvailable: true,
  },
  {
    id: 8,
    numberLabel: '08',
    title: 'Memorandum ng Pagtugon (BRSHS)',
    category: 'Akademikong Sulatin',
    summary:
      'Pormal na korespondensyang pampaaralan na nagpapaabot ng pagtugon at kaukulang impormasyon para sa pamunuan ng Bicol Regional Science High School.',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '08-memorandum-ng-pagtugon-brshs',
    pdfAvailable: true,
  },
  {
    id: 9,
    numberLabel: '09',
    title: 'Pagsasalin ng Memorandum',
    category: 'Akademikong Sulatin',
    summary:
      'Maingat na pagsasalin ng opisyal na memorandum tungo sa wikang Filipino nang pinananatili ang pormalidad, konteksto, at diwa ng orihinal na dokumento.',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '09-pagsasalin-ng-memorandum',
    pdfAvailable: true,
  },

  // Mga Sanaysay at Talumpati (4)
  {
    id: 10,
    numberLabel: '10',
    title: 'Lakbay-Sanaysay: Welcome to Barangay Buray',
    category: 'Mga Sanaysay at Talumpati',
    summary:
      'Masining na pagsasalaysay ng paglalakbay at pakikipamuhay sa Barangay Buray na nagbibigay-buhay sa kultura, tanawin, at kuwento ng pamayanan.',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '10-lakbay-sanaysay-barangay-buray',
    pdfAvailable: true,
  },
  {
    id: 11,
    numberLabel: '11',
    title: 'Larawang-Sanaysay: Dumaguete',
    category: 'Mga Sanaysay at Talumpati',
    summary:
      'Serieng biswal at maiikling paglalarawang sumasalamin sa tahimik na ganda, kasaysayan, at init ng pagtanggap sa lungsod ng Dumaguete.',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '11-larawang-sanaysay-dumaguete',
    pdfAvailable: true,
  },
  {
    id: 12,
    numberLabel: '12',
    title: 'Talumpati (Annotated Revision)',
    category: 'Mga Sanaysay at Talumpati',
    summary:
      'Nirebisang talumpating may anotasyon na nagpapakita ng pagpapalalim ng argumento, retorika, at daloy ng pagbigkas matapos ang pagwawasto.',
    status: 'submitted',
    statusLabel: 'Naipasa sa Guro',
    slug: '12-talumpati-annotated-revision',
    pdfAvailable: false,
  },
  {
    id: 13,
    numberLabel: '13',
    title: 'Replektibong Sanaysay',
    category: 'Mga Sanaysay at Talumpati',
    summary:
      'Mapanuring pagbabalik-tanaw sa makabuluhang karanasang personal at pampagkatuto hinggil sa pakikipagkapwa, kahihiyan, at pagtawa sa sarili.',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '13-replektibong-sanaysay',
    pdfAvailable: true,
  },

  // Pagsusulit at Gawain (11)
  {
    id: 14,
    numberLabel: '14',
    title: 'Filipino Summative Test 2',
    category: 'Pagsusulit at Gawain',
    summary:
      'Pangalawang lagumang pagsusulit na sumusukat sa ganap na pag-unawa sa pormal na korespondensya, posisyong papel, at iba pang akademikong sulatin.',
    score: '30/30',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '14-summative-test-2',
    pdfAvailable: true,
  },
  {
    id: 15,
    numberLabel: '15',
    title: 'Filipino Summative Test 1',
    category: 'Pagsusulit at Gawain',
    summary:
      'Unang lagumang pagsusulit na sumusuri sa batayang kaalaman tungkol sa kalikasan, katangian, at proseso ng akademikong pagsulat.',
    score: '27/30',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '15-summative-test-1',
    pdfAvailable: true,
  },
  {
    id: 16,
    numberLabel: '16',
    title: 'Seatwork: Split-Level Christianity ni Fr. Jaime Bulatao',
    category: 'Pagsusulit at Gawain',
    summary:
      'Gawaing pang-upuan na sumusuri sa sosyo-kultural na pananaw ni P. Jaime Bulatao hinggil sa pananampalataya at pang-araw-araw na pag-uugaling Pilipino.',
    date: 'Nob. 20, 2026',
    score: '20/20',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '16-seatwork-split-level-christianity',
    pdfAvailable: true,
  },
  {
    id: 17,
    numberLabel: '17',
    title: 'Maikling Pagsusulit 2: Talumpati Quiz Game',
    category: 'Pagsusulit at Gawain',
    summary:
      'Interaktibong maikling pagsusulit na nagtasa sa kasanayan sa mga uri, bahagi, at mabisang pamamaraan ng pagbuo at pagbigkas ng talumpati.',
    score: '15/15',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '17-maikling-pagsusulit-2-talumpati',
    pdfAvailable: true,
  },
  {
    id: 18,
    numberLabel: '18',
    title: 'Maikling Pagsusulit 1: Kahulugan ng Pagsulat',
    category: 'Pagsusulit at Gawain',
    summary:
      'Panimulang pagtataya sa mga pangunahing konsepto, kahulugan, at layunin ng pagsulat bilang akademikong kasanayan.',
    date: 'Okt. 16, 2026',
    score: '10/10',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '18-maikling-pagsusulit-1-kahulugan-ng-pagsulat',
    pdfAvailable: true,
  },
  {
    id: 19,
    numberLabel: '19',
    title: 'Seatwork / Activity (Nob. 23)',
    category: 'Pagsusulit at Gawain',
    summary:
      'Pangklaseng gawaing pampagkatuto na sinuri sa klase bilang pagsasanay sa pagsipi, pagbabalangkas, at etika sa akademikong pagsulat.',
    date: 'Nob. 23, 2026',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '19-seatwork-nov-23',
    pdfAvailable: true,
  },
  {
    id: 20,
    numberLabel: '20',
    title: 'Pitong Elemento (Yellow Pad)',
    category: 'Pagsusulit at Gawain',
    summary:
      'Sulat-kamay na pagsusuri sa pitong mahahalagang elemento ng paglalakbay at dokumentaryong paglalahad batay sa isang tampok na biyahe.',
    date: 'Nob. 10, 2026',
    status: 'submitted',
    statusLabel: 'Naipasa',
    slug: '20-pitong-elemento-yellow-pad',
    pdfAvailable: true,
  },
  {
    id: 21,
    numberLabel: '21',
    title: 'Gawain sa Pagkatuto 1: Kahulugan, Kalikasan, at Katangian',
    category: 'Pagsusulit at Gawain',
    summary:
      'Unang modyular na gawain na tumatalakay sa kahulugan, kalikasan, at natatanging katangian ng akademikong sulatin.',
    status: 'submitted',
    statusLabel: 'Naipasa sa Guro',
    slug: '21-gawain-sa-pagkatuto-1',
    pdfAvailable: false,
  },
  {
    id: 22,
    numberLabel: '22',
    title: 'Mga Gawain sa PPT: Layunin, Gamit, Katangian, at Anyo',
    category: 'Pagsusulit at Gawain',
    summary:
      'Katipunan ng mga pagsasanay mula sa talakayan na naghahambing sa iba’t ibang layunin, gamit, katangian, at anyo ng akademikong pagsulat.',
    status: 'submitted',
    statusLabel: 'Naipasa sa Guro',
    slug: '22-mga-gawain-sa-ppt',
    pdfAvailable: false,
  },
  {
    id: 23,
    numberLabel: '23',
    title: 'Maikling Pagsusulit 3: Adyenda at Katitikan',
    category: 'Pagsusulit at Gawain',
    summary:
      'Maikling pagsusulit na sumukat sa kahusayan sa mga tuntunin, estruktura, at wastong paghahanda ng adyenda at katitikan ng pulong.',
    date: 'Nob. 25, 2026',
    score: '15/15',
    status: 'checked',
    statusLabel: 'Nasuri',
    slug: '23-maikling-pagsusulit-3-adyenda-at-katitikan',
    pdfAvailable: true,
  },
  {
    id: 24,
    numberLabel: '24',
    title: 'Maikling Pagsusulit: Batayang Kaalaman sa Pagsulat',
    category: 'Pagsusulit at Gawain',
    summary:
      'Pagsasanay sa yellow pad na tumasa sa panimulang pag-unawa hinggil sa mga batayang kaalaman at prinsipyo ng pagsulat.',
    date: 'Okt. 12, 2026',
    status: 'submitted',
    statusLabel: 'Naipasa',
    slug: '24-maikling-pagsusulit-oct-12',
    pdfAvailable: true,
  },
]

export const CATEGORY_LIST: ReadonlyArray<{
  key: 'Lahat' | OutputCategory
  label: string
  count: number
}> = [
  { key: 'Lahat', label: 'Lahat', count: PORTFOLIO_OUTPUTS.length },
  {
    key: 'Akademikong Sulatin',
    label: 'Akademikong Sulatin',
    count: PORTFOLIO_OUTPUTS.filter((o) => o.category === 'Akademikong Sulatin').length,
  },
  {
    key: 'Mga Sanaysay at Talumpati',
    label: 'Mga Sanaysay at Talumpati',
    count: PORTFOLIO_OUTPUTS.filter((o) => o.category === 'Mga Sanaysay at Talumpati').length,
  },
  {
    key: 'Pagsusulit at Gawain',
    label: 'Pagsusulit at Gawain',
    count: PORTFOLIO_OUTPUTS.filter((o) => o.category === 'Pagsusulit at Gawain').length,
  },
]

export const ARCHIVE_COUNTS = {
  total: PORTFOLIO_OUTPUTS.length,
  checked: PORTFOLIO_OUTPUTS.filter((o) => o.status === 'checked').length,
  submitted: PORTFOLIO_OUTPUTS.filter((o) => o.status === 'submitted').length,
} as const

export interface RubricCriterion {
  id: number
  title: string
  description: string
  score: string
}

export const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    id: 1,
    title: 'Kaganapan ng Nilalaman (24/24 Output)',
    description:
      'Kumpleto at maayos na naisama ang lahat ng itinakdang akademikong sulatin, sanaysay, at pagsusulit sa Ikalawang Termino.',
    score: '4 / 4',
  },
  {
    id: 2,
    title: 'Kasanayan sa Akademikong Pagsulat',
    description:
      'Naipamalas ang pormal na tono, obhetibong pagsusuri, at wastong estruktura sa bawat anyo ng sulatin (abstrak, bionote, panukalang proyekto, posisyong papel, at katitikan).',
    score: '4 / 4',
  },
  {
    id: 3,
    title: 'Paglalapat ng Puna at Rebisyon',
    description:
      'Maingat na isinaalang-alang ang mga mungkahi at pagwawasto ng guro at kamag-aral, partikular sa Palitang Pagkritik at rebisyon ng Talumpati.',
    score: '4 / 4',
  },
  {
    id: 4,
    title: 'Kaayusan at Disenyong Arkibal',
    description:
      'Malinaw ang organisasyon, madaling gamitin ang nabigasyon, at agad na nabubuksan ang bawat sipi nang walang sagabal.',
    score: '4 / 4',
  },
  {
    id: 5,
    title: 'Pagninilay at Pananagutang Intelektuwal',
    description:
      'Tapat at mapanuri ang pagtatasa sa sariling pag-unlad bilang manunulat at mag-aaral ng STEM.',
    score: '4 / 4',
  },
]
