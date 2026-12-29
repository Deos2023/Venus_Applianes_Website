import { useEffect } from "react";
import { Link } from "react-router-dom";
import GeyserSelectionLayout from "@/components/geysers/GeyserSelectionLayout";
import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  GEYSER_BRANDS_META,
  TOTAL_GEYSER_MODELS,
  brandToSlug,
} from "@/lib/geyser-metadata";
import { ArrowRight, SlidersHorizontal } from "lucide-react";

const GeyserBrandSelectionPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <GeyserSelectionLayout
      title="Select Water Geyser Brand in Kolkata"
      description="Step 1: Choose your preferred authorized water heater company — AO Smith, Venus, or Crompton."
      currentStep={0}
      showBackButton={false}
    >
      <SEO
        title="Water Geysers in Kolkata | AO Smith, Venus & Crompton Brand Selector"
        description="Select your preferred water geyser brand (AO Smith, Venus, Crompton), geyser type, BEE star rating, and tank capacity (3L to 35L) at Venus Appliances Kolkata."
        canonical="/geysers"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {GEYSER_BRANDS_META.map((brand) => (
          <Link
            key={brand.id}
            to={`/geysers/${brandToSlug(brand.id)}`}
            className="block w-full group"
          >
            <Card
              className={`transition-all duration-300 overflow-hidden h-full border-2 hover:shadow-xl hover-lift ${brand.accentClass}`}
            >
              <div className="flex flex-col items-center justify-between p-6 h-full text-center">
                <div className="mb-4 flex items-center justify-center h-28 w-full bg-gray-50/70 rounded-xl border border-gray-100 p-4">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} Water Geyser Dealer Kolkata`}
                    width="180"
                    height="56"
                    loading="eager"
                    decoding="async"
                    className="max-h-14 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-2 ${brand.badgeClass}`}
                >
                  {brand.modelCount} Models • {brand.capacityRange}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  {brand.name}
                </h2>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">
                  {brand.tagline}
                </p>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md mb-4">
                  {brand.warrantyHighlight}
                </span>
                <div className="mt-auto text-sm font-bold text-blue-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                  Select {brand.name} <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button asChild variant="outline" size="lg" className="rounded-full">
          <Link to="/appliances?category=geyser" className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            Browse All {TOTAL_GEYSER_MODELS} Water Geysers With Full Filters
          </Link>
        </Button>
      </div>
    </GeyserSelectionLayout>
  );
};

export default GeyserBrandSelectionPage;
