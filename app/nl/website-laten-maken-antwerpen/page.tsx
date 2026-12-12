import { DutchService, serviceMetadata } from "../service";

const service = {
  path: "/nl/website-laten-maken-antwerpen",
  title: "Website laten maken in Antwerpen",
  description: "Ik ben Senne Bels, freelance developer in Antwerpen. Met React en TypeScript bouw ik websites en webapplicaties, van een adreszoeker tot een klantenportaal.",
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return (
    <DutchService service={service}>
      <h2>Wat wil je bezoeker meteen weten?</h2>
      <p>
        Bij <a href="/projects/stadiq">Stadiq</a> is dat vaak heel concreet. Kan ik morgen nog door mijn straat?
        Je vult een Antwerps adres in en ziet welke wegenwerken, afsluitingen en omleidingen er in de buurt zijn.
        Daarvoor breng ik gegevens van GIPOD en De Lijn samen.
      </p>
      <h2>Wanneer wordt een website een webapplicatie?</h2>
      <p>
        Voor een overzicht van je diensten met een contactformulier volstaat vaak een website.
        Als klanten later willen verderwerken aan een dossier, heb je ook een plek nodig waar ze hun gegevens terugvinden.
        In <a href="/projects/transita">Transita</a> begint dat met een korte vragenlijst. Daarna kan je de stappen van je gekozen visumtraject opvolgen.
      </p>
      <h2>Wat moet er in je eerste mail staan?</h2>
      <p>
        Vertel voor wie de site bedoeld is en welke taak die persoon moet kunnen afronden.
        Heb je al een site? Stuur de link mee en vertel waar bezoekers nu vastlopen.
        Voor een mobiele toepassing kan je ook lezen hoe je een <a href="/nl/app-laten-maken">app laat maken</a>.
      </p>
    </DutchService>
  );
}
