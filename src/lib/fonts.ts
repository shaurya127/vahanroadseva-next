import { JetBrains_Mono, Noto_Sans_Devanagari, Noto_Sans_Gujarati, Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], weight: "variable", display: "swap", variable: "--font-jakarta" });
const gujarati = Noto_Sans_Gujarati({ subsets: ["gujarati"], weight: "variable", display: "swap", variable: "--font-gujarati" });
const devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], weight: "variable", display: "swap", variable: "--font-devanagari", preload: false });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "600"], display: "swap", variable: "--font-mono" });

export const fontVars = [jakarta.variable, gujarati.variable, devanagari.variable, mono.variable].join(" ");
