import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
export const metadata: Metadata = { title: "SovereignPay — Global Multi-Rail Checkout & Treasury OS", description: "Zero-freeze global checkout & double-entry treasury across North America, Europe, LATAM, APAC, MENA & all 5 regions of Africa." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<ClerkProvider><html lang="en"><body>{children}</body></html></ClerkProvider>);
}
