import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Autopublisher — Auto-generate changelogs from GitHub",
  description: "Analyzes commit messages and PR descriptions to automatically generate and publish changelogs to GitHub releases, Slack, Discord, and email."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4ac2a200-b0cf-4935-b3ea-6d714b0743b0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
