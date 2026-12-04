import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Anas Lafraoui",
  robots: { index: false },
};

/**
 * Le site est statique : pas de middleware. On redirige vers /en/ si le
 * navigateur est en anglais, sinon vers /fr/. Sans JavaScript, la balise
 * meta refresh envoie vers /fr/.
 */
export default function RootPage() {
  const script = `try{var l=(navigator.language||"fr").slice(0,2);location.replace(l==="en"?"/en/":"/fr/")}catch(e){location.replace("/fr/")}`;
  return (
    <>
      <meta httpEquiv="refresh" content="1; url=/fr/" />
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <noscript>
        <a href="/fr/">Français</a> · <a href="/en/">English</a>
      </noscript>
    </>
  );
}
