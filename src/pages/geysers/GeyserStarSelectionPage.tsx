import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import GeyserSelectionLayout from "@/components/geysers/GeyserSelectionLayout";
import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import {
  slugToBrand,
  slugToGeyserType,
  getGeyserTypeMeta,
  brandToSlug,
  starToSlug,
} from "@/lib/geyser-metadata";
import {
  getAvailableGeyserStars,
  countGeysersForBrandTypeStar,
} from "@/lib/geyser-filters";
import { Star, Zap, ArrowRight } from "lucide-react";

const GeyserStarSelectionPage = () => {
  const { brand: brandSlug, type: typeSlug } = useParams<{
    brand: string;
    type: string;
  }>();
  const navigate = useNavigate();

  const brandName = slugToBrand(brandSlug);
  const geyserType = slugToGeyserType(typeSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!brandName) {
      navigate("/geysers", { replace: true });
      return;
    }
    if (!geyserType) {
      navigate(`/geysers/${brandToSlug(brandName)}`, { replace: true });
    }
  }, [brandName, geyserType, navigate]);

  if (!brandName || !geyserType) return null;

  const canonicalBrandSlug = brandToSlug(brandName);
  const typeMeta = getGeyserTypeMeta(geyserType);
  const availableStars = getAvailableGeyserStars(brandName, geyserType);

  return (
    <GeyserSelectionLayout
      title="Select Star Rating"
      description={`Step 3: Choose the BEE energy efficiency rating for your ${brandName} ${typeMeta?.shortName || geyserType} water geyser.`}
      currentStep={2}
      backUrl={`/geysers/${canonicalBrandSlug}`}
    >
      <SEO
        title={`${brandName} ${typeMeta?.shortName || geyserType} Star Rating | Venus Appliances Kolkata`}
        description={`Select BEE star rating (5★, 4★, 3★, or Instant 3000W) for ${brandName} ${typeMeta?.name || geyserType} water geysers.`}
        canonical={`/geysers/${canonicalBrandSlug}/${geyserType}`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {availableStars.map((star) => {
          const count = countGeysersForBrandTypeStar(brandName, geyserType, star);
          const starCount = parseInt(star, 10) || 0;
          const isInstant = star === "Instant";

          return (
            <Link
              key={star}
              to={`/geysers/${canonicalBrandSlug}/${geyserType}/${starToSlug(star)}`}
              className="block w-full group"
            >
              <Card className="transition-all duration-300 overflow-hidden h-full border-2 border-gray-200 hover:border-amber-500 hover:shadow-xl hover-lift">
                <div className="flex flex-col items-center justify-center p-6 h-44 text-center">
                  {isInstant ? (
                    <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3">
                      <Zap className="w-6 h-6 fill-amber-500" />
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${
                            i <= starCount
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                  <h2 className="text-xl font-bold text-gray-900 mb-1">
                    {isInstant ? "Instant 3000W" : `${star} BEE Rated`}
                  </h2>
                  <span className="text-xs font-semibold text-gray-600 mb-3">
                    {count} {count === 1 ? "Model" : "Models"} Available
                  </span>
                  <span className="text-xs font-bold text-orange-600 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Select Capacity <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </GeyserSelectionLayout>
  );
};

export default GeyserStarSelectionPage;
