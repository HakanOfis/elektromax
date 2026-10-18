import Layout from "@/components/Layout";
import { useContactLinks, useI18n } from "@/lib/i18n";

// Ondernemingsnummer (KBO) invullen zodra bekend, bv. "BE 0123.456.789"; leeg = niet tonen.
const KBO = "";
const UPDATED = "18 oktober 2026";

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="font-heading text-xl font-extrabold text-navy sm:text-2xl">{title}</h2>
      <div className="space-y-3 leading-relaxed text-foreground/80">{children}</div>
    </section>
  );
}

// Privacyverklaring (NL). Vereist o.a. voor Meta-leadformulieren.
export default function Privacy() {
  const { content } = useI18n();
  const links = useContactLinks();
  const { phone, email } = content.contact;

  return (
    <Layout
      title="Privacyverklaring | Elektromax"
      description="Hoe Elektromax omgaat met je persoonsgegevens: welke gegevens we verzamelen, waarom, hoe lang en welke rechten je hebt."
    >
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="blueprint absolute inset-0" aria-hidden="true" />
        <div className="container-x relative py-16 sm:py-20">
          <h1 className="font-heading text-4xl font-black sm:text-5xl">Privacyverklaring</h1>
          <p className="mt-3 text-white/65">Laatst bijgewerkt: {UPDATED}</p>
        </div>
      </section>

      <div className="container-x max-w-3xl space-y-10 py-16 sm:py-20">
        <Section title="1. Wie zijn wij?">
          <p>
            Elektromax is een elektricien in Antwerpen en omgeving. Wij zijn verantwoordelijk voor de verwerking van je
            persoonsgegevens zoals beschreven in deze verklaring.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Naam: {content.name}</li>
            {KBO && <li>Ondernemingsnummer: {KBO}</li>}
            <li>
              E-mail: <a href={links.mail} className="font-semibold text-navy underline">{email}</a>
            </li>
            <li>
              Telefoon: <a href={links.tel} className="font-semibold text-navy underline">{phone}</a>
            </li>
            <li>Website: www.maxelektro.be</li>
          </ul>
        </Section>

        <Section title="2. Welke gegevens verzamelen we?">
          <p>We verzamelen alleen de gegevens die je zelf aan ons geeft wanneer je contact opneemt of een offerte aanvraagt:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>naam, telefoonnummer en e-mailadres;</li>
            <li>postcode of adres van de werf;</li>
            <li>informatie over je aanvraag, bv. het soort werk, of je eigenaar of huurder bent en wanneer het klaar moet zijn;</li>
            <li>foto's of andere informatie die je zelf meestuurt.</li>
          </ul>
          <p>Je kan ons bereiken via:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>het contactformulier op deze website</strong>: dat opent je eigen e-mailprogramma of WhatsApp. De website
              zelf bewaart je bericht niet;
            </li>
            <li><strong>telefoon, e-mail of WhatsApp</strong>;</li>
            <li>
              <strong>een aanvraagformulier op Facebook of Instagram</strong> (Meta-leadformulier) wanneer je op een
              advertentie van Elektromax reageert. Meta bezorgt ons dan de gegevens die je in dat formulier invult.
            </li>
          </ul>
        </Section>

        <Section title="3. Waarom gebruiken we je gegevens?">
          <ul className="list-disc space-y-1 pl-5">
            <li>om je terug te bellen of te mailen over je vraag;</li>
            <li>om een offerte op te maken en het werk te plannen en uit te voeren;</li>
            <li>voor facturatie en onze boekhouding.</li>
          </ul>
          <p>
            We doen dit omdat het nodig is om op je aanvraag in te gaan en een overeenkomst met je te sluiten of uit te
            voeren (art. 6.1.b AVG/GDPR), en om te voldoen aan wettelijke verplichtingen zoals de boekhoudwetgeving
            (art. 6.1.c AVG/GDPR). We sturen je geen reclame zonder je toestemming en we verkopen je gegevens nooit.
          </p>
        </Section>

        <Section title="4. Met wie delen we je gegevens?">
          <p>Alleen met partijen die nodig zijn om je aanvraag te behandelen:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>onze e-mail- en telefoondiensten en WhatsApp, waarmee we met je communiceren;</li>
            <li>Meta (Facebook/Instagram), als je via een leadformulier een aanvraag doet;</li>
            <li>onze boekhouder, voor facturen;</li>
            <li>overheidsdiensten, als de wet dat verplicht.</li>
          </ul>
          <p>
            Sommige van deze diensten (zoals Meta en Google) kunnen gegevens buiten de Europese Unie verwerken. Zij doen
            dat op basis van de garanties die de AVG/GDPR voorziet, zoals het EU-VS-gegevensprivacykader of
            standaardcontractbepalingen.
          </p>
        </Section>

        <Section title="5. Hoe lang bewaren we je gegevens?">
          <ul className="list-disc space-y-1 pl-5">
            <li>Aanvragen die niet tot een opdracht leiden: maximaal 2 jaar.</li>
            <li>Gegevens van klanten en facturen: 7 jaar, zoals de Belgische boekhoudwetgeving vereist.</li>
          </ul>
        </Section>

        <Section title="6. Cookies en externe diensten op deze website">
          <p>
            Deze website gebruikt geen analyse- of advertentiecookies. We bewaren alleen in je browser welke taal je
            kiest en of je de offertemelding al gezien hebt; die gegevens verlaten je toestel niet.
          </p>
          <p>
            Op de contactpagina staat een kaart van Google Maps. Google kan daarbij gegevens zoals je IP-adres verwerken
            volgens zijn eigen privacybeleid. De website wordt gehost via GitHub Pages, dat technische gegevens (zoals je
            IP-adres) kan registreren om de website veilig te laten werken.
          </p>
        </Section>

        <Section title="7. Jouw rechten">
          <p>
            Je hebt het recht om je gegevens in te kijken, te laten verbeteren of te laten verwijderen, de verwerking te
            laten beperken, je gegevens over te dragen en bezwaar te maken tegen de verwerking. Stuur hiervoor een e-mail
            naar <a href={links.mail} className="font-semibold text-navy underline">{email}</a>. We antwoorden binnen één
            maand.
          </p>
          <p>
            Ben je niet tevreden over hoe we met je gegevens omgaan? Dan kan je een klacht indienen bij de
            Gegevensbeschermingsautoriteit (GBA), Drukpersstraat 35, 1000 Brussel,{" "}
            <a
              href="https://www.gegevensbeschermingsautoriteit.be"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline"
            >
              www.gegevensbeschermingsautoriteit.be
            </a>
            .
          </p>
        </Section>

        <Section title="8. Wijzigingen">
          <p>
            We kunnen deze privacyverklaring aanpassen. De datum bovenaan toont wanneer ze het laatst werd bijgewerkt.
          </p>
        </Section>
      </div>
    </Layout>
  );
}
