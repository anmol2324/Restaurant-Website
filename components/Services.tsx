import { Utensils, Headset, Clock, Truck } from "lucide-react";

export default function Services() {
  const services = [
    { icon: <Utensils size={40} />, title: "Master Chefs", desc: "Our culinary experts bring years of global experience to your table." },
    { icon: <Clock size={40} />, title: "Fast Delivery", desc: "Hot, fresh, and perfectly packaged food delivered right to your doorstep." },
    { icon: <Truck size={40} />, title: "Online Ordering", desc: "Seamlessly browse our menu and order via our platform in seconds." },
    { icon: <Headset size={40} />, title: "24/7 Service", desc: "We are always here to assist you with your reservations and orders." },
  ];

  return (
    <section id="service" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h4 className="text-red-600 font-bold tracking-wider uppercase mb-2">Our Services</h4>
          <h2 className="text-4xl font-black text-gray-900">Explore Our Offerings</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((srv, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group text-center">
              <div className="text-red-600 flex justify-center mb-6 transform group-hover:-translate-y-2 transition-transform duration-300">
                {srv.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{srv.title}</h3>
              <p className="text-gray-600 leading-relaxed">{srv.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
