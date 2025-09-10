import "./cssReset.css";
import "@/components/Header";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`antialiased overflow-x-hidden bg-[black]`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
