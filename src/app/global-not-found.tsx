import type { Metadata } from "next";
import "./globals.css";
import { NotFoundView } from "@/components/sections/NotFoundView";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

/** Page 404 globale (out/404.html), servie par l'hébergeur pour toute URL inconnue. */
export default function GlobalNotFound() {
  return (
    <html lang="fr" data-theme="dark">
      <body>
        <NotFoundView locale="fr" />
      </body>
    </html>
  );
}
