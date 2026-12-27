import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import { SiteProvider } from "@/components/SiteProvider";
import { colorways, cssVars } from "@/lib/colorways";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Pranav Deshmukh | Full-stack & GenAI developer",
  description:
    "Portfolio of Pranav Deshmukh, a full-stack developer building microservices, payment systems and AI products like PatchGuard, an autonomous code reviewer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable}`} style={cssVars(colorways[0])}>
      <body>
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
