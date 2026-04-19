/** Fakta om produktionen — hämtat från svenskspråkiga Wikipedia (CC BY-SA 4.0). */

export const WIKIPEDIA_ARTICLE_URL =
  'https://sv.wikipedia.org/wiki/Sagan_om_Ringen_(radioteater,_1995)' as const

export const SMDB_SEARCH_URL =
  'http://smdb.kb.se/catalog/search?q=kanal%3A%22SR+P1%22+titel%3A%22sagan+om+ringen%22+typ%3Aradio' as const

export const ABOUT_PAGE_META_DESCRIPTION =
  'Sveriges Radios Sagan om Ringen 1995: produktionsteam, rollbesättning med bland andra Sven Lindberg och Krister Henriksson, och avsnittslista. Radioteater i P1 efter Åke Ohlmarks översättning.'

export const aboutIntro =
  'Sagan om Ringen är en svensk radioteater baserad på Åke Ohlmarks översättning av J.R.R. Tolkiens boksvit med samma namn. Den sändes första gången juni–september 1995 i Sveriges Radio P1 och finns även utgiven på CD.'

export const aboutBroadcastNote =
  'Avsnitten sändes på lördagar i Sveriges Radio P1 17 juni–9 september 1995.'

export const aboutCdNote =
  'På CD-utgåvan ligger varje avsnitt på varsin CD. Det följer även med en bonusskiva med musiken. För illustrationen på CD-omslaget stod Alan Lee.'

export const aboutChoirNote =
  'Som hober, orcher, enter, rohanryttare med mera: medlemmar ur radiokören under ledning av Lars Blohm.'

export type ProductionTeamRow = { role: string; names: string }

export const productionTeam: ProductionTeamRow[] = [
  { role: 'Dramatisering & regi', names: 'Tomas Blom' },
  {
    role: 'Musik (Enteli)',
    names:
      'Ale Möller, Lena Willemark, Johan Söderqvist, Bengt Berger, Jonas Knutsson',
  },
  { role: 'Ljudtekniker', names: 'Göran Broberg, Eric Nyblæus' },
  { role: 'Inspicienter', names: 'Rolf Kings, Sven Philip' },
  { role: 'Musiktekniker', names: 'Maurice Mogard' },
  { role: 'Producent', names: 'Ingemar Sjödin' },
  { role: 'CD-premastering', names: 'Erik Nyblæus' },
]

export type CastEntry = { role: string; actor: string; narrator?: boolean }

export const cast: CastEntry[] = [
  { role: 'Berättare', actor: 'Sven Lindberg', narrator: true },
  { role: 'Bilbo Bagger', actor: 'Ingvar Kjellson' },
  { role: 'Gollum (Smeagol)', actor: 'Rolf Skoglund' },
  { role: 'Frodo Bagger', actor: 'Krister Henriksson' },
  { role: 'Sam Gamgi', actor: 'Peter Harryson' },
  { role: 'Gandalf', actor: 'Per Myrberg' },
  { role: 'Meriadoc "Merry" Vinbock', actor: 'Anders Ekborg' },
  { role: 'Peregrin "Pippin" Took', actor: 'Steve Kratz' },
  { role: 'Aragorn (Vidstige)', actor: 'Anders Ahlbom Rosendahl' },
  { role: 'Gimli', actor: 'Thomas Hellberg' },
  { role: 'Legolas', actor: 'Stefan Ekman' },
  { role: 'Boromir', actor: 'Johan Rabaeus' },
  { role: 'Lobelia Säcksta-Bagger', actor: 'Meta Velander' },
  { role: 'Otto Säcksta-Bagger', actor: 'Björn Gedda' },
  { role: 'Häxmästaren av Angmar', actor: 'Niklas Falk' },
  { role: 'Hamfast "Gubbtjyven" Gamgi', actor: 'John Harryson' },
  { role: 'Ted Sandiman', actor: 'Mats Bergman' },
  { role: 'En bödelsdräng', actor: 'Per Eggers' },
  { role: 'Deagol', actor: 'Lars Hansson' },
  { role: 'Gildor Inglorion', actor: 'Hans Klinga' },
  { role: 'En vakt', actor: 'Per Eggers' },
  { role: 'Barliman Smörblomma', actor: 'Frej Lindqvist' },
  { role: 'Nobb', actor: 'Ulf Isenborg' },
  { role: 'Bill Ormbunke', actor: 'Peter Andersson' },
  { role: 'Glorfindel', actor: 'Lars Lind' },
  { role: 'Elrond', actor: 'Anders Nyström' },
  { role: 'Saruman', actor: 'Tomas Pontén' },
  { role: 'Haldir', actor: 'Torsten Wahlund' },
  { role: 'Céleborn', actor: 'Claes Ljungmark' },
  { role: 'Galadriel', actor: 'Helena Bergström' },
  { role: 'Ugluk', actor: 'Christer Banck' },
  { role: 'Grishnak', actor: 'Peter Hüttner' },
  { role: 'Snaga', actor: 'Kjell-Hugo Grandin' },
  { role: 'Éomer', actor: 'Samuel Fröler' },
  { role: 'Lavskägge', actor: 'Ernst Günther' },
  { role: 'Théoden', actor: 'Sten Ljunggren' },
  { role: 'Grima Ormstunga', actor: 'Johan Ulveson' },
  { role: 'Háma', actor: 'Clas-Göran Turesson' },
  { role: 'Éowyn', actor: 'Ewa Fröling' },
  { role: 'Faramir', actor: 'Bengt Järnblad' },
  { role: 'Mablung', actor: 'Anders Björne' },
  { role: 'Damrod', actor: 'Per Eggers' },
  { role: 'Elrohir', actor: 'Stephan Karlsén' },
  { role: 'Denethor', actor: 'Jan-Olof Strandberg' },
  { role: 'Honmonstret', actor: 'Agneta Prytz' },
  { role: 'Ghan-Buri-Ghan', actor: 'Niels Dybeck' },
  { role: 'Shagrat', actor: 'Björn Gedda' },
  { role: 'Gorbag', actor: 'Ove Stefansson' },
  { role: 'En Gondorsoldat', actor: 'Per Eggers' },
  { role: 'Saurons språkrör', actor: 'Allan Svensson' },
  { role: 'Orchofficer', actor: 'Thomas Roos' },
  { role: 'Orch med piska', actor: 'Peter Hüttner' },
  { role: 'Ioreth', actor: 'Ulla Akselson' },
  { role: 'Tom Kattun', actor: 'Lasse Petterson' },
  { role: 'Rosa Kattun', actor: 'Anna Lindholm' },
  { role: 'Hobb', actor: 'Bengt Nilsson' },
]

export type EpisodeAbout = {
  number: number
  title: string
  duration: string
  slug: string
}

/** Titel och slug matchar biblioteket; speltider enligt Wikipedia. */
export const episodesAbout: EpisodeAbout[] = [
  {
    number: 1,
    title: 'Skuggan av det förflutna',
    duration: "54'53",
    slug: 'avsnitt-01-skuggan-av-det-forflutna',
  },
  {
    number: 2,
    title: 'De svarta ryttarna',
    duration: "54'25",
    slug: 'avsnitt-02-de-svarta-ryttarna',
  },
  {
    number: 3,
    title: 'Ringbäraren',
    duration: "52'25",
    slug: 'avsnitt-03-ringbararen',
  },
  {
    number: 4,
    title: 'En vandring i mörker',
    duration: "53'50",
    slug: 'avsnitt-04-en-vandring-i-morker',
  },
  {
    number: 5,
    title: 'Galadriels spegel',
    duration: "54'30",
    slug: 'avsnitt-05-galadriels-spegel',
  },
  {
    number: 6,
    title: 'Den gamle i skogen',
    duration: "54'40",
    slug: 'avsnitt-06-den-gamle-i-skogen',
  },
  {
    number: 7,
    title: 'Lavskägge',
    duration: "50'05",
    slug: 'avsnitt-07-lavskagge',
  },
  {
    number: 8,
    title: 'Guldhallens konung',
    duration: "54'52",
    slug: 'avsnitt-08-guldhallens-konung',
  },
  {
    number: 9,
    title: 'Sarumans stämma',
    duration: "54'55",
    slug: 'avsnitt-09-sarumans-stamma',
  },
  {
    number: 10,
    title: 'Honmonstrets håla',
    duration: "54'25",
    slug: 'avsnitt-10-honmonstrets-hala',
  },
  {
    number: 11,
    title: 'Slaget på Pelennors slätt',
    duration: "53'35",
    slug: 'avsnitt-11-slagen-pa-pelennors-slatt',
  },
  {
    number: 12,
    title: 'Domedagsberget',
    duration: "54'24",
    slug: 'avsnitt-12-domedagsberget',
  },
  {
    number: 13,
    title: 'De grå hamnarna',
    duration: "54'52",
    slug: 'avsnitt-13-de-gra-hamnarna',
  },
]

export const seeAlsoNote =
  'Se även: Bilbo – En hobbits äventyr (radioteater, 1970).'
