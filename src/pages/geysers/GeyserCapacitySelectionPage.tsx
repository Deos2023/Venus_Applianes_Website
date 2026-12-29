import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import GeyserSelectionLayout from "@/components/geysers/GeyserSelectionLayout";
import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import {
  slugToBrand,
  slugToGeyserType,
  slugToStar,
  getGeyserTypeMeta,
  brandToSlug,
  starToSlug,
  capacityToSlug,
} from "@/lib/geyser-metadata";
import {
  getAvailableGeyserCapacities,
  countGeysersForSelection,
} from "@/lib/geyser-filters";
import { ArrowRight } from "lucide-react";

const getCapacityHint = (cap: string): string => {
  const litres = parseInt(cap, 10) || 0;
  if (litres <= 5) return "Kitchen sink, washbasin & quick instant hot water";
  if (litres <= 10) return "Compact bathroom, 1 person or solo quick shower";
  if (litres <= 15) return "Most popular for standard bathrooms & 2–3 member families";
  if (litres <= 25) return "Large bathrooms, bathtubs & 4+ member families";
  return "Heavy-duty multi-bathroom or high-volume storage";
};

const GeyserCapacitySelectionPage = () => {
  const {
    brand: brandSlug,
    type: typeSlug,
    star: starSlug,
  } = useParams<{
    brand: string;
    type: string;
    star: string;
  }>();
  const navigate = useNavigate();

  const brandName = slugToBrand(brandSlug);
  const geyserType = slugToGeyserType(typeSlug);
  const starRating = slugToStar(starSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!brandName) {
      navigate("/geysers", { replace: true });
      return;
    }
    if (!geyserType) {
      navigate(`/geysers/${brandToSlug(brandName)}`, { replace: true });
      return;
    }
    if (!starRating) {
      navigate(`/geysers/${brandToSlug(brandName)}/${geyserType}`, {
        replace: true,
      });
    }
  }, [brandName, geyserType, starRating, navigate]);

  if (!brandName || !geyserType || !starRating) return null;

  const canonicalBrandSlug = brandToSlug(brandName);
  const canonicalStarSlug = starToSlug(starRating);
  const typeMeta = getGeyserTypeMeta(geyserType);
  const availableCapacities = getAvailableGeyserCapacities(
    brandName,
    geyserType,
    starRating
  );

  return (
    <GeyserSelectionLayout
      title="Select Tank Capacity"
      description={`Step 4: Choose the tank capacity (in Litres) for your ${brandName} ${starRating} ${typeMeta?.shortName || geyserType} geyser.`}
      currentStep={3}
      backUrl={`/geysers/${canonicalBrandSlug}/${geyserType}`}
    >
      <SEO
        title={`${brandName} ${starRating} ${typeMeta?.shortName || geyserType} Geyser Capacity | Venus Appliances`}
        description={`Pick 3 LTR, 5 LTR, 6 LTR, 10 LTR, 15 LTR, 25 LTR, or 35 LTR capacity for ${brandName} ${typeMeta?.name || geyserType} geysers in Kolkata.`}
        canonical={`/geysers/${canonicalBrandSlug}/${geyserType}/${canonicalStarSlug}`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {availableCapacities.map((capacity) => {
          const count = countGeysersForSelection(
            brandName,
            geyserType,
            starRating,
            capacity
          );
          return (
            <Link
              key={capacity}
              to={`/geysers/${canonicalBrandSlug}/${geyserType}/${canonicalStarSlug}/${capacityToSlug(capacity)}`}
              className="block w-full group"
            >
              <Card className="transition-all duration-300 overflow-hidden h-full border-2 border-gray-200 hover:border-blue-500 hover:shadow-xl hover-lift">
                <div className="flex flex-col items-center justify-between p-6 h-full text-center">
                  <div className="w-20 h-20 rounded-2xl bg-orange-50 text-orange-700 flex flex-col items-center justify-center mb-4 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                    <span className="text-xl font-black">{capacity}</span>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 mb-1">
                    {brandName} {capacity}
                  </h2>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    {getCapacityHint(capacity)}
                  </p>
                  <div className="mt-auto flex items-center justify-between w-full pt-3 border-t border-gray-100 text-xs font-bold">
                    <span className="text-emerald-700">
                      {count} {count === 1 ? "Model" : "Models"}
                    </span>
                    <span className="text-blue-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      View Products <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </GeyserSelectionLayout>
  );
};

export default GeyserCapacitySelectionPage;
