import { DutchService, serviceMetadata } from "../service";

const service = {
  path: "/nl/app-laten-maken",
  title: "App laten maken voor iOS en Android",
  description: "Ik ben Senne Bels, freelance React Native developer uit Antwerpen. Ik bouw mobiele apps met React Native, Expo en TypeScript en werk aan bestaande apps.",
};

export const metadata = serviceMetadata(service);

export default function Page() {
  return (
    <DutchService service={service}>
      <h2>Heb je een app nodig?</h2>
      <p>
        Wil je dat iemand via een link een afspraak kan maken? Dan is een <a href="/nl/website-laten-maken-antwerpen">mobiele website</a> vaak genoeg.
        Wil je dat de radio blijft spelen als je telefoon vergrendeld is of verbinding maakt met je auto?
        Dan worden de mogelijkheden van iOS en Android belangrijk.
      </p>
      <h2>Wat kan je delen tussen iPhone en Android?</h2>
      <p>
        Met React Native kan je de schermen en een groot deel van de logica voor beide platformen delen.
        Bij <a href="/work/tomorrowland">Tomorrowland</a> werken we vanuit één codebase.
        Ik werkte er aan de live radio, ook bij een slechte verbinding, en aan het systeem waarmee de redactie de festivalschermen invult.
      </p>
      <p>
        In mijn <a href="/blog/react-native-vs-flutter">Engelstalige vergelijking van React Native en Flutter</a> lees je meer over die keuze.
      </p>
      <h2>Hoe beschrijf je een eerste versie?</h2>
      <p>
        Kies één taak die iemand van begin tot eind moet kunnen uitvoeren. Bij <a href="/projects/korf">Korf</a> scan je bijvoorbeeld een kasticket
        en zie je waar dezelfde producten minder kosten. Welke taak wil jij makkelijker maken? Vermeld ook welke toestellen je gebruikers hebben.
      </p>
    </DutchService>
  );
}
