/**
 * Episodhandling (synopsis per avsnitt). Källa: saganomringen/episodes.md.
 */
export type EpisodePlot = {
  /** Kort stycke för metadata (första stycket i källan) */
  summarySv: string
  /** Styckena som på avsnittssidorna */
  paragraphs: string[]
}

const PLOTS: Record<string, EpisodePlot> = {
  'avsnitt-01-skuggan-av-det-forflutna': {
    summarySv:
      'Gandalf återvänder till Fylke och berättar för Frodo att Bilbos ring i själva verket är Härskarringen, smidd av Sauron och fylld av hans makt. Frodo får veta att Ringen måste hållas undan från fienden och att hans liv från denna stund är förändrat.',
    paragraphs: [
      'Gandalf återvänder till Fylke och berättar för Frodo att Bilbos ring i själva verket är Härskarringen, smidd av Sauron och fylld av hans makt. Frodo får veta att Ringen måste hållas undan från fienden och att hans liv från denna stund är förändrat.',
      'Samtalet mellan Gandalf och Frodo öppnar den långa historien om hur Ringen skapades, förlorades och återfanns. När sanningen går upp för Frodo blir det tydligt att han måste lämna Fylke innan mörkret hinner sluta sig omkring honom.',
    ],
  },
  'avsnitt-02-de-svarta-ryttarna': {
    summarySv:
      'Frodo ger sig av från Fylke tillsammans med Sam, och snart ansluter även Merry och Pippin till färden. Under vägen märker de att de är jagade av svarta ryttare som söker efter Ringen och rör sig genom landet med kuslig säkerhet.',
    paragraphs: [
      'Frodo ger sig av från Fylke tillsammans med Sam, och snart ansluter även Merry och Pippin till färden. Under vägen märker de att de är jagade av svarta ryttare som söker efter Ringen och rör sig genom landet med kuslig säkerhet.',
      'Resan genom skogar, vägar och gömställen blir en ständig flykt undan fiender som alltid tycks vara nära. Hoberna tvingas snabbt förstå att de inte längre färdas genom en trygg hembygd, utan genom en värld där varje felsteg kan föra dem i händerna på Saurons tjänare.',
    ],
  },
  'avsnitt-03-ringbararen': {
    summarySv:
      'I Vattnadal samlas alver, människor och dvärgar för att rådslå om vad som måste göras med Ringen. När det står klart att den bara kan förstöras i Domedagsberget tar Frodo på sig uppdraget att bära den dit.',
    paragraphs: [
      'I Vattnadal samlas alver, människor och dvärgar för att rådslå om vad som måste göras med Ringen. När det står klart att den bara kan förstöras i Domedagsberget tar Frodo på sig uppdraget att bära den dit.',
      'Kring honom formas Ringens brödraskap, där Aragorn, Gandalf, Legolas, Gimli, Boromir, Sam, Merry och Pippin följer med för att skydda honom på vägen. Därmed lämnar sällskapet Vattnadal och inleder den långa färden söderut mot det land där Ringen måste gå under.',
    ],
  },
  'avsnitt-04-en-vandring-i-morker': {
    summarySv:
      'När vägen över bergen misslyckas tvingas sällskapet ta sig genom Moria, det väldiga dvärgriket som länge legat i mörker och ruiner. Där går de genom tomma hallar och djupa gångar medan känslan växer av att de inte är ensamma under berget.',
    paragraphs: [
      'När vägen över bergen misslyckas tvingas sällskapet ta sig genom Moria, det väldiga dvärgriket som länge legat i mörker och ruiner. Där går de genom tomma hallar och djupa gångar medan känslan växer av att de inte är ensamma under berget.',
      'Färden genom Moria blir allt farligare när de finner spår av undergången som drabbat dvärgarna och samtidigt väcker fiender i djupet. Till sist bryter striden ut, och deras väg genom mörkret kostar dem mer än de kunnat ana.',
    ],
  },
  'avsnitt-05-galadriels-spegel': {
    summarySv:
      'Efter förlusterna i Moria kommer sällskapet till Lothlórien, där de tas emot av Galadriel och Celeborn. Där får de vila, men också möta en annan sorts prövning när Frodo och Sam leds till Galadriels spegel.',
    paragraphs: [
      'Efter förlusterna i Moria kommer sällskapet till Lothlórien, där de tas emot av Galadriel och Celeborn. Där får de vila, men också möta en annan sorts prövning när Frodo och Sam leds till Galadriels spegel.',
      'I spegeln ser de syner av sådant som sker långt borta och sådant som ännu kan komma att hända. Frodo får en starkare känsla av hur stort hotet är, medan Galadriel själv visar att också hon måste avstå från frestelsen att ta Ringen.',
    ],
  },
  'avsnitt-06-den-gamle-i-skogen': {
    summarySv:
      'Efter att Merry och Pippin har kommit undan orcherna tar de sig in i Fangorns skog, där allt känns gammalt, stilla och hotfullt på samma gång. Där får de syn på en gammal man, men på avstånd kan de inte avgöra om det är Gandalf eller Saruman som står framför dem.',
    paragraphs: [
      'Efter att Merry och Pippin har kommit undan orcherna tar de sig in i Fangorns skog, där allt känns gammalt, stilla och hotfullt på samma gång. Där får de syn på en gammal man, men på avstånd kan de inte avgöra om det är Gandalf eller Saruman som står framför dem.',
      'Osäkerheten följer dem tills sanningen till sist avslöjas: det är Gandalf, återvänd i förändrad gestalt efter sitt fall i Moria. Mötet blir början på att trådarna i berättelsen knyts samman igen, samtidigt som Merry och Pippin fortfarande befinner sig mitt i Fangorns märkliga och farliga värld.',
    ],
  },
  'avsnitt-07-lavskagge': {
    summarySv:
      'Merry och Pippin möter Lavskägge, en av enterna som lever djupt inne i Fangorn. Han för dem genom skogen och lyssnar till deras berättelse om vad som hänt, medan han själv börjar förstå hur stor skada Saruman har gjort.',
    paragraphs: [
      'Merry och Pippin möter Lavskägge, en av enterna som lever djupt inne i Fangorn. Han för dem genom skogen och lyssnar till deras berättelse om vad som hänt, medan han själv börjar förstå hur stor skada Saruman har gjort.',
      'När enterna samlas och rådslår växer beslutet fram att inte längre stå stilla. Deras marsch mot Isengård blir en mäktig motattack där skogen själv tycks resa sig mot den som huggit ned träden och fört krig mot landet.',
    ],
  },
  'avsnitt-08-guldhallens-konung': {
    summarySv:
      'Aragorn, Legolas, Gimli och Gandalf rider till Edoras och träder in i Meduseld, där kung Théoden sitter försvagad under Gríma Ormtungas inflytande. Gandalf bryter den makt som hållit kungen nedtryckt, och Théoden vaknar upp till klarhet och vrede.',
    paragraphs: [
      'Aragorn, Legolas, Gimli och Gandalf rider till Edoras och träder in i Meduseld, där kung Théoden sitter försvagad under Gríma Ormtungas inflytande. Gandalf bryter den makt som hållit kungen nedtryckt, och Théoden vaknar upp till klarhet och vrede.',
      'När Théoden återtar sitt kungadöme förändras stämningen i hela Rohan. Folket börjar rusta sig för krig, och det som nyss varit ett hov präglat av trötthet och misstänksamhet blir åter ett rike som förbereder sig på att kämpa.',
    ],
  },
  'avsnitt-09-sarumans-stamma': {
    summarySv:
      'Efter Isengårds fall står Saruman instängd i Orthanc, men när Gandalf, Théoden och de andra kommer till tornet försöker han fortfarande påverka dem med sin röst. Han talar med sådan kraft och list att även hans fiender för ett ögonblick måste stå emot viljan att lyssna och ge efter.',
    paragraphs: [
      'Efter Isengårds fall står Saruman instängd i Orthanc, men när Gandalf, Théoden och de andra kommer till tornet försöker han fortfarande påverka dem med sin röst. Han talar med sådan kraft och list att även hans fiender för ett ögonblick måste stå emot viljan att lyssna och ge efter.',
      'Gandalf låter sig inte bevekas utan fråntar Saruman hans stav och hans ställning. Därmed bryts trollkarlens makt öppet, men mötet lämnar efter sig nya faror som ännu inte visat sin fulla betydelse.',
    ],
  },
  'avsnitt-10-honmonsterts-hala': {
    summarySv:
      'Frodo och Sam följer Gollum upp mot passet Cirith Ungol i tron att det är deras väg in i Mordor. I stället leds de in i mörker och spindelväv, där Gollums förräderi för dem rakt in i Honmonstrets håla.',
    paragraphs: [
      'Frodo och Sam följer Gollum upp mot passet Cirith Ungol i tron att det är deras väg in i Mordor. I stället leds de in i mörker och spindelväv, där Gollums förräderi för dem rakt in i Honmonstrets håla.',
      'Där möter de Shelob, en uråldrig varelse som jagar i tunnlarna och angriper Frodo i mörkret. Sam tvingas ensam kämpa vidare när allt tyder på att uppdraget håller på att gå förlorat just utanför Mordors portar.',
    ],
  },
  'avsnitt-11-slagen-pa-pelennors-slatt': {
    summarySv:
      'Kriget når Minas Tirith, där Gondor pressas till gränsen av Saurons väldiga här. När allt ser ut att vara förlorat rider Rohans styrkor in på Pelennors slätt och kastar sig in i striden framför stadens murar.',
    paragraphs: [
      'Kriget når Minas Tirith, där Gondor pressas till gränsen av Saurons väldiga här. När allt ser ut att vara förlorat rider Rohans styrkor in på Pelennors slätt och kastar sig in i striden framför stadens murar.',
      'Striden blir våldsam och dyrköpt, med Théoden fallande och Häxkungen till sist störtad. När Aragorn anländer med förstärkningar vänder slaget, och Mordors arméer drivs tillbaka från fälten framför den vita staden.',
    ],
  },
  'avsnitt-12-domedagsberget': {
    summarySv:
      'Frodo och Sam tar sina sista krafter till hjälp för att ta sig genom Mordor och nå Domedagsberget. Utmattade, hungriga och nästan utan hopp fortsätter de mot springorna där Ringen måste förstöras.',
    paragraphs: [
      'Frodo och Sam tar sina sista krafter till hjälp för att ta sig genom Mordor och nå Domedagsberget. Utmattade, hungriga och nästan utan hopp fortsätter de mot springorna där Ringen måste förstöras.',
      'När Frodo till sist står vid målet sviker hans styrka och han gör anspråk på Ringen för egen del. I samma stund ingriper Gollum, och i kampen som följer faller både han och Ringen i elden, så att Saurons makt bryts och Barad-dûr störtar samman.',
    ],
  },
  'avsnitt-13-de-gra-hamnarna': {
    summarySv:
      'Efter kriget återvänder de överlevande till sina hem, men Frodo finner ingen verklig läkedom för de sår han bär inom sig. När tiden kommer rider han västerut med Sam, Merry och Pippin till de grå hamnarna, där ett sista farväl väntar.',
    paragraphs: [
      'Efter kriget återvänder de överlevande till sina hem, men Frodo finner ingen verklig läkedom för de sår han bär inom sig. När tiden kommer rider han västerut med Sam, Merry och Pippin till de grå hamnarna, där ett sista farväl väntar.',
      'Där går Frodo ombord på skeppet tillsammans med Bilbo, Gandalf, Elrond och Galadriel för att segla bort från Midgård. Sam, Merry och Pippin står kvar på stranden och ser honom lämna världen de delat, innan de vänder hem igen i tystnad.',
    ],
  },
}

export function getEpisodePlot(workSlug: string | undefined | null): EpisodePlot | null {
  if (!workSlug) return null
  return PLOTS[workSlug] ?? null
}

export function getEpisodeSummaryForListing(workSlug: string | undefined | null, fallback: string): string {
  return getEpisodePlot(workSlug)?.summarySv ?? fallback
}
