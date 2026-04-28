'use client';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConciergeChat from "@/components/ConciergeChat";
import "./globals.css";

export const metadata = {
  title: "Luminara Hotel & Spa | Luxury Accommodation",
  description: "Experience the pinnacle of luxury and hospitality. Five-star amenities, fine dining, and breathtaking views.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ConciergeChat />
      </body>
    </html>
  );
}
