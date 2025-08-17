import Hero from "../components/Hero/Hero";
import Features from "../components/Features/Features";
import Testimonials from "../components/Testimonials/Testimonials";
import Benefits from "../components/Benefits/Benefits";
import Audience from "../components/Audience/Audience";
import About from "../components/About/About";
import FAQ from "../components/Faq/FAQ";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <>
    <Navbar />
    <div className="pt-20"> {/* space for fixed navbar */}
      <Hero />
      <Features />
      <Testimonials />
      <Benefits />
      <Audience />
      <About />
      <FAQ />
    </div>
    <Footer />
    </>
  );
};

export default Home;
