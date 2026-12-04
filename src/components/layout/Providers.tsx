"use client";

import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";

/** Thème sombre par défaut, mémorisé dans le navigateur. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
