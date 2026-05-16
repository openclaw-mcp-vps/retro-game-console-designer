import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Retro Game Console Designer",
  description: "Visual drag-drop retro console hardware designer for indie developers and hardware hobbyists."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c779580d-d666-47bd-a7d2-7e90bdbed4ed"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
