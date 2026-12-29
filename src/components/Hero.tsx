import { useState, useEffect, useCallback } from "react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const heroSlides = [
  {
    id: 1,
    title: "Welcome to a Home Beyond Excellence.",
    subtitle: "Crafted for reliability, built for tomorrow.",
    description: "Up to 50%* off | Cashback up to ₹15000*",
    image: "/lovable-uploads/venus-hero-banner.webp",
    btnText: "Shop Now",
    btnLink: "/brand/voltas",
  },
  {
    id: 2,
    title: "Built for Clarity, Speed & Performance.",
    subtitle: "Launching Premium AC Series!",
    description: "Starting at ₹24999* | No Cost EMI on Select Products",
    image: "/lovable-uploads/c542376e-7363-4d8d-9340-b22c64e94789.webp",
    btnText: "Explore",
    btnLink: "/brand/lg",
  },
  {
    id: 3,
    title: "Smart Cooling. Smarter Living.",
    subtitle: "AI-Powered Efficiency",
    description: "Free Installation | Extended Warranty",
    image: "/lovable-uploads/1873a8be-c9ed-4348-a7bc-ea7b325b29d3.webp",
    btnText: "View Collection",
    btnLink: "/brand/daikin",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      window.requestIdleCallback(() => {
        heroSlides.slice(1).forEach((s) => {
          const img = new Image();
          img.src = s.image;
        });
      });
    }

    const interval = setInterval(nextSlide, 10000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  const slide = heroSlides[currentSlide];

  return (
    <section
      className="relative w-full overflow-hidden sm:h-screen sm:min-h-[580px] sm:max-h-[820px]"
      aria-label="Featured promotions"
    >
      {/* Image area: 16:9 stacked on mobile, full-bleed background on sm+ */}
      <div className="relative w-full aspect-[16/9] sm:aspect-auto sm:absolute sm:inset-0 sm:h-full bg-slate-900">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover object-center transition-opacity duration-500"
          loading="eager"
          decoding={currentSlide === 0 ? "sync" : "async"}
          {...({ fetchpriority: currentSlide === 0 ? "high" : "auto" } as Record<string, string>)}
          width="996"
          height="664"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/lovable-uploads/c542376e-7363-4d8d-9340-b22c64e94789.webp";
          }}
        />

        {/* Mobile prev/next arrows */}
        <button
          type="button"
          onClick={prevSlide}
          className="sm:hidden absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-black/45 text-white rounded-full p-2 transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="sm:hidden absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-black/45 text-white rounded-full p-2 transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Content panel: dark panel below image on mobile, gradient overlay on sm+ */}
      <div className="bg-gray-900 px-4 py-5 text-white sm:bg-transparent sm:bg-gradient-to-r sm:from-black/75 sm:via-black/45 sm:to-transparent sm:absolute sm:inset-0 sm:z-10 sm:flex sm:items-center sm:p-0">
        <div className="sm:container sm:mx-auto sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-amber-300 sm:text-white/90 font-semibold sm:font-medium text-sm sm:text-lg tracking-wider block mb-1 sm:mb-2">
              {slide.subtitle}
            </span>
            <h2 className="text-xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-snug sm:leading-tight mb-2 sm:mb-4">
              {slide.title}
            </h2>
            <p className="text-sm sm:text-xl text-white/85 sm:text-white/90 mb-4 sm:mb-8">
              {slide.description}
            </p>

            <Button
              asChild
              size="lg"
              className="bg-red-600 hover:bg-red-700 rounded-full px-6 sm:px-8 text-base sm:text-lg font-medium mb-5 sm:mb-0"
            >
              <Link to={slide.btnLink}>{slide.btnText}</Link>
            </Button>

            <div className="flex items-center gap-5 sm:gap-6 pt-3 sm:pt-0 sm:mt-12 border-t border-white/10 sm:border-t-0">
              <div className="flex items-center gap-2">
                <span className="bg-white/15 sm:bg-white/20 p-1.5 sm:p-2 rounded-full">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M19.5 20.5C19.5 21.3284 18.8284 22 18 22C17.1716 22 16.5 21.3284 16.5 20.5C16.5 19.6716 17.1716 19 18 19C18.8284 19 19.5 19.6716 19.5 20.5Z" fill="white" />
                    <path d="M9.5 20.5C9.5 21.3284 8.82843 22 8 22C7.17157 22 6.5 21.3284 6.5 20.5C6.5 19.6716 7.17157 19 8 19C8.82843 19 9.5 19.6716 9.5 20.5Z" fill="white" />
                    <path d="M5 2H19.25C19.6642 2 20 2.33579 20 2.75V14.25C20 14.6642 19.6642 15 19.25 15H5M9 15L3 15L3 8.5M3 6L3 4.5C3 4.22386 3.22386 4 3.5 4H5M7 8.5H11M9 11.5H13M5 8.5V11.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm font-medium">Free Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-white/15 sm:bg-white/20 p-1.5 sm:p-2 rounded-full">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M9 14L11 16L15.5 11.5M7.2 20H16.8C17.9201 20 18.4802 20 18.908 19.782C19.2843 19.5903 19.5903 19.2843 19.782 18.908C20 18.4802 20 17.9201 20 16.8V7.2C20 6.0799 20 5.51984 19.782 5.09202C19.5903 4.71569 19.2843 4.40973 18.908 4.21799C18.4802 4 17.9201 4 16.8 4H7.2C6.0799 4 5.51984 4 5.09202 4.21799C4.71569 4.40973 4.40973 4.71569 4.21799 5.09202C4 5.51984 4 6.0799 4 7.2V16.8C4 17.9201 4 18.4802 4.21799 18.908C4.40973 19.2843 4.71569 19.5903 5.09202 19.782C5.51984 20 6.0799 20 7.2 20Z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm font-medium">
                  No Cost EMI* <span className="hidden sm:inline">On Select Products</span>
                </span>
              </div>
            </div>

            {/* Mobile slide indicators */}
            <div className="flex sm:hidden justify-center gap-2 pt-4">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentSlide === index ? "w-8 bg-red-600" : "w-2 bg-white/30"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Desktop prev/next arrows & indicators */}
      <button
        type="button"
        onClick={prevSlide}
        className="hidden sm:flex items-center justify-center absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/35 hover:bg-black/55 text-white rounded-full p-3 transition-all duration-200 h-12 w-12"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="hidden sm:flex items-center justify-center absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/35 hover:bg-black/55 text-white rounded-full p-3 transition-all duration-200 h-12 w-12"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 space-x-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              currentSlide === index ? "w-8 bg-red-600" : "w-2 bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
