import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Pokémon Forest Dashboard",
  description: "Educational demo with animations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="min-h-screen">
        <Navbar />
        <main className="min-h-[calc(100vh-80px)] p-4 md:p-6 bg-forest-900">
          {children}
        </main>
      </body>
    </html>
  );
}