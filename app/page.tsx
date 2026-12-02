import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import { MapPin, Phone, Mail } from "lucide-react";
import MenuSectionWrapper from "@/components/MenuSectionWrapper";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-[#050505] border-t border-zinc-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h4 className="text-amber-500 font-mono text-sm tracking-widest uppercase mb-2">✨ Premium Selections</h4>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Most Popular Items</h2>
          </div>

          {/* Dynamic Layout Split */}
          <MenuSectionWrapper />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h4 className="text-red-500 font-bold tracking-wider uppercase mb-2">Contact Us</h4>
            <h2 className="text-4xl font-black">Get In Touch</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <MapPin className="text-red-500 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <p className="text-gray-400">123 Culinary Street, New Delhi, India 110001</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <Mail className="text-red-500 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-400">hello@gourmethaven.in</p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700">
              <Phone className="text-red-500 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Call Us</h3>
              <p className="text-gray-400">+91 98765 43210</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}