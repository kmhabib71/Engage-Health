import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import Services from "./components/Services";
import EnCompass from "./components/EnCompass";
import RareCollective from "./components/RareCollective";
import TrackRecord from "./components/TrackRecord";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsBar />
      <Services />
      <EnCompass />
      <RareCollective />
      <TrackRecord />
      <Contact />
      <Footer />
    </main>
  );
}
