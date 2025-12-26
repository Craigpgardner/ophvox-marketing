import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OphVox - AI-Powered Documentation for Ophthalmology",
  description: "Transform your ophthalmology practice with AI-powered voice transcription and automated SOAP note generation. Save hours of documentation time.",
  keywords: ["ophthalmology", "AI documentation", "SOAP notes", "medical transcription", "EHR integration"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
