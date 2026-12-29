import { useEffect, useState, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import GeyserSelectionLayout from "@/components/geysers/GeyserSelectionLayout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  GeyserGalleryCard,
  GeyserModalContent,
} from "@/components/geysers/GeyserCardAndModal";
import type { GeyserProduct } from "@/data/geysers-data";
import {
  slugToBrand,
  slugToGeyserType,
  slugToStar,
  slugToCapacity,
  getGeyserTypeMeta,
  getGeyserBrandMeta,
  brandToSlug,
  starToSlug,
  capacityToSlug,
} from "@/lib/geyser-metadata";
import {
  getFilteredGeysers,
  getRecommendedGeysers,
} from "@/lib/geyser-filters";
import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";

const GeyserResultsPage = () => {
  const {
    brand: brandSlug,
    type: typeSlug,
    star: starSlug,
    capacity: capacitySlug,
  } = useParams<{
    brand: string;
    type: string;
    star: string;
    capacity: string;
  }>();
  const navigate = useNavigate();

  const brandName = slugToBrand(brandSlug);
  const geyserType = slugToGeyserType(typeSlug);
  const starRating = slugToStar(starSlug);
  const capacity = slugToCapacity(capacitySlug);

  const [selectedGeyser, setSelectedGeyser] = useState<GeyserProduct | null>(
    null
  );
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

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
      return;
    }
    if (!capacity) {
      navigate(
        `/geysers/${brandToSlug(brandName)}/${geyserType}/${starToSlug(starRating)}`,
        { replace: true }
      );
    }
  }, [brandName, geyserType, starRating, capacity, navigate]);

  const matchedProducts =
    brandName && geyserType && starRating && capacity
      ? getFilteredGeysers(brandName, geyserType, starRating, capacity)
      : [];

  const recommendedProducts =
    brandName && geyserType && capacity
      ? getRecommendedGeysers(brandName, geyserType, capacity)
      : [];

  const checkScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    checkScroll();
    const el = trackRef.current;
    el?.addEventListener("scroll", checkScroll, { passive: true });
    return () => el?.removeEventListener("scroll", checkScroll);
  }, [recommendedProducts.length]);

  if (!brandName || !geyserType || !starRating || !capacity) return null;

  const canonicalBrandSlug = brandToSlug(brandName);
  const canonicalStarSlug = starToSlug(starRating);
  const canonicalCapacitySlug = capacityToSlug(capacity);
  const typeMeta = getGeyserTypeMeta(geyserType);
  const brandMeta = getGeyserBrandMeta(brandName);

  const scrollSlider = (dir: "left" | "right") => {
    trackRef.current?.scrollBy({
      left: dir === "left" ? -310 : 310,
      behavior: "smooth",
    });
  };

  return (
    <GeyserSelectionLayout
      title="Available Water Geysers"
      description={`${brandName} ${typeMeta?.shortName || geyserType} • ${starRating} • ${capacity}`}
      currentStep={4}
      backUrl={`/geysers/${canonicalBrandSlug}/${geyserType}/${canonicalStarSlug}`}
    >
      <SEO
        title={`${brandName} ${capacity} ${starRating} ${typeMeta?.shortName || geyserType} Water Geyser Price in Kolkata`}
        description={`Buy ${brandName} ${capacity} ${starRating} ${typeMeta?.name || geyserType} water geysers at Chandni Chowk wholesale rates with genuine warranty at Venus Appliances Kolkata.`}
        canonical={`/geysers/${canonicalBrandSlug}/${geyserType}/${canonicalStarSlug}/${canonicalCapacitySlug}`}
      />

      {brandMeta && (
        <div className="flex justify-center mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-2 shadow-xs">
            <img
              src={brandMeta.logo}
              alt={brandMeta.name}
              width="96"
              height="28"
              className="h-6 w-auto object-contain"
            />
            <span className="text-xs font-bold text-orange-700 bg-orange-50 px-2.5 py-0.5 rounded-full">
              {matchedProducts.length}{" "}
              {matchedProducts.length === 1 ? "Model" : "Models"} Found
            </span>
          </div>
        </div>
      )}

      {matchedProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchedProducts.map((product, idx) => (
            <GeyserGalleryCard
              key={product.id}
              product={product}
              rankIndex={idx + 1}
              onSelect={() => setSelectedGeyser(product)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-4 bg-white rounded-2xl border border-gray-200">
          <h2 className="text-lg font-medium text-gray-900 mb-2">
            No geyser models found matching this exact combination
          </h2>
          <p className="text-gray-500 mb-6 text-sm">
            Try selecting a different capacity, star rating, or brand.
          </p>
          <Button asChild className="bg-orange-600 hover:bg-orange-700 text-white">
            <Link to="/geysers">Start Again</Link>
          </Button>
        </div>
      )}

      {/* Recommendations Slider: Same capacity from other brands */}
      {recommendedProducts.length > 0 && (
        <div className="mt-14">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                You Might Also Like ({capacity})
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Similar {capacity} water geysers from other authorized brands
              </p>
            </div>
            <div className="hidden sm:flex gap-2">
              <button
                type="button"
                onClick={() => scrollSlider("left")}
                disabled={!canScrollLeft}
                className="h-9 w-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Scroll left"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollSlider("right")}
                disabled={!canScrollRight}
                className="h-9 w-9 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                aria-label="Scroll right"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="relative">
            <div
              ref={trackRef}
              className="flex gap-4 overflow-x-auto scroll-smooth pb-3 no-scrollbar"
            >
              {recommendedProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex-shrink-0 w-[280px] sm:w-[300px]"
                >
                  <GeyserGalleryCard
                    product={product}
                    onSelect={() => setSelectedGeyser(product)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="mt-12 text-center">
        <p className="mb-4 text-gray-600">
          Want to compare all geyser models or need custom guidance?
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline">
            <Link to="/geysers">Start New Search</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/appliances?category=geyser" className="flex items-center gap-1.5">
              <SlidersHorizontal className="w-4 h-4" /> Full Geyser Gallery
            </Link>
          </Button>
          <Button asChild>
            <Link to="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>

      {/* Quick-View Specs Modal */}
      <Dialog
        open={selectedGeyser !== null}
        onOpenChange={() => setSelectedGeyser(null)}
      >
        <DialogContent className="max-w-2xl bg-white border-gray-200 max-h-[92vh] overflow-y-auto rounded-2xl p-6">
          {selectedGeyser && <GeyserModalContent product={selectedGeyser} />}
        </DialogContent>
      </Dialog>
    </GeyserSelectionLayout>
  );
};

export default GeyserResultsPage;
