/** Short comparison articles. Each opens with a lead an answer engine can quote whole. */
export type Article = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  lead: string;
  sections: { heading: string; body: string }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "react-vs-react-native",
    title: "React vs React Native: what is the difference?",
    description:
      "React builds web interfaces in the browser. React Native uses the same ideas to build iOS and Android apps. Here is what carries over and what does not.",
    updated: "12 December 2026",
    lead: "React is a JavaScript library for building web interfaces. React Native uses the same component model to build iOS and Android apps, but it renders native views instead of HTML. You write both in JavaScript or TypeScript, so a React developer can pick up React Native quickly.",
    sections: [
      {
        heading: "What they share",
        body: "Components, props, state and hooks work the same way in both. If you can build a screen in React, you can reason about one in React Native. Business logic, API clients and validation code can often be shared between a web app and a mobile app.",
      },
      {
        heading: "What is different",
        body: "React renders to the DOM, so you write div, span and CSS. React Native renders native views, so you write View, Text and Pressable, and styles are JavaScript objects. Navigation, gestures, permissions and the camera all come from native modules, not the browser.",
      },
      {
        heading: "Which one do you need",
        body: "For a website or web app, React is the usual choice, often with a framework such as Next.js. For an app in the App Store and Google Play from one codebase, React Native is one good option, usually on Expo. Many products need both, and that is where sharing TypeScript between them pays off.",
      },
    ],
  },
  {
    slug: "react-native-vs-flutter",
    title: "React Native vs Flutter for a new app",
    description:
      "React Native or Flutter? How they differ in language, rendering and hiring, and when each one is the better pick for a new mobile app.",
    updated: "12 December 2026",
    lead: "Both React Native and Flutter build iOS and Android apps from one codebase. React Native uses TypeScript and native views, and builds on the React ecosystem. Flutter uses Dart and draws its own interface. If your team already writes React for the web, React Native lets it share skills and code with the website.",
    sections: [
      {
        heading: "Language and ecosystem",
        body: "React Native is written in JavaScript or TypeScript, the same language as most web teams. Flutter is written in Dart, which is a smaller world, and Google maintains it. Pick the language your team can already work in.",
      },
      {
        heading: "How the interface is drawn",
        body: "React Native maps your components to the platform's own views, so buttons and lists behave like the rest of the phone. Flutter draws every pixel itself, which gives you full control of the look, and the same result on every device.",
      },
      {
        heading: "When Flutter is the better pick",
        body: "If your team already writes Dart, or the app is built around custom graphics and animation, Flutter is a good choice. I would not argue a team out of it.",
      },
      {
        heading: "When I pick React Native",
        body: "When the product also has a website in React, when the team writes TypeScript, or when you want one language across web, mobile and backend. That is how I build my own products.",
      },
    ],
  },
];

export const articlePath = (slug: string) => `/blog/${slug}`;
