import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Brands from "@/components/Brands";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PageUtilities from "@/components/PageUtilities";

export default function Home() {
  return (
    <>
      {/* Dynamic Loader & Floating Actions */}
      <PageUtilities />

      {/* Sticky Glassmorphic Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* Cinematic intro */}
        <Hero />

        {/* Introduction & Quick Stats */}
        <About />

        {/* Showcase of Brands: Sellopal & Arjan */}
        <Brands />

        {/* Catalog Showcase with Specifications */}
        <Products />

        {/* Production lifecycle and timeline */}
        <Process />

        {/* Custom Icon benefits and features */}
        <WhyChooseUs />

        {/* Customer & Distributor feedbacks */}
        <Testimonials />

        {/* Inquiry, Details, & Headquarter map */}
        <Contact />
      </main>

      {/* Detailed Premium Footer */}
      <Footer />
    </>
  );
}
