import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Gallery from './components/Gallery.jsx';
import Services from './components/Services.jsx';
import Barbers from './components/Barbers.jsx';
import FAQ from './components/FAQ.jsx';
import Contacts from './components/Contacts.jsx';
import Footer from './components/Footer.jsx';
import MobileBookBar from './components/MobileBookBar.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Gallery />
        <Services />
        <Barbers />
        <FAQ />
        <Contacts />
      </main>
      <Footer />
      <MobileBookBar />
    </>
  );
}
