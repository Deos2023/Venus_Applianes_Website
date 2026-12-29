import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

const deals = [
  {
    id: 1,
    title: "Unlock Premium Cooling",
    description: "Up to 50%* off | Cashback up to ₹7500*",
    image: "/lovable-uploads/voltas/CAS-363V-CZ2MM/2.webp",
    bgColor: "bg-gradient-to-r from-gray-900 to-gray-800",
    link: "/brand/voltas",
  },
  {
    id: 2,
    title: "AI Powered Efficiency",
    description: "Up to 44%* off | Cashback up to 10%*",
    image: "/lovable-uploads/daikin/FTL35UV16/2.webp",
    bgColor: "bg-gradient-to-r from-blue-900 to-blue-800",
    link: "/brand/daikin",
  },
  {
    id: 3,
    title: "Superior Cooling Technology",
    description: "Up to 40%* off | No Cost EMI Available",
    image: "/lovable-uploads/hitachi/B318PCAIBA/2.webp",
    bgColor: "bg-gradient-to-r from-indigo-900 to-indigo-800",
    link: "/brand/hitachi",
  },
];

const FeaturedDeals = () => {
  return (
    <section className="relative py-20 flex items-center bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 overflow-hidden">
      {/* Decorative Glass Circles */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-blue-300/25 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-blue-400/20 rounded-full blur-2xl z-0 pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Featured Offers</h2>
          <p className="mt-2 text-gray-700 max-w-2xl mx-auto font-medium">
            Discover our exclusive deals on premium air conditioning solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className={`${deal.bgColor} rounded-lg overflow-hidden shadow-xl relative transition-transform duration-300 hover:scale-[1.03] hover:shadow-2xl`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none" />
              <img
                src={deal.image}
                alt={deal.title}
                loading="lazy"
                decoding="async"
                width="320"
                height="240"
                className="w-full h-60 object-contain pt-8"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/lovable-uploads/lg/US-Q18KWXE/1.webp";
                }}
              />
              <div className="p-6 relative z-20 text-white">
                <h3 className="text-2xl font-bold mb-2">{deal.title}</h3>
                <p className="mb-4">{deal.description}</p>
                <Button
                  asChild
                  className="bg-white text-gray-900 hover:bg-gray-100 group transition-transform active:scale-95"
                >
                  <Link
                    to={deal.link}
                    onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" })}
                  >
                    Buy Now
                    <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDeals;
