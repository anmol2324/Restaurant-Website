import ReservationForm from "@/components/ReservationForm";

export const metadata = {
    title: "Book a Table | Gourmet Haven",
    description: "Reserve your table at Gourmet Haven for an unforgettable dining experience.",
};

export default function BookPage() {
    return (
        <div className="min-h-screen bg-gray-50 py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Reserve Your Table</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Join us for an exquisite culinary journey. Select your preferred date and time below.
                    </p>
                </div>

                <ReservationForm />
            </div>
        </div>
    );
}