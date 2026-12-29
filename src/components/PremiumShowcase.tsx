import { Card, CardContent } from "./ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const showcaseItems = [
  {
    id: 1,
    title: "Superior Cooling Technology",
    description: "Experience the perfect temperature in any weather condition with our advanced cooling systems.",
    imageSrc: "/lovable-uploads/bpl/V243PBYG/2.webp",
    bgColor: "from-blue-500/10 to-cyan-500/10",
    link: "/gallery",
  },
  {
    id: 2,
    title: "Elegant Design",
    description: "Premium aesthetics that complement your interior decor while providing exceptional functionality.",
    imageSrc: "/lovable-uploads/lg/US-Q18KWXE/4.webp",
    bgColor: "from-purple-500/10 to-blue-500/10",
    link: "/brand/lg",
  },
  {
    id: 3,
    title: "Energy Efficient",
    description: "Reduce your electricity bills with our energy-efficient air conditioning solutions.",
    imageSrc: "/lovable-uploads/mitsubishi/mitsubishi_elec/AGZ13VF/3.webp",
    bgColor: "from-green-500/10 to-emerald-500/10",
    link: "/brand/mitsubishi-electric",
  },
];

const features = [
  { icon: "⚡", title: "Energy Saving", description: "Up to 60% energy savings with inverter technology" },
  { icon: "🌡️", title: "Rapid Cooling", description: "Powerful cooling performance for instant comfort" },
  { icon: "🛡️", title: "Air Purification", description: "Multi-stage filtration for cleaner, healthier air" },
  { icon: "🔊", title: "Ultra Quiet", description: "Whisper quiet operation as low as 19dB" },
];

const PremiumShowcase = () => {
  return (
    <section className="section-padding relative text-white bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950">
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold drop-shadow-lg mb-4">
            Premium Air Conditioning Solutions
          </h2>
          <p className="text-lg text-blue-100 max-w-3xl mx-auto font-medium leading-relaxed">
            Discover a new level of comfort with our innovative and stylish air conditioners designed for modern living
          </p>
        </div>

        <Carousel className="w-full max-w-6xl mx-auto mb-16">
          <CarouselContent>
            {showcaseItems.map((item) => (
              <CarouselItem key={item.id}>
                <div className="p-2">
                  <Card className="overflow-hidden border border-white/15 shadow-2xl bg-white/10 backdrop-blur-md">
                    <CardContent className="p-0">
                      <div className={`flex flex-col lg:flex-row h-full bg-gradient-to-br ${item.bgColor} rounded-2xl overflow-hidden min-h-[380px]`}>
                        <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                          <h3 className="text-2xl lg:text-3xl font-bold mb-6 text-white">{item.title}</h3>
                          <p className="text-blue-100 mb-8 text-lg leading-relaxed">{item.description}</p>

                          <Link
                            to={item.link}
                            className="inline-flex items-center text-blue-200 font-medium group hover:text-white transition-colors w-fit"
                          >
                            <span className="text-lg">Learn more</span>
                            <ChevronRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                        <div className="lg:w-1/2 h-64 lg:h-auto relative bg-white/90 flex items-center justify-center p-8">
                          <img
                            src={item.imageSrc}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            width="400"
                            height="300"
                            className="w-full h-full max-h-72 object-contain"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = "/lovable-uploads/bpl/V243PBYG/2.webp";
                            }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center mt-8">
            <CarouselPrevious className="relative -left-0 mx-3 bg-white/20 hover:bg-white/40 border-none text-white shadow-lg" />
            <CarouselNext className="relative -right-0 mx-3 bg-white/20 hover:bg-white/40 border-none text-white shadow-lg" />
          </div>
        </Carousel>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 group hover:scale-105"
            >
              <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-blue-100 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PremiumShowcase;
