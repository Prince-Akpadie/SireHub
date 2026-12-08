import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppbtn from "./components/WhatsAppbtn";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <WhatsAppbtn />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}