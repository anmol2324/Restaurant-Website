import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
                    <Image
                        src="https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1000"
                        alt="Restaurant Interior"
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>
                <div>
                    <h4 className="text-red-600 font-bold tracking-wider uppercase mb-2">About Us</h4>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                        Welcome to <span className="text-red-600">Gourmet Haven</span>
                    </h2>
                    <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                        We bring the authentic flavors of India and the world directly to your plate. Our master chefs use only the freshest ingredients to craft dishes that celebrate tradition while embracing modern culinary artistry.
                    </p>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                            <CheckCircle2 className="text-green-600" size={20} /> 15+ Years Experience
                        </div>
                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                            <CheckCircle2 className="text-green-600" size={20} /> Master Chefs
                        </div>
                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                            <CheckCircle2 className="text-green-600" size={20} /> Premium Ingredients
                        </div>
                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                            <CheckCircle2 className="text-green-600" size={20} /> 24/7 Support
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}