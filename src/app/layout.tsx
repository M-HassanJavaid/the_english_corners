import Navbar from "@/components/Navbar";
import "./globals.css";
import { Geom } from "next/font/google";
import Footer from "@/components/Footer";

const geom = Geom({ subsets: ["latin"], variable: "--font-geom" });


export default function RootLayout({ children, }: { children: React.ReactNode;}) {
  return (
    <html lang="en" className={geom.className}>
      <body className="bg-(--color-primary)">
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
