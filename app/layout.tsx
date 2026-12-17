import type { Metadata } from "next";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./globals.css";
import Script from "next/script";
import { OJO_CLAVE } from "./ojo-clave";

export const metadata: Metadata = {
  title: "Informe de Rentabilidad",
  description: "Rentabilidad centralizada por marca y sede",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased">
        {children}
        {/* Ojito 👁 para ver la clave en todos los campos de contraseña. */}
        <Script id="ojo-clave" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: OJO_CLAVE }} />
      </body>
    </html>
  );
}
