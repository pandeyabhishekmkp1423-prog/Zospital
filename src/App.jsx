import Header from './components/Header';
import Hero from './components/Hero';
import Intro from './components/Intro';
import Features from './components/Features';
import Form from './components/Form';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Doctors from './components/Doctors';
import Insurance from './components/Insurance';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main>
        <Hero />
        <Intro />
        <Features />
        <Form />
        <About />
        <Services />
        <Testimonials />
        <Doctors />
        <Insurance />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
