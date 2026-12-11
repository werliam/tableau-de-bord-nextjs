import "./globals.css";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";


export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
