import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ChevronRight,
  ArrowRight,
  Flame,
  Snowflake,
  Sparkles,
} from "lucide-react";
import { acTypes } from "@/lib/ac-metadata";
import {
  GEYSER_BRANDS_META,
  TOTAL_GEYSER_MODELS,
  brandToSlug,
} from "@/lib/geyser-metadata";

const ACSelectionGuide = () => {
  const [activeCategory, setActiveCategory] = useState<"ac" | "geyser">("ac");

  return (
    <section className="relative flex items-center py-16 md:py-20 overflow-hidden bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100">
      {/* Decorative Glass Circles */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-blue-300/25 rounded-full blur-3xl z-0 pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-orange-300/20 rounded-full blur-2xl z-0 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-600/10 text-blue-900 border border-blue-400/30 text-xs sm:text-sm font-bold mb-3 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" /> Guided Selection Guide
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-900 via-blue-700 to-indigo-900 drop-shadow-sm">
            Find Your Perfect Air Conditioner &amp; Water Geyser
          </h2>
          <p className="text-gray-800 max-w-2xl mx-auto font-medium text-xs sm:text-sm md:text-base leading-relaxed">
            Our step-by-step selection guide helps you find the ideal cooling or water heating system for your Kolkata home, office, or commercial premises.
          </p>
        </div>

        {/* Primary Category Switcher: Air Conditioners vs Water Geysers */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-white/90 border border-blue-100 shadow-lg gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory("ac")}
              className={`px-5 sm:px-7 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeCategory === "ac"
                  ? "bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-md shadow-blue-700/30 scale-[1.02]"
                  : "text-gray-700 hover:text-blue-700 hover:bg-blue-50/60"
              }`}
            >
              <Snowflake className="h-4 w-4" /> Air Conditioners (ACs)
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory("geyser")}
              className={`px-5 sm:px-7 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                activeCategory === "geyser"
                  ? "bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md shadow-orange-600/30 scale-[1.02]"
                  : "text-gray-700 hover:text-orange-700 hover:bg-orange-50/60"
              }`}
            >
              <Flame className="h-4 w-4" /> Water Geysers
              <span
                className={`hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-black ${
                  activeCategory === "geyser"
                    ? "bg-white/20 text-white"
                    : "bg-orange-100 text-orange-800"
                }`}
              >
                {TOTAL_GEYSER_MODELS} Models
              </span>
            </button>
          </div>
        </div>

        {/* View Switch */}
        {activeCategory === "ac" ? (
          <div className="animate-fade-in">
            {/* Steps Indicator for AC */}
            <div className="max-w-4xl mx-auto mb-10">
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 items-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center text-lg font-bold mb-2 shadow-lg border border-white/40">
                    1
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-center text-blue-950">
                    AC Type
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center">
                  <ChevronRight className="text-blue-400" />
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/80 text-blue-900 flex items-center justify-center text-lg font-bold mb-2 shadow border border-blue-200">
                    2
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-center text-gray-700">
                    Brand &amp; Star
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center">
                  <ChevronRight className="text-blue-400" />
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/80 text-blue-900 flex items-center justify-center text-lg font-bold mb-2 shadow border border-blue-200">
                    3
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-center text-gray-700">
                    Tonnage &amp; Price
                  </p>
                </div>
              </div>
            </div>

            {/* AC Types Grid */}
            <div className="mb-10">
              <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center text-blue-950 drop-shadow-sm">
                Select Your Appliance Type
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
                {acTypes.map((type) => {
                  const isGeyser = type.id === "geyser";
                  const targetLink = isGeyser
                    ? "#geysers-catalog"
                    : `/select-brand/${type.id}`;

                  return (
                    <div key={type.id} className="h-full">
                      {isGeyser ? (
                        <button
                          type="button"
                          onClick={() => setActiveCategory("geyser")}
                          className="cursor-pointer h-full w-full text-left"
                        >
                          <Card className="bg-gradient-to-b from-orange-50/90 via-white to-amber-50/90 border-2 border-orange-300 hover:border-orange-500 hover:shadow-2xl hover:-translate-y-1.5 p-4 sm:p-5 h-full flex flex-col items-center justify-between rounded-2xl transition-all duration-300 group">
                            <div className="h-28 sm:h-32 mb-3 flex items-center justify-center w-full">
                              <img
                                src={type.image}
                                alt="Venus Water Geyser in Kolkata"
                                loading="lazy"
                                decoding="async"
                                width="120"
                                height="100"
                                className="max-h-24 sm:max-h-28 w-auto object-contain drop-shadow-md group-hover:scale-110 transition-transform"
                              />
                            </div>
                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-800 mb-1">
                              Heating
                            </span>
                            <h4 className="text-center font-bold text-xs sm:text-sm text-gray-900 group-hover:text-orange-700 transition-colors">
                              {type.name}
                            </h4>
                            <p className="text-[10px] text-gray-500 mt-1 text-center font-medium">
                              3L to 35L Instant &amp; Storage
                            </p>
                          </Card>
                        </button>
                      ) : (
                        <Link to={targetLink} className="h-full block">
                          <Card className="bg-white/90 border border-blue-100 hover:border-blue-400 hover:shadow-2xl hover:-translate-y-1.5 p-4 sm:p-5 h-full flex flex-col items-center justify-between rounded-2xl transition-all duration-300 group">
                            <div className="h-28 sm:h-32 mb-3 flex items-center justify-center w-full">
                              <img
                                src={type.image}
                                alt={`${type.name} dealer in Kolkata`}
                                loading="lazy"
                                decoding="async"
                                width="120"
                                height="100"
                                className="max-h-24 sm:max-h-28 w-auto object-contain drop-shadow-md group-hover:scale-110 transition-transform"
                                onError={(e) => {
                                  const target = e.target as HTMLImageElement;
                                  target.src =
                                    "/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.webp";
                                }}
                              />
                            </div>
                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800 mb-1">
                              Cooling
                            </span>
                            <h4 className="text-center font-bold text-xs sm:text-sm text-gray-900 group-hover:text-blue-700 transition-colors">
                              {type.name}
                            </h4>
                            <p className="text-[10px] text-gray-500 mt-1 text-center font-medium">
                              1T, 1.5T, 2T Inverter
                            </p>
                          </Card>
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-8">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white shadow-xl rounded-full px-8 py-5 text-sm sm:text-base font-bold border border-white/30"
              >
                <Link to="/select-type" className="flex items-center gap-2">
                  Start Full AC Selection Process
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <div id="geysers-catalog" className="animate-fade-in">
            {/* Steps Indicator for Water Geysers: Brand -> Type -> Star & Capacity -> Products */}
            <div className="max-w-4xl mx-auto mb-10">
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2 md:gap-4 items-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center text-lg font-bold mb-2 shadow-lg border border-white/40">
                    1
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-center text-orange-950">
                    Brand Logo
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center">
                  <ChevronRight className="text-orange-400" />
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 text-orange-900 flex items-center justify-center text-lg font-bold mb-2 shadow border border-orange-200">
                    2
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-center text-gray-700">
                    Type &amp; Star
                  </p>
                </div>
                <div className="hidden md:flex items-center justify-center">
                  <ChevronRight className="text-orange-400" />
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 text-orange-900 flex items-center justify-center text-lg font-bold mb-2 shadow border border-orange-200">
                    3
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-center text-gray-700">
                    Capacity &amp; Price
                  </p>
                </div>
              </div>
            </div>

            {/* Step 1: Select Company Brand Logo */}
            <div className="mb-10">
              <h3 className="text-xl sm:text-2xl font-bold mb-6 text-center text-orange-950 drop-shadow-sm">
                1. Select Water Geyser Brand
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
                {GEYSER_BRANDS_META.map((brand) => (
                  <Link
                    key={brand.id}
                    to={`/geysers/${brandToSlug(brand.id)}`}
                    className="block h-full"
                  >
                    <Card
                      className={`bg-white/95 border-2 ${brand.accentClass} hover:shadow-2xl hover:-translate-y-1.5 p-6 h-full flex flex-col items-center text-center rounded-2xl transition-all duration-300 group`}
                    >
                      <div className="bg-gray-50/80 rounded-xl border border-gray-100 p-4 h-24 w-full flex items-center justify-center mb-4">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} Water Geyser Kolkata`}
                          loading="lazy"
                          decoding="async"
                          width="170"
                          height="52"
                          className="max-h-14 w-auto object-contain group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-2 ${brand.badgeClass}`}
                      >
                        {brand.modelCount} Models • {brand.capacityRange}
                      </span>
                      <h4 className="font-bold text-base text-gray-900 mb-1">
                        {brand.name}
                      </h4>
                      <p className="text-xs text-gray-600 leading-snug mb-3">
                        {brand.tagline}
                      </p>
                      <span className="mt-auto text-xs font-bold text-orange-700 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                        Select Type &amp; Star <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-xl rounded-full px-8 py-5 text-sm sm:text-base font-bold"
              >
                <Link to="/geysers" className="flex items-center gap-2">
                  Start Full Water Geyser Selection
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-white/90 border-orange-300 text-orange-800 hover:bg-orange-50 rounded-full px-7 py-5 text-sm font-bold"
              >
                <Link to="/appliances?category=geyser">
                  Browse All {TOTAL_GEYSER_MODELS} Models
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ACSelectionGuide;
