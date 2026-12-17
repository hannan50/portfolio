import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: "Syed Hannan Shah — Frontend Engineer & Web Developer",
  description:
    "Portfolio of Syed Hannan Shah, a Frontend Engineer and Web Developer from Karachi, Pakistan. React, JavaScript, Tailwind CSS, React Native and automation-driven web solutions.",
  keywords: [
    "Syed Hannan Shah",
    "Frontend Engineer",
    "React Developer",
    "Web Developer",
    "Tailwind CSS",
    "Project Manager",
    "Karachi",
    "Portfolio",
  ],
  authors: [{ name: "Syed Hannan Shah" }],
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg`,
  },
  openGraph: {
    title: "Syed Hannan Shah — Frontend Engineer & Web Developer",
    description:
      "I build clean, responsive, production-ready web interfaces with React, JavaScript and Tailwind CSS.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
