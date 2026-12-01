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
    formTitle: "Vastaanota interaktiivinen kohde-esite",
    formEmail: "Sähköposti",
    formPhone: "Puhelinnumero",
    formSend: "Lähetä esite minulle",
    formSent: "Esite lähetetty",
    placeholder: "Kokeile kirjoittaa viesti…",
    canned: "Kiitos viestistä! Tämä sivu on <b>käsikirjoitettu demo</b>. Paina <b>▶ Toista demo</b> nähdäksesi valmiin asiakaspolun valitsemallasi profiililla.",
    belowH2: "Miten Cloop erottuu asiakaspalveluun tarkoitetuista chateista",
    points: [
      ["Opetettu tyyli, rajattu sisältö", "Cloopin keskustelutyyli opetetaan asiakkaan brändille, ja se säilyy kaikissa tilanteissa. Agentti vastaa vain ja aina opetetulla tavalla, sivuston omasta tietopohjasta. Ei keksittyjä vastauksia eikä puhetta aiheen vierestä."],
      ["Rehellisyys on maineenhallintaa", "Jos vastausta ei löydy, agentti sanoo sen suoraan eikä keksi vastausta. Se ei milloinkaan hae tietoa rajatun sisällön ulkopuolelta, ja ihminen ottaa kopin aina tarvittaessa. Arvokas brändi pysyy turvassa."],
      ["Aikomuksen tunnistus", "Ensimmäisestä viestistä agentti tunnistaa, onko kyseessä tapahtumajärjestäjä, kokousasiakas vai yleisö, ja valitsee vastaustyylin ja polun sen mukaan."],
      ["Profiilikohtainen konversio", "Järjestäjä ohjataan tarjouspyyntöön korkealla lead score -arvolla, konferenssin järjestäjä saa virtuaalikierroksen ja interaktiivisen kohde-esitteen sekä myyntiedustajan yhteydenoton, ja yksityisasiakas ohjataan ulkoisiin palveluihin kuormittamatta myyntiä."],
    ],
    srcs: `Demon sisältö perustuu sivuston julkiseen materiaaliin:
      <a href="https://www.finlandiatalo.fi/jarjesta-tapahtuma/" target="_blank" rel="noopener">Järjestä tapahtuma</a>
      <a href="https://www.finlandiatalo.fi/kokoustilat/" target="_blank" rel="noopener">Kokoustilat</a>
      <a href="https://www.finlandiatalo.fi/tapahtumat/" target="_blank" rel="noopener">Tulevat tapahtumat</a>
      <a href="https://www.finlandiatalo.fi/ravintolat/" target="_blank" rel="noopener">Ravintolapalvelut</a>
      <a href="https://www.finlandiatalo.fi/unesco/" target="_blank" rel="noopener">Unesco-maailmanperintö</a>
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
    formTitle: "Receive the interactive venue brochure",
    formEmail: "Email",
    formPhone: "Phone number",
    formSend: "Send me the brochure",
    formSent: "Brochure sent",
    placeholder: "Try typing a message…",
    canned: "Thanks for your message! This page is a <b>scripted demo</b>. Press <b>▶ Play demo</b> to see a ready customer journey with the selected profile.",
    belowH2: "How Cloop stands out from customer service chat tools",
    points: [
      ["Trained style, scoped content", "Cloop's conversation style is trained for the client's brand and holds in every situation. The agent always answers in its trained manner, from the site's own knowledge base, with no hallucinations and no off-topic drifting."],
      ["Honesty is reputation management", "When an answer can't be found, the agent says so instead of inventing one. It never searches beyond the scoped content, and a human takes over whenever needed. A premium brand stays safe."],
      ["Intent recognition", "From the first message the assistant recognises an event organiser, a meeting booker or a public visitor, and picks the answer style and path accordingly."],
      ["Profile-specific conversion", "The organiser is guided to a request for proposal with a high lead score, the conference organiser gets a virtual tour, an interactive venue brochure and a call from sales, and visitors are guided to external services without burdening the sales team."],
    ],
    srcs: `Demo content is based on the site's public material:
      <a href="https://www.finlandiatalo.fi/jarjesta-tapahtuma/" target="_blank" rel="noopener">Organise an event</a>
      <a href="https://www.finlandiatalo.fi/kokoustilat/" target="_blank" rel="noopener">Meeting rooms</a>
      <a href="https://www.finlandiatalo.fi/tapahtumat/" target="_blank" rel="noopener">Upcoming events</a>
      <a href="https://www.finlandiatalo.fi/ravintolat/" target="_blank" rel="noopener">Restaurants</a>
      <a href="https://www.finlandiatalo.fi/unesco/" target="_blank" rel="noopener">UNESCO World Heritage</a>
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
    formTitle: "Ta emot den interaktiva lokalbroschyren",
    formEmail: "E-post",
    formPhone: "Telefonnummer",
    formSend: "Skicka broschyren till mig",
    formSent: "Broschyren skickad",
    placeholder: "Prova att skriva ett meddelande…",
    canned: "Tack för ditt meddelande! Det här är en <b>skriptad demo</b>. Tryck på <b>▶ Spela demo</b> för att se en färdig kundresa med vald profil.",
    belowH2: "Hur Cloop skiljer sig från chattar för kundservice",
    points: [
      ["Inlärd stil, avgränsat innehåll", "Cloops samtalsstil tränas för kundens varumärke och håller i alla lägen. Agenten svarar alltid på det inlärda sättet, utifrån webbplatsens egen kunskapsbas, utan hallucinationer och utan sidospår."],
      ["Ärlighet är rykteshantering", "När svaret inte finns säger agenten det rakt ut istället för att hitta på. Den söker aldrig utanför det avgränsade innehållet, och en människa tar över när det behövs. Ett premiumvarumärke förblir tryggat."],
      ["Avsiktsklassificering", "Redan från första meddelandet känner assistenten igen om det är en evenemangsarrangör, en mötesbokare eller en besökare, och väljer svarsstil och väg därefter."],
      ["Profilspecifik konvertering", "Arrangören leds till en offertförfrågan med hög lead score, kongressarrangören får en virtuell rundtur, en interaktiv lokalbroschyr och ett samtal från säljteamet, och besökaren leds till externa tjänster utan onödiga leads."],
    ],
    srcs: `Demots innehåll bygger på webbplatsens offentliga material:
      <a href="https://www.finlandiatalo.fi/jarjesta-tapahtuma/" target="_blank" rel="noopener">Arrangera evenemang</a>
      <a href="https://www.finlandiatalo.fi/kokoustilat/" target="_blank" rel="noopener">Möteslokaler</a>
      <a href="https://www.finlandiatalo.fi/tapahtumat/" target="_blank" rel="noopener">Kommande evenemang</a>
      <a href="https://www.finlandiatalo.fi/ravintolat/" target="_blank" rel="noopener">Restauranger</a>
      <a href="https://www.finlandiatalo.fi/unesco/" target="_blank" rel="noopener">Unescos världsarv</a>
      Bilder: finlandiatalo.fi. Lead score-värdena är exempelvärden för demon.`,
  },
};

const PROFILES = {
  org: {
    n: 1, img: "jarjesta", score: 92,
    name: { fi: "Yritystapahtuman tai konsertin järjestäjä", en: "Corporate event or concert organiser", sv: "Arrangör av företagsevent eller konsert" },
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
    n: 2, img: "manty", score: 95,
    name: { fi: "Kansainvälisen konferenssin järjestäjä", en: "International conference organiser", sv: "Internationell kongressarrangör" },
    tag: { fi: "B2B, kongressi ja esite", en: "B2B, congress and brochure", sv: "B2B, kongress och broschyr" },
    intent: { fi: "konferenssin järjestäjä, B2B, kuuma liidi", en: "conference organiser, B2B, hot lead", sv: "kongressarrangör, B2B, het lead" },
    convTarget: { fi: "Interaktiivinen esite + myynnin yhteydenotto", en: "Interactive brochure + call from sales", sv: "Interaktiv broschyr + säljsamtal" },
    demoContact: { email: "anna.jensen@nordicconf.com", phone: "+358 40 123 4567" },
    formFields: [4, 5],
    /* Lomake keskustelun kielellä: FI-tilassa konferenssikeskustelu käydään englanniksi */
    formLang: { fi: "en", en: "en", sv: "sv" },
    scoreNote: {
      fi: "Erittäin korkea pistemäärä: kansainvälinen kongressi, 800 delegaattia, yhteystiedot tallennettu. Kauppa tehdään Finlandia-talon edustajan kanssa.",
      en: "Very high score: international congress, 800 delegates, contact details captured. The deal is closed with a Finlandia Hall representative.",
      sv: "Mycket hög score: internationell kongress, 800 delegater, kontaktuppgifterna sparade. Affären sluts med Finlandia-husets representant.",
    },
    fields: [
      [{ fi: "Tilaisuus", en: "Occasion", sv: "Tillfälle" }, { fi: "kansainvälinen konferenssi", en: "international conference", sv: "internationell kongress" }],
      [{ fi: "Henkilömäärä", en: "Delegates", sv: "Antal delegater" }, { fi: "~800", en: "~800", sv: "~800" }],
      [{ fi: "Tilatoive", en: "Space wish", sv: "Lokalönskemål" }, { fi: "Finlandia-sali, 1 700 paikkaa", en: "Finlandia Hall, 1,700 seats", sv: "Finlandia-salen, 1 700 platser" }],
      [{ fi: "Aikataulu", en: "Timeline", sv: "Tidplan" }, { fi: "2028", en: "2028", sv: "2028" }],
      [{ fi: "Sähköposti", en: "Email", sv: "E-post" }, { fi: "anna.jensen@nordicconf.com", en: "anna.jensen@nordicconf.com", sv: "anna.jensen@nordicconf.com" }],
      [{ fi: "Puhelin", en: "Phone", sv: "Telefon" }, { fi: "+358 40 123 4567", en: "+358 40 123 4567", sv: "+358 40 123 4567" }],
    ],
    /* Konferenssiasiakkaan keskustelu englanniksi myös FI-tilassa (kansainvälinen kontakti) */
    script: {
      fi: [
        { who: "note", text: "Kansainvälinen asiakas kirjoittaa englanniksi, agentti vaihtaa kieltä saumattomasti." },
        { who: "user", text: "We're bringing our international conference to Helsinki in 2028, around 800 delegates." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/unesco", text: "An excellent choice. Finlandia Hall is part of the Aalto Works series on the UNESCO World Heritage List, and the Finlandia Hall seats up to 1,700 congress guests in the heart of the city.", fields: [0, 1, 2, 3] },
        { who: "user", text: "Can we explore the venue beforehand?" },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi, 360° virtuaalikierros", text: "Certainly. Explore Finlandia Hall, Veranda and Piazza right away on our <a href=\"https://www.finlandiatalo.fi/en/planning-an-event/finlandia-hall-premises/\" target=\"_blank\" rel=\"noopener\">360° virtual tour</a>." },
        { who: "bot", phase: "SALES", text: "Congresses of this scale are tailored personally with our congress team. Leave your email and phone number below: you'll receive our interactive venue brochure at once, and our sales representative will call you within one business day." },
        { who: "form" },
        { who: "sys", score: true },
        { who: "bot", text: "Thank you! The interactive brochure is on its way to <b>anna.jensen@nordicconf.com</b>. Our congress team will call you shortly. Welcome to Helsinki!" },
      ],
      en: [
        { who: "user", text: "We're bringing our international conference to Helsinki in 2028, around 800 delegates." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/unesco", text: "An excellent choice. Finlandia Hall is part of the Aalto Works series on the UNESCO World Heritage List, and the Finlandia Hall seats up to 1,700 congress guests in the heart of the city.", fields: [0, 1, 2, 3] },
        { who: "user", text: "Can we explore the venue beforehand?" },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi, 360° virtual tour", text: "Certainly. Explore Finlandia Hall, Veranda and Piazza right away on our <a href=\"https://www.finlandiatalo.fi/en/planning-an-event/finlandia-hall-premises/\" target=\"_blank\" rel=\"noopener\">360° virtual tour</a>." },
        { who: "bot", phase: "SALES", text: "Congresses of this scale are tailored personally with our congress team. Leave your email and phone number below: you'll receive our interactive venue brochure at once, and our sales representative will call you within one business day." },
        { who: "form" },
        { who: "sys", score: true },
        { who: "bot", text: "Thank you! The interactive brochure is on its way to <b>anna.jensen@nordicconf.com</b>. Our congress team will call you shortly. Welcome to Helsinki!" },
      ],
      sv: [
        { who: "user", text: "Vi tar vår internationella kongress till Helsingfors 2028, cirka 800 delegater." },
        { who: "sys", intent: true, phase: "WELCOME" },
        { who: "bot", phase: "WELCOME", src: "finlandiatalo.fi/unesco", text: "Ett utmärkt val. Finlandia-huset ingår i Aalto Works-serien på Unescos världsarvslista, och Finlandia-salen rymmer upp till 1 700 kongressgäster i centrala Helsingfors.", fields: [0, 1, 2, 3] },
        { who: "user", text: "Kan vi se lokalerna i förväg?" },
        { who: "bot", phase: "EXPERT", src: "finlandiatalo.fi, 360° virtuell rundtur", text: "Absolut. Utforska Finlandia-salen, Veranda och Piazza direkt på vår <a href=\"https://www.finlandiatalo.fi/en/planning-an-event/finlandia-hall-premises/\" target=\"_blank\" rel=\"noopener\">360° virtuella rundtur</a>." },
        { who: "bot", phase: "SALES", text: "Kongresser i den här skalan skräddarsys personligen med vårt kongressteam. Lämna din e-postadress och ditt telefonnummer nedan: du får vår interaktiva lokalbroschyr direkt, och vår säljrepresentant ringer dig inom en arbetsdag." },
        { who: "form" },
        { who: "sys", score: true },
        { who: "bot", text: "Tack! Den interaktiva broschyren är på väg till <b>anna.jensen@nordicconf.com</b>. Vårt kongressteam ringer dig inom kort. Välkommen till Helsingfors!" },
      ],
    },
  },
  b2c: {
    n: 3, img: "bistro", score: null,
    name: { fi: "Tapahtuman tai ravintolan yksityisasiakas", en: "Event or restaurant guest", sv: "Privatgäst på evenemang eller restaurang" },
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

/* ---------- lead form (conference profile) ---------- */
function addLeadForm() {
  const p = PROFILES[current];
  const flang = p.formLang?.[lang] ?? lang;
  const t = STR[flang];
  $("#msgEmpty")?.remove();
  const f = document.createElement("form");
  f.className = "msg leadform";
  f.dataset.formlang = flang;
  f.innerHTML = `
    <div class="lf-title">${t.formTitle}</div>
    <label>${t.formEmail}<input type="email" name="email" autocomplete="email"></label>
    <label>${t.formPhone}<input type="tel" name="phone" autocomplete="tel"></label>
    <button type="submit">${t.formSend}</button>`;
  f.addEventListener("submit", (e) => { e.preventDefault(); submitLeadForm(f); });
  msgsEl.appendChild(f);
  msgsEl.scrollTop = msgsEl.scrollHeight;
  return f;
}

function submitLeadForm(f) {
  if (f.classList.contains("sent")) return;
  const p = PROFILES[current];
  fillFields(p.formFields);
  const email = f.email.value.trim(), phone = f.phone.value.trim();
  if (email || phone) {
    const dds = fieldsEl.querySelectorAll("dd");
    if (email && dds[p.formFields[0]]) dds[p.formFields[0]].textContent = email;
    if (phone && dds[p.formFields[1]]) dds[p.formFields[1]].textContent = phone;
  }
  f.classList.add("sent");
  f.querySelector("button").textContent = "✓ " + STR[f.dataset.formlang ?? lang].formSent;
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

async function typeInto(input, value, run) {
  for (const ch of value) {
    if (!playing || run !== runId) return;
    input.value += ch;
    await wait(42);
  }
}

async function runLeadForm(run) {
  const p = PROFILES[current];
  const f = addLeadForm();
  await wait(1500);
  if (!playing || run !== runId || f.classList.contains("sent")) return;
  await typeInto(f.email, p.demoContact.email, run);
  await wait(400);
  if (!playing || run !== runId || f.classList.contains("sent")) return;
  await typeInto(f.phone, p.demoContact.phone, run);
  await wait(650);
  if (!playing || run !== runId || f.classList.contains("sent")) return;
  submitLeadForm(f);
  await wait(1100);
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
      if (!playing || run !== runId) return;
    } else if (step.who === "form") {
      await runLeadForm(run);
      if (!playing || run !== runId) return;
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
      if (!playing || run !== runId) return;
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
setTimeout(() => { if (stepIdx === 0 && !playing) startPlayback(); }, reduced ? 100 : 900);
