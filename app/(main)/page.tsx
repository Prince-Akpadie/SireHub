export const dynamic = 'force-dynamic'

import NavBar from "./components/Navbar";
import Hero from "./components/Hero";
import Banner from "./components/Banner";
import About from "./components/About";
import PortfolioServer from "./components/PortfolioServer";
import WhatsAppbtn from "./components/WhatsAppbtn";
import Corevalues from "./components/Corevalues";
import TestimonialsServer from "./components/TestimonialsServer";
import Myprocess from "./components/Myprocess";
import Contact from "./components/Contact";
import Services from "./components/Services";
import FAQ from "./components/Faq";
import BlogServer from "./components/BlogServer"; // <-- The correct import

export default function Home() {
  return (
    <main>
      <Hero />
      <Banner />
      <Services />
      <PortfolioServer />
      <TestimonialsServer />
      <Myprocess />
      
      {/* Render the Blog using the Server Component */}
      <BlogServer /> 
      
      <FAQ />
    </main>
  );
}
