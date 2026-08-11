import SmoothScroll from "./components/SmoothScroll.jsx";
import Cursor from "./components/Cursor.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Work from "./components/Work.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <SmoothScroll>
      <Cursor />
      <Navbar />
      <main className="relative bg-ink-950">
        <Hero />
        <About />
        <Services />
        <Work />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
