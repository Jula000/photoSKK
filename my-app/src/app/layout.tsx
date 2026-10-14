import "./globals.css";
import { Edu_NSW_ACT_Cursive, Manrope } from "next/font/google";
import localFont from "next/font/local";

const edu = Edu_NSW_ACT_Cursive({
  variable: "--font-edu",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "400", "700"],
  display: "swap",
});

const lEngineer = localFont({
  src: "../fonts/LEngineer-Regular.ttf",
  variable: "--font-lengineer",
  display: "swap",
});

const Geist = localFont({
  src: "../fonts/Geist-VariableFont_wght.ttf",
  variable: "--font-geist",
  display: "swap",
});

const Logo = localFont({
  src: "../fonts/A DAY WITHOUT SUN.otf",
  variable: "--font-logo",
  display: "swap",
});

export const metadata = {
  title: "Kate Kruhlyak Portfolio",
  description: "Professional photographer portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${edu.variable} ${manrope.variable} ${lEngineer.variable} ${Geist.variable} ${Logo.variable}`}
    >
      <body className="font-lengineer bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
