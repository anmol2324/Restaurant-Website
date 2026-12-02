import { Inter } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/BookingContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AIChatbot from "@/components/AIChatbot"; // NEW IMPORT

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Gourmet Haven | Fine Dining",
  description: "Ultra-Premium Luxury Restaurant Hub with Virtual Queuing & AI Mood Pre-Ordering",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#050505] text-white antialiased flex flex-col min-h-screen overflow-x-hidden`}>
        <BookingProvider>
          <Navbar />
          <main className="flex-grow w-full relative">
            {children}
          </main>
          {/* FLOATING AI MOOD CONCIERGE ENGINE DROPPED HERE */}
          <AIChatbot />
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}