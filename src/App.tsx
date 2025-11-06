import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { OurWork } from './components/OurWork';
import { Events } from './components/Events';
import { GetInvolved } from './components/GetInvolved';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <OurWork />
        <Events />
        <GetInvolved />
      </main>
      <Footer />
    </div>
  );
}
