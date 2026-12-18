import { Bricolage_Grotesque, Figtree, Caveat } from "next/font/google";

// The Bridge pages share these three faces. Spread `bridgeFonts` into a className
// to expose them as the --font-bh-* variables bridge.css and resources.css expect.
export const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bh-display" });
export const body = Figtree({ subsets: ["latin"], variable: "--font-bh-body" });
export const hand = Caveat({ subsets: ["latin"], weight: "600", variable: "--font-bh-hand" });

export const bridgeFonts = `${display.variable} ${body.variable} ${hand.variable}`;
