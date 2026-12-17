
import type { Metadata } from "next";
import NavLink from "@/components/nav-link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MatchPoint",
    template: "%s | MatchPoint",
  },
  description: "Follow league teams, fixtures and results.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="nav-container" aria-label="Main navigation">
            <div className="brand">
              <NavLink href="/">MatchPoint</NavLink>
            </div>

            <div className="nav-links">
              <NavLink href="/">Home</NavLink>
              <NavLink href="/league">League</NavLink>
              <NavLink href="/teams">Teams</NavLink>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
