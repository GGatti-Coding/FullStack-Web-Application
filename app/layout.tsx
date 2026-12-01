import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import footer from "../components/Footer";
import "./globals.css";

const metadata: Metadata = {
  title: "FullStack Web Application",
  description: "CPRG 306 Assignmet 3",
};

const RootLayout = ({ children }: {children: React.ReactNode}) => {
  return (
    <html lang="en">
      <body className="bg-slate-100 min-h-screen">
        <Navbar />
        {children}
        <footer/>
      </body>
    </html>
  );
}

export default RootLayout;
