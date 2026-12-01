/* Finlandia-talo × Cloop, demosivun toistomoottori (FI/SV/EN) */

const STR = {
  fi: {
    kicker: "Interaktiivinen demo",
    chead1: "AI-myyntiassistentti",
    chead2: "finlandiatalo.fi",
    heroTitle: "Rajattu asiantuntemus. Opetettu tyyli. Varmat vastaukset.",
    heroText: "Valitse asiakasprofiili, niin demo käynnistyy heti. Cloop vastaa vain sivuston tietopohjasta, aina opetetulla tavalla ja tyylillä, ja kertoo rehellisesti, kun vastausta ei löydy.",
    panel1: "Valitse asiakasprofiili",
    panel2: "Asiakkaan tilanne reaaliajassa",
    conv: "Konversio",
    intentLabel: "Aikomus",
    convLabel: "Ohjatut konversiot",
    scope: "Opetettu tyyli, vain sivuston tietopohja, kertoo, kun vastausta ei löydy",
    play: "▶ Toista demo",
    pause: "⏸ Tauko",
    resume: "▶ Jatka",
    replay: "↺ Toista demo",
    restart: "↺ Alusta",
    send: "Lähetä",
    ready: "Valmis",
    autostart: "Demo käynnistyy hetken kuluttua…",
    scoreHint: "Lead score -pistemäärä ilmestyy tähän, kun keskustelu etenee myyntivaiheeseen.",
    placeholder: "Kokeile kirjoittaa viesti…",
    canned: "Kiitos viestistä! Tämä sivu on <b>käsikirjoitettu demo</b>. Paina <b>▶ Toista demo</b> nähdäksesi valmiin asiakaspolun valitsemallasi profiililla.",
    belowH2: "Miten Cloop erottuu asiakaspalveluun tarkoitetuista chateista",
    points: [
      ["Opetettu tyyli, rajattu sisältö", "Cloopin keskustelutyyli opetetaan asiakkaan brändille, ja se säilyy kaikissa tilanteissa. Agentti vastaa vain ja aina opetetulla tavalla, sivuston omasta tietopohjasta. Ei keksittyjä vastauksia eikä puhetta aiheen vierestä."],
      ["Rehellisyys on maineenhallintaa", "Jos vastausta ei löydy, agentti sanoo sen suoraan eikä keksi vastausta. Se ei milloinkaan hae tietoa rajatun sisällön ulkopuolelta, ja ihminen ottaa kopin aina tarvittaessa. Arvokas brändi pysyy turvassa."],
      ["Aikomuksen tunnistus", "Ensimmäisestä viestistä agentti tunnistaa, onko kyseessä tapahtumajärjestäjä, kokousasiakas vai yleisö, ja valitsee vastaustyylin ja polun sen mukaan."],
      ["Profiilikohtainen konversio", "Järjestäjä ohjataan tarjouspyyntöön korkealla lead score -arvolla, kokousasiakas suoravaraukseen tai tarjouspyyntöön koon mukaan, ja yleisö ulkoisiin palveluihin kuormittamatta myyntiä turhilla yhteydenotoilla."],
    ],
    srcs: `Demon sisältö perustuu sivuston julkiseen materiaaliin:
      <a href="https://www.finlandiatalo.fi/jarjesta-tapahtuma/" target="_blank" rel="noopener">Järjestä tapahtuma</a>
      <a href="https://www.finlandiatalo.fi/kokoustilat/" target="_blank" rel="noopener">Kokoustilat</a>
      <a href="https://www.finlandiatalo.fi/tapahtumat/" target="_blank" rel="noopener">Tulevat tapahtumat</a>
      <a href="https://www.finlandiatalo.fi/ravintolat/" target="_blank" rel="noopener">Ravintolapalvelut</a>
      Kuvat: finlandiatalo.fi. Lead score -luvut ovat esimerkkiarvoja demoamista varten.`,
  },
  en: {
    kicker: "Interactive demo",
    chead1: "AI sales assistant",
    chead2: "finlandiatalo.fi",
    heroTitle: "Scoped expertise. A trained voice. Answers you can trust.",
    heroText: "Pick a customer profile and the demo starts right away. Cloop answers only from the site's knowledge base, always in its trained manner and style, and says honestly when an answer can't be found.",
    panel1: "Choose a customer profile",
    panel2: "Live customer status",
    conv: "Conversion",
    intentLabel: "Intent",
    convLabel: "Guided conversions",
    scope: "Trained style, site knowledge base only, says when an answer is missing",
    play: "▶ Play demo",
    pause: "⏸ Pause",
    resume: "▶ Resume",
    replay: "↺ Replay demo",
    restart: "↺ Reset",
    send: "Send",
    ready: "Ready",
    autostart: "The demo starts in a moment…",
    scoreHint: "The lead score appears here once the conversation reaches the Sales stage.",
    placeholder: "Try typing a message…",
    canned: "Thanks for your message! This page is a <b>scripted demo</b>. Press <b>▶ Play demo</b> to see a ready customer journey with the selected profile.",
    belowH2: "How Cloop stands out from customer service chat tools",
    points: [
      ["Trained style, scoped content", "Cloop's conversation style is trained for the client's brand and holds in every situation. The agent always answers in its trained manner, from the site's own knowledge base, with no hallucinations and no off-topic drifting."],
      ["Honesty is reputation management", "When an answer can't be found, the agent says so instead of inventing one. It never searches beyond the scoped content, and a human takes over whenever needed. A premium brand stays safe."],
      ["Intent recognition", "From the first message the assistant recognises an event organiser, a meeting booker or a public visitor, and picks the answer style and path accordingly."],
      ["Profile-specific conversion", "The organiser is guided to a request for proposal with a high lead score, the meeting booker to instant booking or RFP depending on size, and visitors are guided to external services without burdening the sales team."],
    ],
    srcs: `Demo content is based on the site's public material:
      <a href="https://www.finlandiatalo.fi/jarjesta-tapahtuma/" target="_blank" rel="noopener">Organise an event</a>
      <a href="https://www.finlandiatalo.fi/kokoustilat/" target="_blank" rel="noopener">Meeting rooms</a>
      <a href="https://www.finlandiatalo.fi/tapahtumat/" target="_blank" rel="noopener">Upcoming events</a>
      <a href="https://www.finlandiatalo.fi/ravintolat/" target="_blank" rel="noopener">Restaurants</a>
      Images: finlandiatalo.fi. Lead scores are illustrative demo values.`,
  },
  sv: {
    kicker: "Interaktiv demo",
    chead1: "AI-försäljningsassistent",
    chead2: "finlandiatalo.fi",
    heroTitle: "Avgränsad expertis. Inlärd stil. Svar man kan lita på.",
    heroText: "Välj en kundprofil, så startar demon direkt. Cloop svarar bara utifrån webbplatsens kunskapsbas, alltid på det inlärda sättet och med rätt ton, och säger ärligt när svaret inte finns.",
    panel1: "Välj kundprofil",
    panel2: "Kundens läge i realtid",
    conv: "Konvertering",
    intentLabel: "Avsikt",
    convLabel: "Guidade konverteringar",
    scope: "Inlärd stil, endast webbplatsens kunskapsbas, säger till när svaret saknas",
    play: "▶ Spela demo",
    pause: "⏸ Paus",
    resume: "▶ Fortsätt",
    replay: "↺ Spela demo",
    restart: "↺ Börja om",
    send: "Skicka",
    ready: "Klar",
    autostart: "Demon startar om en liten stund…",
    scoreHint: "Lead score visas här när samtalet når säljfasen.",
    placeholder: "Prova att skriva ett meddelande…",
    canned: "Tack för ditt meddelande! Det här är en <b>skriptad demo</b>. Tryck på <b>▶ Spela demo</b> för att se en färdig kundresa med vald profil.",
    belowH2: "Hur Cloop skiljer sig från chattar för kundservice",
    points: [
      ["Inlärd stil, avgränsat innehåll", "Cloops samtalsstil tränas för kundens varumärke och håller i alla lägen. Agenten svarar alltid på det inlärda sättet, utifrån webbplatsens egen kunskapsbas, utan hallucinationer och utan sidospår."],
      ["Ärlighet är rykteshantering", "När svaret inte finns säger agenten det rakt ut istället för att hitta på. Den söker aldrig utanför det avgränsade innehållet, och en människa tar över när det behövs. Ett premiumvarumärke förblir tryggat."],
      ["Avsiktsklassificering", "Redan från första meddelandet känner assistenten igen om det är en evenemangsarrangör, en mötesbokare eller en besökare, och väljer svarsstil och väg därefter."],
      ["Profilspecifik konvertering", "Arrangören leds till en offertförfrågan med hög lead score, mötesbokaren till direktbokning eller offert beroende på storlek, och besökaren till externa tjänster utan onödiga leads."],
    ],
    srcs: `Demots innehåll bygger på webbplatsens offentliga material:
      <a href="https://www.finlandiatalo.fi/jarjesta-tapahtuma/" target="_blank" rel="noopener">Arrangera evenemang</a>
      <a href="https://www.finlandiatalo.fi/kokoustilat/" target="_blank" rel="noopener">Möteslokaler</a>
      <a href="https://www.finlandiatalo.fi/tapahtumat/" target="_blank" rel="noopener">Kommande evenemang</a>
      <a href="https://www.finlandiatalo.fi/ravintolat/" target="_blank" rel="noopener">Restauranger</a>
      Bilder: finlandiatalo.fi. Lead score-värdena är exempelvärden för demon.`,
  },
};

const PROFILES = {
  org: {
    n: 1, img: "jarjesta", score: 92,
    name: { fi: "Tapahtumajärjestäjä", en: "Event organiser", sv: "Evenemangsarrangör" },
    tag: { fi: "B2B, suuri tapahtuma", en: "B2B, large event", sv: "B2B, stort evenemang" },
    intent: { fi: "tapahtumajärjestäjä, B2B, kuuma liidi", en: "event organiser, B2B, hot lead", sv: "evenemangsarrangör, B2B, het lead" },
    convTarget: { fi: "Tarjouspyyntö", en: "Request for proposal", sv: "Offertförfrågan" },
    scoreNote: {
      fi: "Korkea pistemäärä: B2B-asiakas, konkreettinen koko ja aikataulu, yhteystieto tallennettu.",
      en: "High score: B2B intent, concrete size and timeline, contact details captured.",
      sv: "Hög score: B2B-avsikt, konkret storlek och tidplan, kontaktuppgifterna sparade.",
    },
    fields: [
      [{ fi: "Tilaisuus", en: "Occasion", sv: "Tillfälle" }, { fi: "30-vuotisjuhla", en: "30th anniversary", sv: "30-årsjubileum" }],
      [{ fi: "Henkilömäärä", en: "Guests", sv: "Antal gäster" }, { fi: "~400", en: "~400", sv: "~400" }],
      [{ fi: "Tilatoive", en: "Space wish", sv: "Lokalönskemål" }, { fi: "Veranda 1+2 / Piazza", en: "Veranda 1+2 / Piazza", sv: "Veranda 1+2 / Piazza" }],
      [{ fi: "Tarpeet", en: "Needs", sv: "Behov" }, { fi: "tarjoilut, lava ja AV", en: "catering, stage and AV", sv: "catering, scen och AV" }],
      [{ fi: "Aikataulu", en: "Timeline", sv: "Tidplan" }, { fi: "syksy 2027", en: "autumn 2027", sv: "hösten 2027" }],
      [{ fi: "Yhteystieto", en: "Contact", sv: "Kontakt" }, { fi: "sanna@yritys.fi", en: "sanna@yritys.fi", sv: "sanna@yritys.fi" }],
    ],
    script: {
      fi: [
        { who: "user", text: "Hei! Järjestämme yrityksemme 30-vuotisjuhlan ensi syksynä, vieraita noin 400. Mahtuisiko Finlandia-taloon?" },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", text: "Tervetuloa, ja onnea juhlan johdosta! Kyllä mahtuu, talossa on useita tiloja 400 hengen juhlaan. Järjestämmekö illallisen, cocktail-tilaisuuden vai molemmat?" },
        { who: "user", text: "Illallinen, ja sen jälkeen ohjelmaa. Tarvitaan kattaus ja esiintymislava." },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi/kokoustilat", text: "Siihen sopii erinomaisesti <b>Veranda 2</b> (max 380 hlöä) yhdistettynä <b>Veranda 1</b>:een, tai <b>Piazza</b> (1 340 m²) seinänkorkuisine Töölönlahti-ikkunoineen. Tarjoilut tuottaa talon oma ravintola.", fields: [0, 1, 2] },
        { who: "user", text: "Entä tekniikka, meillä on bändi ja videotuotanto?" },
        { who: "bot", src: "finlandiatalo.fi/jarjesta-tapahtuma", text: "Teknisen palvelun asiantuntijat suunnittelevat ja toteuttavat vaativatkin ratkaisut yhdessä koordinaattoreiden kanssa, tapahtuman aikana vuoropäällikkö huolehtii jokaisesta yksityiskohdasta.", fields: [3] },
        { who: "bot", phase: "SALES", text: "Näin isot tilat varataan <b>tarjouspyynnöllä</b>. Välitän myyntitiimille valmiiksi: 30-vuotisjuhla, n. 400 vierasta, Veranda 1+2 tai Piazza, tarjoilut ja AV, syksy 2027. Jätänkö tarjouspyynnön?", fields: [4] },
        { who: "user", text: "Jätä vaan, sanna@yritys.fi, Yritys Oy." },
        { who: "sys", fields: [5], score: true },
        { who: "bot", text: "Kiitos, Sanna! Tarjouspyyntö on nyt myyntitiimillämme <b>yhteystietojesi ja toiveittesi kera</b>, palaamme asiaan pian. Hyvää päivänjatkoa!" },
      ],
      en: [
        { who: "user", text: "Hi! We're organising our company's 30th anniversary celebration next autumn, around 400 guests. Would Finlandia Hall work?" },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", text: "Welcome, and congratulations on the anniversary! It certainly would: the house offers several spaces for a 400-guest celebration. Shall we plan a seated dinner, a cocktail reception, or both?" },
        { who: "user", text: "A dinner, followed by a programme. We'll need catering and a stage." },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi/kokoustilat", text: "An excellent fit: <b>Veranda 2</b> (max 380 guests) combined with <b>Veranda 1</b>, or the <b>Piazza</b> (1,340 m²) with floor-to-ceiling windows over Töölönlahti bay. All catering is produced by the hall's own restaurant.", fields: [0, 1, 2] },
        { who: "user", text: "What about the technical side, we have a band and video production?" },
        { who: "bot", src: "finlandiatalo.fi/jarjesta-tapahtuma", text: "Our technical specialists design and deliver even demanding setups together with the event coordinators. During the event, a duty manager takes care of every single detail.", fields: [3] },
        { who: "bot", phase: "SALES", text: "Spaces this size are booked by <b>request for proposal</b>. I'll pass a ready summary to our sales team: 30th anniversary, about 400 guests, Veranda 1+2 or Piazza, catering and AV, autumn 2027. Shall I submit the request?", fields: [4] },
        { who: "user", text: "Please do, sanna@yritys.fi, Yritys Oy." },
        { who: "sys", fields: [5], score: true },
        { who: "bot", text: "Thank you, Sanna! Your request is now with our sales team <b>along with your contact details and wishes</b>. We'll be in touch shortly. Have a great day!" },
      ],
      sv: [
        { who: "user", text: "Hej! Vi ordnar vårt företags 30-årsjubileum nästa höst, cirka 400 gäster. Skulle Finlandia-huset passa?" },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", text: "Välkommen, och grattis till jubileet! Absolut, huset erbjuder flera lokaler för en fest med 400 gäster. Ska vi planera en middag, en cocktailmottagning eller både och?" },
        { who: "user", text: "En middag, följd av program. Vi behöver catering och en scen." },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi/kokoustilat", text: "Perfekt: <b>Veranda 2</b> (max 380 gäster) kombinerat med <b>Veranda 1</b>, eller <b>Piazza</b> (1 340 m²) med takhöga fönster mot Tölöviken. All catering produceras av husets egen restaurang.", fields: [0, 1, 2] },
        { who: "user", text: "Hur är det med tekniken, vi har ett band och videoproduktion?" },
        { who: "bot", src: "finlandiatalo.fi/jarjesta-tapahtuma", text: "Våra tekniska specialister planerar och genomför även krävande lösningar tillsammans med koordinatorerna. Under evenemanget ser en ansvarig på plats till varje detalj.", fields: [3] },
        { who: "bot", phase: "SALES", text: "Lokaler av den här storleken bokas genom <b>offertförfrågan</b>. Jag skickar allt färdigt sammanställt till säljteamet: 30-årsjubileum, cirka 400 gäster, Veranda 1+2 eller Piazza, catering och AV, hösten 2027. Ska jag skicka förfrågan?", fields: [4] },
        { who: "user", text: "Gör gärna det, sanna@yritys.fi, Yritys Oy." },
        { who: "sys", fields: [5], score: true },
        { who: "bot", text: "Tack, Sanna! Din förfrågan är nu hos säljteamet <b>med dina kontaktuppgifter och önskemål</b>. Vi återkommer snart. Ha en fin dag!" },
      ],
    },
  },
  conf: {
    n: 2, img: "manty", score: 58,
    name: { fi: "Konferenssiasiakas", en: "Conference client", sv: "Konferenskund" },
    tag: { fi: "B2B, kokous ja seminaari", en: "B2B, meetings and seminars", sv: "B2B, möten och seminarier" },
    intent: { fi: "kokousasiakas, B2B, polku riippuu koosta", en: "meeting booker, B2B, path depends on size", sv: "mötesbokare, B2B, vägen beror på storlek" },
    convTarget: { fi: "Suoravaraus (Kokouspaketti)", en: "Instant booking (Meeting Package)", sv: "Direktbokning (Mötespaket)" },
    scoreNote: {
      fi: "Keskitason pistemäärä: asiakas ohjattiin itsepalveluvaraukseen. Jos koko olisi 300 henkeä, ohjaus menisi tarjouspyyntöön ja pistemäärä yli 90.",
      en: "Mid-range score: guided to self-service booking. With 300 guests this would be an RFP and a 90+ score.",
      sv: "Medelhög poäng: kunden leddes till självbetjäningsbokning. Med 300 gäster hade det blivit en offertförfrågan och över 90 i poäng.",
    },
    fields: [
      [{ fi: "Tilaisuus", en: "Occasion", sv: "Tillfälle" }, { fi: "strategiapäivä", en: "strategy day", sv: "strategidag" }],
      [{ fi: "Henkilömäärä", en: "Guests", sv: "Antal gäster" }, { fi: "25", en: "25", sv: "25" }],
      [{ fi: "Tilatoive", en: "Space wish", sv: "Lokalönskemål" }, { fi: "Mänty (max 30 hlöä)", en: "Mänty (max 30 guests)", sv: "Mänty (max 30 gäster)" }],
      [{ fi: "Aikataulu", en: "Timeline", sv: "Tidplan" }, { fi: "tammikuu", en: "January", sv: "januari" }],
      [{ fi: "Yhteystieto", en: "Contact", sv: "Kontakt" }, { fi: "kokous@organisaatio.fi", en: "kokous@organisaatio.fi", sv: "kokous@organisaatio.fi" }],
    ],
    /* Konferenssiasiakkaan keskustelu englanniksi myös FI-tilassa (kontaktin toive) */
    script: {
      fi: [
        { who: "note", text: "Asiakas kirjoittaa englanniksi, agentti vaihtaa kieltä saumattomasti." },
        { who: "user", text: "I'm looking for a meeting room for a 25-person strategy day in January." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/kokoustilat", text: "Several of our 41 spaces would suit. Rooms for up to 60 guests can be booked directly online as a <b>Meeting Package</b> with space, services and catering included. Shall I show the best matches?", fields: [0, 1, 3] },
        { who: "user", text: "Show me the top two." },
        { who: "bot", phase: "EXPERT", text: "<b>Mänty</b>, max 30 guests, 82.7 m², relaxed and stylish. <b>Book now.</b><br><b>Vaahtera</b>, max 33 guests, 60 m², can be combined with adjacent rooms. <b>Book now.</b>" },
        { who: "user", text: "Mänty sounds good. What does the day actually include?" },
        { who: "bot", src: "finlandiatalo.fi/jarjesta-tapahtuma", text: "The Meeting Package covers the space and catering under one roof, with domestic ingredients and seasonal flavours. And if attendees travel from afar: you can ask for a discount code for <b>Finlandia Homes</b> accommodation with your booking.", fields: [2] },
        { who: "user", text: "Great. Could you also draft the strategy agenda for us?" },
        { who: "bot", scope: true, text: "That falls outside my brief. I keep to Finlandia Hall's spaces, services and practicalities, so every answer stays accurate. For programme design, our sales team will gladly help as part of the proposal." },
        { who: "bot", phase: "SALES", text: "Mänty can be booked directly online. I'll take you to the booking page where you'll see the exact price. Shall I email you the booking link?" },
        { who: "user", text: "Send it to: kokous@organisaatio.fi" },
        { who: "sys", fields: [4], score: true },
        { who: "bot", text: "The link is on its way to <b>kokous@organisaatio.fi</b>. You'll finish the booking online in a couple of minutes. Welcome to your strategy day!" },
      ],
      en: [
        { who: "user", text: "I'm looking for a meeting room for a 25-person strategy day in January." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/kokoustilat", text: "Several of our 41 spaces would suit. Rooms for up to 60 guests can be booked directly online as a <b>Meeting Package</b> with space, services and catering included. Shall I show the best matches?", fields: [0, 1, 3] },
        { who: "user", text: "Show me the top two." },
        { who: "bot", phase: "EXPERT", text: "<b>Mänty</b>, max 30 guests, 82.7 m², relaxed and stylish. <b>Book now.</b><br><b>Vaahtera</b>, max 33 guests, 60 m², can be combined with adjacent rooms. <b>Book now.</b>" },
        { who: "user", text: "Mänty sounds good. What does the day actually include?" },
        { who: "bot", src: "finlandiatalo.fi/jarjesta-tapahtuma", text: "The Meeting Package covers the space and catering under one roof, with domestic ingredients and seasonal flavours. And if attendees travel from afar: you can ask for a discount code for <b>Finlandia Homes</b> accommodation with your booking.", fields: [2] },
        { who: "user", text: "Great. Could you also draft the strategy agenda for us?" },
        { who: "bot", scope: true, text: "That falls outside my brief. I keep to Finlandia Hall's spaces, services and practicalities, so every answer stays accurate. For programme design, our sales team will gladly help as part of the proposal." },
        { who: "bot", phase: "SALES", text: "Mänty can be booked directly online. I'll take you to the booking page where you'll see the exact price. Shall I email you the booking link?" },
        { who: "user", text: "Send it to: kokous@organisaatio.fi" },
        { who: "sys", fields: [4], score: true },
        { who: "bot", text: "The link is on its way to <b>kokous@organisaatio.fi</b>. You'll finish the booking online in a couple of minutes. Welcome to your strategy day!" },
      ],
      sv: [
        { who: "user", text: "Jag letar efter en möteslokal för en strategidag med 25 personer i januari." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/kokoustilat", text: "Flera av våra 41 lokaler skulle passa. Lokaler för upp till 60 gäster kan bokas direkt online som ett <b>Mötespaket</b>, lokal, service och catering ingår. Ska jag visa de bästa träffarna?", fields: [0, 1, 3] },
        { who: "user", text: "Visa de två bästa." },
        { who: "bot", phase: "EXPERT", text: "<b>Mänty</b>, max 30 gäster, 82,7 m², avslappnat stilfull. <b>Boka direkt.</b><br><b>Vaahtera</b>, max 33 gäster, 60 m², kan kombineras med intilliggande rum. <b>Boka direkt.</b>" },
        { who: "user", text: "Mänty låter bra. Vad ingår i dagen egentligen?" },
        { who: "bot", src: "finlandiatalo.fi/jarjesta-tapahtuma", text: "Mötespaketet täcker lokal och catering under samma tak, inhemska råvaror, säsongens smaker. Och om deltagare reser långväga: du kan be om en rabattkod till boendet <b>Finlandia Homes</b> i samband med bokningen.", fields: [2] },
        { who: "user", text: "Toppen. Kan du också utarbeta strategidagens agenda åt oss?" },
        { who: "bot", scope: true, text: "Det ligger utanför mitt uppdrag. Jag håller mig till Finlandia-husets lokaler, tjänster och praktiska frågor, så att varje svar förblir korrekt. Vid programplanering hjälper säljteamet gärna till inom offerten." },
        { who: "bot", phase: "SALES", text: "Mänty kan bokas direkt online, jag tar dig till bokningssidan där du ser det exakta priset. Ska jag mejla bokningslänken till dig?" },
        { who: "user", text: "Skicka den till: kokous@organisaatio.fi" },
        { who: "sys", fields: [4], score: true },
        { who: "bot", text: "Länken är på väg till <b>kokous@organisaatio.fi</b>. Du slutför bokningen online på ett par minuter. Välkommen till er strategidag!" },
      ],
    },
  },
  b2c: {
    n: 3, img: "bistro", score: null,
    name: { fi: "Tapahtuma- ja ravintolavieras", en: "Event & restaurant visitor", sv: "Evenemangs- & restaurangbesökare" },
    tag: { fi: "B2C, konsertit ja ravintolat", en: "B2C, concerts and restaurants", sv: "B2C, konserter och restauranger" },
    intent: { fi: "yleisö, B2C, ei liidiä, ohjaus ja lisämyynti", en: "public visitor, B2C, no lead, guidance and upsell", sv: "besökare, B2C, ingen lead, vägledning och merförsäljning" },
    convTarget: { fi: "Ohjaus ulkoisiin palveluihin", en: "Guidance to external services", sv: "Vägledning till externa tjänster" },
    scoreNote: {
      fi: "Ei B2B-liidiä: myyjän lista pysyy puhtaana. Arvo syntyy ohjauksesta ja lisämyynnistä.",
      en: "No B2B lead: the sales pipeline stays clean. Value comes from guidance and upsell.",
      sv: "Ingen B2B-lead: säljarens lista hålls ren. Värdet uppstår genom vägledning och merförsäljning.",
    },
    conversions: [
      { fi: "Tiketti: liput", en: "Tiketti: tickets", sv: "Tiketti: biljetter" },
      { fi: "TableOnline, Bistro", en: "TableOnline, Bistro", sv: "TableOnline, Bistro" },
      { fi: "Brunssivaraus", en: "Brunch booking", sv: "Brunchbokning" },
      { fi: "Lahjakortti", en: "Gift card", sv: "Presentkort" },
    ],
    fields: [
      [{ fi: "Kiinnostus", en: "Interest", sv: "Intresse" }, { fi: "joulukonsertti + illallinen", en: "Christmas concert + dinner", sv: "julkonsert + middag" }],
      [{ fi: "Valinta", en: "Choice", sv: "Val" }, { fi: "Rajaton Joulu 12.12.", en: "Rajaton Joulu 12 Dec", sv: "Rajaton Joulu 12 dec" }],
      [{ fi: "Lisämyynti", en: "Upsell", sv: "Merförsäljning" }, { fi: "brunssi ja ennakkotarjoilut", en: "brunch and pre-ordered refreshments", sv: "brunch och förbeställda förfriskningar" }],
    ],
    script: {
      fi: [
        { who: "user", text: "Onko ohjelmistossa jotain joulun alla? Ajattelin konserttiin ja syödään ensin hyvin." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/tapahtumat", text: "Ihana suunnitelma! Joulukuussa mm. <b>Rajaton Joulu 12.12.</b> ja <b>Waltteri Torikan Joulu 16.12.</b> Finlandia-salissa. Ennen konserttia voi illastaa tunnelmallisessa Finlandia Bistrossa.", fields: [0] },
        { who: "user", text: "Rajaton kuulostaa hyvältä. Miten liput ja illallinen?" },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi/tapahtuma/rajaton-joulu-2026", text: "<b>Liput</b> Tiketistä, ohjaan sinut suoraan oikeaan tapahtumaan. <b>Bistro</b> palvelee à la carte -ravintolana tapahtumailtoina, pöytävaraus TableOnlinessa. Kevyempänä vaihtoehtona ennakkotarjoilut Piazzan lämpiöön, ei jonotusta.", fields: [1] },
        { who: "user", text: "Entä jos tulemme jo päivällä, onko siellä kahvila?" },
        { who: "bot", src: "finlandiatalo.fi/finlandia-cafewine", text: "On! <b>Finlandia Cafe&Wine</b> Töölönlahden rannalla: arkisin lounas 14,90 €, lauantaisin brunssi 31 €, brunssiin kannattaa varata pöytä ennakkoon. Konsertti-iltoina kahvila on auki esityksen alkuun saakka.", fields: [2] },
        { who: "user", text: "Onko pysäköinti talolla ilmainen?" },
        { who: "bot", scope: true, text: "Sitä en löydä aineistostani, enkä arvaile. Tarkan tiedon saat talon myynnistä tai saapumisohjeista. En koskaan hae tietoa rajatun sisältöni ulkopuolelta." },
        { who: "bot", phase: "SALES", text: "Ehdotan kokonaisuutta: <b>brunssi → Rajaton Joulu → ennakkotarjoilut Piazzassa</b>. Ja jos tämä on lahja, Finlandia-talon lahjakortti käy kaikkiin talon palveluihin.", conversions: true },
        { who: "user", text: "Hyvä vinkki, laitetaas tuo kokonaisuus kuntoon!" },
        { who: "bot", text: "Hienoa! Ohjasin sinut <b>Tikettiin, Bistron varaukseen ja brunssivaraukseen</b>, nautinnollista konsertti-iltaa!" },
      ],
      en: [
        { who: "user", text: "Anything on the programme around Christmas? I'm thinking a concert, and a nice dinner first." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/tapahtumat", text: "Lovely plan! In December, for example, there's <b>Rajaton Joulu on 12 Dec</b> and <b>Waltteri Torikan Joulu on 16 Dec</b> in the Finlandia Hall. Before the concert you can dine at the atmospheric Finlandia Bistro.", fields: [0] },
        { who: "user", text: "Rajaton sounds good. How do tickets and dinner work?" },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi/tapahtuma/rajaton-joulu-2026", text: "<b>Tickets</b> via Tiketti. I'll take you straight to the right event. <b>Bistro</b> serves as an à la carte restaurant on event evenings, table booking via TableOnline. A lighter option: pre-ordered refreshments in the Piazza foyer, no queuing.", fields: [1] },
        { who: "user", text: "What if we arrive earlier in the day, is there a café?" },
        { who: "bot", src: "finlandiatalo.fi/finlandia-cafewine", text: "Yes! <b>Finlandia Cafe&Wine</b> by Töölönlahti bay: weekday lunch €14.90 and Saturday brunch €31. Booking ahead is recommended for brunch. On concert evenings the café stays open until the performance begins.", fields: [2] },
        { who: "user", text: "Is parking at the venue free?" },
        { who: "bot", scope: true, text: "I can't find that in my material, and I won't guess. You'll get the exact details from the venue's sales team or the arrival instructions. I never search beyond my scoped content." },
        { who: "bot", phase: "SALES", text: "May I suggest a package: <b>brunch → Rajaton Joulu → pre-ordered refreshments in the Piazza</b>. And if this is a gift, the Finlandia Hall gift card works across all the house's services.", conversions: true },
        { who: "user", text: "Great tip, let's put that together!" },
        { who: "bot", text: "Wonderful! I've guided you to <b>Tiketti, the Bistro booking and the brunch booking</b>. Enjoy your concert evening!" },
      ],
      sv: [
        { who: "user", text: "Finns det något på programmet inför julen? Jag tänkte konsert och en god middag först." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/tapahtumat", text: "Vilken härlig plan! I december bl.a. <b>Rajaton Joulu 12.12</b> och <b>Waltteri Torikan Joulu 16.12</b> i Finlandia-salen. Före konserten kan du äta middag på stämningsfulla Finlandia Bistro.", fields: [0] },
        { who: "user", text: "Rajaton låter bra. Hur funkar biljetter och middag?" },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi/tapahtuma/rajaton-joulu-2026", text: "<b>Biljetter</b> via Tiketti. Jag tar dig direkt till rätt evenemang. <b>Bistro</b> serverar à la carte på evenemangskvällar, bordsbokning via TableOnline. Ett lättare alternativ: förbeställda förfriskningar i foajén Piazza, ingen kö.", fields: [1] },
        { who: "user", text: "Och om vi kommer redan på dagen, finns det ett kafé?" },
        { who: "bot", src: "finlandiatalo.fi/finlandia-cafewine", text: "Ja! <b>Finlandia Cafe&Wine</b> vid Tölöviken: lunch på vardagar 14,90 €, lördagsbrunch 31 €, bordsbokning rekommenderas för brunch. På konsertkvällar har kaféet öppet tills föreställningen börjar.", fields: [2] },
        { who: "user", text: "Är parkeringen vid huset gratis?" },
        { who: "bot", scope: true, text: "Det hittar jag inte i mitt material, och jag gissar inte. Exakt information får du av husets säljavdelning eller ankomstanvisningarna. Jag söker aldrig utanför mitt avgränsade innehåll." },
        { who: "bot", phase: "SALES", text: "Får jag föreslå ett paket: <b>brunch → Rajaton Joulu → förbeställda förfriskningar i Piazza</b>. Och om det här är en present, Finlandia-husets presentkort gäller i alla husets tjänster.", conversions: true },
        { who: "user", text: "Bra tips, vi kör på det!" },
        { who: "bot", text: "Underbart! Jag har väglett dig till <b>Tiketti, Bistro-bokningen och brunchbokningen</b>. Njut av konsertkvällen!" },
      ],
    },
  },
};

/* ---------- dom ---------- */
const $ = (s) => document.querySelector(s);
const msgsEl = $("#msgs"), typingEl = $("#typing"), phaseEl = $("#phase");
const intentEl = $("#intent"), fieldsEl = $("#fields"), convTargetEl = $("#convTarget");
const garc = $("#garc"), gval = $("#gval"), scoreNote = $("#scorenote");
const convbox = $("#convbox"), convchips = $("#convchips");
const btnPlay = $("#btnPlay"), btnRestart = $("#btnRestart"), pbar = $("#pbar"), pcount = $("#pcount");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const ARC = 144.5;
let current = "org";
let lang = "fi";
let stepIdx = 0, playing = false, speed = 1, runId = 0;

const T = () => STR[lang];
const script = () => PROFILES[current].script[lang];

/* ---------- static UI strings ---------- */
function applyLang() {
  const t = T();
  $("#kicker").textContent = t.kicker;
  $("#heroTitle").textContent = t.heroTitle;
  $("#heroText").textContent = t.heroText;
  $("#panel1h").textContent = t.panel1;
  $("#panel2h").textContent = t.panel2;
  $("#dtConv").textContent = t.conv;
  $("#dtIntent").textContent = t.intentLabel;
  $("#convLabel").textContent = t.convLabel;
  $("#scopeText").textContent = t.scope;
  $("#chead1").textContent = t.chead1;
  $("#chead2").textContent = t.chead2;
  $("#ctext").placeholder = t.placeholder;
  $("#csend").textContent = t.send;
  $("#belowH2").textContent = t.belowH2;
  $("#points").innerHTML = t.points.map(([b, p]) => `<div class="point"><b>${b}</b><p>${p}</p></div>`).join("");
  $("#srcs").innerHTML = t.srcs;
  btnRestart.textContent = t.restart;
  renderRoles();
}

/* ---------- role selector ---------- */
function renderRoles() {
  const rolesEl = $("#roles");
  rolesEl.innerHTML = "";
  Object.entries(PROFILES).forEach(([id, p]) => {
    const b = document.createElement("button");
    b.className = "role";
    b.dataset.id = id;
    b.setAttribute("aria-pressed", id === current ? "true" : "false");
    b.innerHTML = `<img src="${IMGS[p.img]}" alt=""><span><span class="n">${p.name[lang]}</span><span class="t" style="display:block">${p.tag[lang]}</span></span>`;
    b.addEventListener("click", () => selectProfile(id));
    rolesEl.appendChild(b);
  });
}

/* ---------- state panel ---------- */
function resetState() {
  const p = PROFILES[current];
  document.querySelectorAll(".fstep").forEach((s) => s.classList.remove("done", "now"));
  intentEl.textContent = "";
  convTargetEl.textContent = p.convTarget[lang];
  fieldsEl.innerHTML = p.fields.map(([k]) => `<dt>${k[lang]}</dt><dd data-k="${k.fi}"></dd>`).join("");
  garc.style.strokeDashoffset = ARC;
  gval.textContent = "–";
  scoreNote.textContent = T().scoreHint;
  convbox.hidden = !p.conversions;
  if (p.conversions) {
    convchips.innerHTML = p.conversions.map((c) => `<span class="chip">${c[lang]}</span>`).join("");
  }
  phaseEl.textContent = T().ready;
}

function setPhase(phase) {
  const order = ["WELCOME", "EXPERT", "SALES"];
  const idx = order.indexOf(phase);
  document.querySelectorAll(".fstep").forEach((s) => {
    const i = order.indexOf(s.dataset.f);
    s.classList.toggle("done", i < idx);
    s.classList.toggle("now", i === idx);
  });
  phaseEl.textContent = phase.charAt(0) + phase.slice(1).toLowerCase();
}

function fillFields(idxs) {
  const p = PROFILES[current];
  idxs.forEach((i) => {
    const [k, v] = p.fields[i];
    const dd = fieldsEl.querySelector(`dd[data-k="${CSS.escape(k.fi)}"]`);
    if (dd) { dd.textContent = v[lang]; }
  });
}

function showScore() {
  const p = PROFILES[current];
  scoreNote.innerHTML = `<b>${p.convTarget[lang]}</b>. ${p.scoreNote[lang]}`;
  if (p.score == null) {
    gval.textContent = "";
    garc.style.strokeDashoffset = ARC;
    convchips.querySelectorAll(".chip").forEach((c, i) =>
      setTimeout(() => c.classList.add("on"), reduced ? 0 : i * 300)
    );
    return;
  }
  garc.style.strokeDashoffset = ARC * (1 - p.score / 100);
  const t0 = performance.now(), dur = reduced ? 1 : 1200;
  const tick = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    gval.textContent = Math.round(p.score * k);
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- chat rendering ---------- */
const SRC_ICON = `<svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function addMsg(who, html, src) {
  $("#msgEmpty")?.remove();
  const el = document.createElement("div");
  el.className = `msg ${who}`;
  el.innerHTML = html + (src ? `<span class="src">${SRC_ICON}${src}</span>` : "");
  msgsEl.appendChild(el);
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function addNote(text) {
  $("#msgEmpty")?.remove();
  const el = document.createElement("div");
  el.className = "msg note";
  el.innerHTML = text;
  msgsEl.appendChild(el);
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function clearChat() {
  msgsEl.innerHTML = "";
  typingEl.classList.remove("show");
}

function updateProgress() {
  const total = script().length;
  pbar.style.width = `${(stepIdx / total) * 100}%`;
  pcount.textContent = stepIdx ? `${stepIdx} / ${total}` : "";
}

const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? Math.min(ms, 120) : ms / speed));
const readTime = (t) => Math.min(3800, Math.max(1100, 500 + t.length * 14));

function flashScope() {
  const bar = document.querySelector(".scopebar");
  bar.classList.remove("flash");
  void bar.offsetWidth; // restart animation
  bar.classList.add("flash");
}

/* ---------- playback ---------- */
async function play(run) {
  const steps = script();
  while (stepIdx < steps.length) {
    if (!playing || run !== runId) return;
    const step = steps[stepIdx];

    if (step.who === "sys") {
      if (step.intent) intentEl.textContent = PROFILES[current].intent[lang];
      if (step.phase) setPhase(step.phase);
      if (step.fields) fillFields(step.fields);
      if (step.score) showScore();
    } else if (step.who === "note") {
      addNote(step.text);
      await wait(1400);
    } else if (step.who === "bot") {
      if (step.phase) setPhase(step.phase);
      typingEl.classList.add("show");
      msgsEl.scrollTop = msgsEl.scrollHeight;
      await wait(650);
      typingEl.classList.remove("show");
      if (!playing || run !== runId) return;
      addMsg("bot", step.text, step.src);
      if (step.scope) flashScope();
      if (step.fields) fillFields(step.fields);
      if (step.conversions) showScore();
      await wait(readTime(step.text));
    } else {
      addMsg("user", step.text);
      await wait(readTime(step.text));
    }
    stepIdx++;
    updateProgress();
  }
  playing = false;
  btnPlay.textContent = T().replay;
}

function startPlayback() {
  runId++;
  stepIdx = 0;
  playing = true;
  clearChat();
  resetState();
  updateProgress();
  btnPlay.textContent = T().pause;
  play(runId);
}

function selectProfile(id, autoplay = true) {
  current = id;
  document.querySelectorAll(".role").forEach((r) =>
    r.setAttribute("aria-pressed", r.dataset.id === id ? "true" : "false")
  );
  if (autoplay) startPlayback();
  else { runId++; playing = false; stepIdx = 0; clearChat(); resetState(); updateProgress(); btnPlay.textContent = T().play; }
}

btnPlay.addEventListener("click", () => {
  if (stepIdx >= script().length) { startPlayback(); return; }
  if (stepIdx === 0) { startPlayback(); return; }
  playing = !playing;
  btnPlay.textContent = playing ? T().pause : T().resume;
  if (playing) play(++runId); else runId++;
});

btnRestart.addEventListener("click", () => startPlayback());

document.querySelectorAll(".speed button").forEach((b) =>
  b.addEventListener("click", () => {
    speed = Number(b.dataset.speed);
    document.querySelectorAll(".speed button").forEach((x) =>
      x.setAttribute("aria-pressed", x === b ? "true" : "false")
    );
  })
);

/* ---------- language toggle ---------- */
document.querySelectorAll(".lang button").forEach((b) =>
  b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang;
    document.querySelectorAll(".lang button").forEach((x) =>
      x.setAttribute("aria-pressed", x === b ? "true" : "false")
    );
    document.documentElement.lang = lang;
    applyLang();
    selectProfile(current); // käynnistä nykyinen profiili uudella kielellä
  })
);

/* ---------- free-form input (demo note) ---------- */
$("#cform").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#ctext");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  addMsg("user", text.replace(/</g, "&lt;"));
  typingEl.classList.add("show");
  setTimeout(() => {
    typingEl.classList.remove("show");
    addMsg("bot", T().canned);
  }, reduced ? 100 : 800);
});

/* ---------- init ---------- */
applyLang();
selectProfile("org", false);
msgsEl.innerHTML = `<div class="msgEmpty" id="msgEmpty">${T().autostart}</div>`;
setTimeout(() => { if (stepIdx === 0) startPlayback(); }, reduced ? 100 : 900);
