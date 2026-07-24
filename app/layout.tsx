import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Maher Kolakji — Frontend Developer", template: "%s — Maher Kolakji" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
