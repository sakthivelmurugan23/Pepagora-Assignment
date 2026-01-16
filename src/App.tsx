import "./App.css";
import FooterBottom from "./assets/svg/FooterBottom";
import ContactForm from "./components/ContactForm";
import ContactInfo from "./components/ContactInfo";
import CTASection from "./components/ctaSection/CtaSection";
import Footer from "./components/footer/Footer";
import Header from "./components/Header";
import Navbar from "./components/navbar/Navbar";

function App() {
  return (
    <div>
      <Navbar />
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <ContactInfo />
        <ContactForm />
      </div>
      <CTASection />
      <Footer />
      <FooterBottom />
    </div>
  );
}

export default App;
