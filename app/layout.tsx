/*
 * File: app/layout.tsx
 * Name: Tejanpreet Singh Dherdi
 * Date: December 1, 2026
 * Description: Root layout that wraps every page in the application.
 * Input: It receives the content of the current page as the children prop.
 * Processing: It sets the page title and description through the metadata export and
 * loads the global Tailwind styles. It builds the html and body tags with a flex column
 * so the footer stays at the bottom of short pages.
 * Output: It displays the Navbar at the top, the current page in the middle and the
 * Footer at the bottom.
 */

import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "FullStack Web Application",
  description: "CPRG 306 Assignment 3",
};

const RootLayout = ({ children }: {children: React.ReactNode}) => {
  return (
    <html lang="en">
      <body className="bg-slate-100 min-h-screen flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}

export default RootLayout;
