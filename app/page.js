import AdminSidebar from "../components/store/AdminSidebar";
import Features from "../components/store/Features.jsx";
import Header from "../components/store/Header.jsx";
import Hero from "../components/store/Hero";
import FeaturedProducts from "../components/store/FeaturedProducts.jsx";
import Categories from "../components/store/Categories";
import Footer from "../components/store/Footer.jsx";
import BackToTop from "../components/store/BackToTop";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features/>
      <Categories />
      <FeaturedProducts/>
      <Footer/>
      <BackToTop />
    </main>
  );
}