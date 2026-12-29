import { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import GeyserSelectionLayout from "@/components/geysers/GeyserSelectionLayout";
import SEO from "@/components/SEO";
import { Card } from "@/components/ui/card";
import {
  GEYSER_TYPES_META,
  slugToBrand,
  getGeyserBrandMeta,
  brandToSlug,
} from "@/lib/geyser-metadata";
import {
  getAvailableGeyserTypes,
  countGeysersForBrandType,
} from "@/lib/geyser-filters";
import { ArrowRight } from "lucide-react";

const GeyserTypeSelectionPage = () => {
  const { brand: brandSlug } = useParams<{ brand: string }>();
  const navigate = useNavigate();
  const brandName = slugToBrand(brandSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!brandName) {
      navigate("/geysers", { replace: true });
    }
  }, [brandName, navigate]);

  if (!brandName) return null;

  const brandMeta = getGeyserBrandMeta(brandName);
  const availableTypeIds = getAvailableGeyserTypes(brandName);
  const availableTypes = GEYSER_TYPES_META.filter((t) =>
    availableTypeIds.includes(t.id)
  );
  const canonicalBrandSlug = brandToSlug(brandName);

  return (
    <GeyserSelectionLayout
      title={`Select ${brandName} Geyser Type`}
      description={`Step 2: Choose the mounting and heating style for your ${brandName} water geyser.`}
      currentStep={1}
      backUrl="/geysers"
    >
      <SEO
        title={`${brandName} Water Geyser Types | Instant, Vertical & Horizontal`}
        description={`Choose Instant, Vertical Storage, or Horizontal Storage ${brandName} water geysers available at Venus Appliances Kolkata.`}
        canonical={`/geysers/${canonicalBrandSlug}`}
      />

      {brandMeta && (
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-2 shadow-xs">
            <img
              src={brandMeta.logo}
              alt={brandMeta.name}
              width="100"
              height="32"
              className="h-7 w-auto object-contain"
            />
            <span className="text-xs font-semibold text-gray-600">
              {brandMeta.warrantyHighlight}
            </span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        {availableTypes.map((type) => {
          const count = countGeysersForBrandType(brandName, type.id);
          return (
            <Link
              key={type.id}
              to={`/geysers/${canonicalBrandSlug}/${type.id}`}
              className="block w-full group"
            >
              <Card className="transition-all duration-300 overflow-hidden h-full border-2 border-gray-200 hover:border-orange-500 hover:shadow-xl hover-lift">
                <div className="flex flex-col items-center justify-between p-6 h-full text-center">
                  <div className="mb-4 flex items-center justify-center h-32 w-full">
                    <img
                      src={type.image}
                      alt={`${brandName} ${type.name}`}
                      loading="eager"
                      decoding="async"
                      width="128"
                      height="128"
                      className="h-28 w-auto max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-orange-100 text-orange-800 mb-2">
                    {count} {count === 1 ? "Model" : "Models"} • {type.capacityRange}
                  </span>
                  <h2 className="text-lg font-bold text-gray-900 mb-1">
                    {type.name}
                  </h2>
                  <p className="text-xs text-gray-600 mb-4 leading-relaxed">
                    {type.description}
                  </p>
                  <div className="mt-auto text-sm font-bold text-orange-600 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Select {type.shortName} <ArrowRight className="w-4 h-4" />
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

export default GeyserTypeSelectionPage;
