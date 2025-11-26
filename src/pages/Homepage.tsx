import Header from "../components/Header";
import Hero from "../components/Hero";
import AboutUs from "../components/AboutUs";
import Products from "../components/Products";
import News from "../components/News";
import ContactUs from "../components/ContactUs";

export default function Homepage() {
  return (
    <div>
      <Header />
      <Hero />
      <AboutUs />
      <Products />
      <News />
      <ContactUs />
    </div>
  );
}