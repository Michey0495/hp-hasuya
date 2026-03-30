import Header from "./components/Header";
import Hero from "./components/Hero";
import Concept from "./components/Concept";
import Menu from "./components/Menu";
import ShopInfo from "./components/ShopInfo";
import PhoneCTA from "./components/PhoneCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Concept />
        <Menu />
        <ShopInfo />
        <PhoneCTA />
      </main>
      <Footer />
    </>
  );
}
