import Hero from '../components/sections/Hero';
import Products from '../components/sections/Products';
import Plans from '../components/sections/Plans';
import Services from '../components/sections/Services';
import Courses from '../components/sections/Courses';
import About from '../components/sections/About';
import WhyChooseUs from '../components/sections/WhyChooseUs/WhyChooseUs';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact/Contact';
import Contributors from '../components/sections/Contributors';

export default function Home() {
  return (
    <>
      <Hero />
      <About/>
      <Products />
      <Plans />
      <Services />
      <Courses />
      <Contributors/>
      <Testimonials/>
      <WhyChooseUs/>
      <Contact/>
    </>
  );
}
