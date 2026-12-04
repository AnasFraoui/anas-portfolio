import type { ReactNode } from "react";

/** Layout minimal pour la racine « / », qui redirige vers la bonne langue. */
export default function RootRedirectLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body style={{ background: "#0b1322" }}>{children}</body>
    </html>
  );
}
