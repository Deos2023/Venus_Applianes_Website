import { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { GEYSERS_DATA, type GeyserProduct } from "@/data/geysers-data";
import {
  GEYSER_BRANDS_META,
  GEYSER_TYPES_META,
  GEYSER_STAR_FILTERS,
  GEYSER_CAPACITIES,
  type GeyserTypeFilter,
  type GeyserStarFilter,
} from "@/lib/geyser-metadata";
import {
  GeyserGalleryCard,
  GeyserModalContent,
} from "@/components/geysers/GeyserCardAndModal";
import {
  Flame,
  Zap,
  Star,
  SlidersHorizontal,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  Loader2,
  Columns,
  Rows,
  Award,
} from "lucide-react";

interface GeyserCatalogSectionProps {
  syncUrl?: boolean;
  initialBrand?: string;
  initialType?: GeyserTypeFilter;
  initialStar?: GeyserStarFilter;
  initialCapacity?: string;
}

const PAGE_SIZE = 12;

const getTypeIcon = (typeId: GeyserTypeFilter) => {
  switch (typeId) {
    case "instant":
      return <Zap className="w-4 h-4" />;
    case "vertical":
      return <Columns className="w-4 h-4" />;
    case "horizontal":
      return <Rows className="w-4 h-4" />;
    default:
      return <Sparkles className="w-4 h-4" />;
  }
};

export const GeyserCatalogSection = ({
  syncUrl = false,
  initialBrand = "All",
  initialType = "all",
  initialStar = "all",
  initialCapacity = "All",
}: GeyserCatalogSectionProps) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [activeBrand, setActiveBrand] = useState<string>(() =>
    syncUrl ? searchParams.get("brand") || initialBrand : initialBrand
  );
  const [activeType, setActiveType] = useState<GeyserTypeFilter>(() => {
    if (!syncUrl) return initialType;
    const t = searchParams.get("type") as GeyserTypeFilter | null;
    return t && ["all", "instant", "vertical", "horizontal"].includes(t) ? t : initialType;
  });
  const [activeStar, setActiveStar] = useState<GeyserStarFilter>(() => {
    if (!syncUrl) return initialStar;
    const s = searchParams.get("star") as GeyserStarFilter | null;
    return s && ["all", "5★", "4★", "3★", "Instant"].includes(s) ? s : initialStar;
  });
  const [activeCapacity, setActiveCapacity] = useState<string>(() =>
    syncUrl ? searchParams.get("capacity") || initialCapacity : initialCapacity
  );

  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [selectedGeyser, setSelectedGeyser] = useState<GeyserProduct | null>(null);

  // Sync incoming URL search params (e.g., navigation from HomePage links)
  useEffect(() => {
    if (!syncUrl) return;
    const urlBrand = searchParams.get("brand") || "All";
    const urlType = (searchParams.get("type") as GeyserTypeFilter) || "all";
    const urlStar = (searchParams.get("star") as GeyserStarFilter) || "all";
    const urlCapacity = searchParams.get("capacity") || "All";

    setActiveBrand(urlBrand);
    setActiveType(
      ["all", "instant", "vertical", "horizontal"].includes(urlType) ? urlType : "all"
    );
    setActiveStar(
      ["all", "5★", "4★", "3★", "Instant"].includes(urlStar) ? urlStar : "all"
    );
    setActiveCapacity(urlCapacity);
  }, [searchParams, syncUrl]);

  const updateUrlParams = useCallback(
    (next: {
      brand?: string;
      type?: GeyserTypeFilter;
      star?: GeyserStarFilter;
      capacity?: string;
    }) => {
      if (!syncUrl) return;
      const params = new URLSearchParams(searchParams);
      const b = next.brand ?? activeBrand;
      const t = next.type ?? activeType;
      const s = next.star ?? activeStar;
      const c = next.capacity ?? activeCapacity;

      if (b === "All") params.delete("brand");
      else params.set("brand", b);

      if (t === "all") params.delete("type");
      else params.set("type", t);

      if (s === "all") params.delete("star");
      else params.set("star", s);

      if (c === "All") params.delete("capacity");
      else params.set("capacity", c);

      setSearchParams(params, { replace: true });
    },
    [syncUrl, searchParams, setSearchParams, activeBrand, activeType, activeStar, activeCapacity]
  );

  const handleSelectBrand = (brand: string) => {
    setActiveBrand(brand);
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ brand });
  };

  const handleSelectType = (type: GeyserTypeFilter) => {
    setActiveType(type);
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ type });
  };

  const handleSelectStar = (star: GeyserStarFilter) => {
    setActiveStar(star);
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ star });
  };

  const handleSelectCapacity = (capacity: string) => {
    setActiveCapacity(capacity);
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ capacity });
  };

  const resetFilters = () => {
    setActiveBrand("All");
    setActiveType("all");
    setActiveStar("all");
    setActiveCapacity("All");
    setVisibleCount(PAGE_SIZE);
    updateUrlParams({ brand: "All", type: "all", star: "all", capacity: "All" });
  };

  const hasActiveFilters =
    activeBrand !== "All" ||
    activeType !== "all" ||
    activeStar !== "all" ||
    activeCapacity !== "All";

  const filteredGeysers = useMemo(() => {
    return GEYSERS_DATA.filter((g) => {
      const matchBrand = activeBrand === "All" || g.brand === activeBrand;
      const matchType = activeType === "all" || g.orientation === activeType;
      const matchStar = activeStar === "all" || g.starRating === activeStar;
      const matchCap = activeCapacity === "All" || g.capacity === activeCapacity;
      return matchBrand && matchType && matchStar && matchCap;
    });
  }, [activeBrand, activeType, activeStar, activeCapacity]);

  // Cross-facet counts so users immediately see available stock per filter option
  const facetCounts = useMemo(() => {
    const byType: Record<string, number> = { all: 0, instant: 0, vertical: 0, horizontal: 0 };
    const byBrand: Record<string, number> = { All: 0, "AO Smith": 0, Venus: 0, Crompton: 0 };
    const byStar: Record<string, number> = { all: 0, "5★": 0, "4★": 0, "3★": 0, Instant: 0 };
    const byCapacity: Record<string, number> = { All: 0 };

    for (const g of GEYSERS_DATA) {
      const okBrand = activeBrand === "All" || g.brand === activeBrand;
      const okType = activeType === "all" || g.orientation === activeType;
      const okStar = activeStar === "all" || g.starRating === activeStar;
      const okCap = activeCapacity === "All" || g.capacity === activeCapacity;

      if (okBrand && okStar && okCap) {
        byType.all++;
        byType[g.orientation] = (byType[g.orientation] || 0) + 1;
      }
      if (okType && okStar && okCap) {
        byBrand.All++;
        byBrand[g.brand] = (byBrand[g.brand] || 0) + 1;
      }
      if (okBrand && okType && okCap) {
        byStar.all++;
        byStar[g.starRating] = (byStar[g.starRating] || 0) + 1;
      }
      if (okBrand && okType && okStar) {
        byCapacity.All++;
        byCapacity[g.capacity] = (byCapacity[g.capacity] || 0) + 1;
      }
    }
    return { byType, byBrand, byStar, byCapacity };
  }, [activeBrand, activeType, activeStar, activeCapacity]);

  const displayedGeysers = filteredGeysers.slice(0, visibleCount);
  const hasMore = visibleCount < filteredGeysers.length;

  const selectedBrandMeta =
    activeBrand !== "All"
      ? GEYSER_BRANDS_META.find((b) => b.id === activeBrand)
      : undefined;

  const handleLoadMore = useCallback(() => {
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + PAGE_SIZE);
      setIsLoadingMore(false);
    }, 150);
  }, []);

  return (
    <div className="mb-14">
      {/* Unified 4-Row AC-Style Filter Panel */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 p-5 sm:p-6 mb-8">
        {/* Filter Row 1: Geyser Types */}
        <div className="mb-5 pb-5 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-600 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-orange-600" /> 1. Select Geyser Type
            </span>
            <span className="text-xs text-orange-600 font-semibold">
              {activeType === "all" ? "All types available" : "Filtered by type"}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleSelectType("all")}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeType === "all"
                  ? "bg-orange-600 text-white shadow-md shadow-orange-500/25 scale-[1.02]"
                  : "bg-gray-50 text-gray-700 hover:bg-orange-50 hover:text-orange-700 border border-gray-200/70"
              }`}
            >
              {getTypeIcon("all")}
              <span>All Types</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  activeType === "all"
                    ? "bg-white/20 text-white"
                    : "bg-gray-200/80 text-gray-700"
                }`}
              >
                {facetCounts.byType.all}
              </span>
            </button>

            {GEYSER_TYPES_META.map((t) => {
              const isSelected = activeType === t.id;
              const count = facetCounts.byType[t.id] || 0;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleSelectType(t.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-orange-600 text-white shadow-md shadow-orange-500/25 scale-[1.02]"
                      : count === 0
                      ? "bg-gray-50 text-gray-400 border border-gray-200/50 opacity-60"
                      : "bg-gray-50 text-gray-700 hover:bg-orange-50 hover:text-orange-700 border border-gray-200/70"
                  }`}
                >
                  {getTypeIcon(t.id)}
                  <span>{t.shortName}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-gray-200/80 text-gray-700"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Row 2: Company / Brand Logos (Exact AC Gallery Style) */}
        <div className="mb-5 pb-5 border-b border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-600 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-600" /> 2. Select Company / Brand
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-red-600 hover:text-red-700 font-semibold underline underline-offset-2 cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => handleSelectBrand("All")}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                activeBrand === "All"
                  ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                  : "bg-white text-gray-700 border-gray-200 hover:border-orange-400 hover:text-orange-600"
              }`}
            >
              <span>All Brands</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  activeBrand === "All"
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-700"
                }`}
              >
                {facetCounts.byBrand.All}
              </span>
            </button>

            {GEYSER_BRANDS_META.map((brand) => {
              const isSelected = activeBrand === brand.id;
              const count = facetCounts.byBrand[brand.id] || 0;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => handleSelectBrand(brand.id)}
                  className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-orange-600 text-white border-orange-600 shadow-md shadow-orange-500/20 scale-[1.02]"
                      : count === 0
                      ? "bg-white text-gray-400 border-gray-200 opacity-60"
                      : "bg-white text-gray-800 border-gray-200 hover:border-orange-400 hover:bg-orange-50/50"
                  }`}
                >
                  <span className="bg-white rounded-md px-1.5 py-0.5 border border-gray-100 flex items-center justify-center shrink-0">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      loading="lazy"
                      decoding="async"
                      width="72"
                      height="22"
                      className="h-5 w-auto max-w-[78px] object-contain"
                    />
                  </span>
                  <span>{brand.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Row 3: Star Rating + Filter Row 4: Capacity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Star Rating */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-600 flex items-center gap-1.5 mb-2.5">
              <Award className="w-3.5 h-3.5 text-amber-500" /> 3. Select BEE Star Rating
            </span>
            <div className="flex flex-wrap gap-2">
              {GEYSER_STAR_FILTERS.map((item) => {
                const isSelected = activeStar === item.id;
                const count = facetCounts.byStar[item.id] || 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectStar(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-amber-600 text-white border-amber-600 shadow-sm"
                        : count === 0
                        ? "bg-gray-50 text-gray-400 border-gray-200 opacity-60"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:border-amber-400 hover:bg-amber-50/60 hover:text-amber-800"
                    }`}
                  >
                    {item.id !== "all" && item.id !== "Instant" && (
                      <Star
                        className={`w-3.5 h-3.5 ${
                          isSelected
                            ? "fill-white text-white"
                            : "fill-amber-400 text-amber-500"
                        }`}
                      />
                    )}
                    {item.id === "Instant" && <Zap className="w-3.5 h-3.5" />}
                    <span>{item.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-gray-200/80 text-gray-700"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Capacity */}
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-600 flex items-center gap-1.5 mb-2.5">
              <Flame className="w-3.5 h-3.5 text-orange-600" /> 4. Select Tank Capacity (Litres)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {GEYSER_CAPACITIES.map((cap) => {
                const isSelected = activeCapacity === cap;
                const count = facetCounts.byCapacity[cap] || 0;
                return (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => handleSelectCapacity(cap)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-blue-700 text-white border-blue-700 shadow-sm"
                        : count === 0
                        ? "bg-gray-50 text-gray-400 border-gray-200 opacity-60"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-400 hover:bg-blue-50/70 hover:text-blue-800"
                    }`}
                  >
                    <span>{cap}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isSelected
                          ? "bg-white/20 text-white"
                          : "bg-gray-200/80 text-gray-700"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Active Filter State Banner (Matches GalleryPage) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 px-1">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 flex items-center gap-2 flex-wrap">
            {activeBrand !== "All" ? (
              <span>Official {activeBrand} Water Geysers Collection</span>
            ) : (
              <span>AO Smith, Venus &amp; Crompton Water Heaters &amp; Geysers</span>
            )}
            <span className="text-xs bg-orange-100 text-orange-800 font-semibold px-2.5 py-0.5 rounded-full">
              {filteredGeysers.length} {filteredGeysers.length === 1 ? "Model" : "Models"}
            </span>
          </h2>
          <p className="text-gray-600 text-xs sm:text-sm mt-0.5">
            Showing <strong>{displayedGeysers.length}</strong> of{" "}
            <strong>{filteredGeysers.length}</strong> matching geysers with verified brand warranty and Chandni Chowk wholesale pricing.
          </p>
        </div>

        {selectedBrandMeta && (
          <div className="flex items-center gap-2.5 shrink-0 bg-white border border-gray-200 rounded-xl px-3 py-1.5 shadow-sm">
            <img
              src={selectedBrandMeta.logo}
              alt={selectedBrandMeta.name}
              width="72"
              height="24"
              className="h-6 w-auto object-contain max-w-[80px]"
            />
            <span className="text-xs text-gray-600 font-medium">Authorized Dealer Stock</span>
          </div>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredGeysers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 text-center py-14 px-4 shadow-sm">
          <Flame className="h-10 w-10 text-orange-500 mx-auto mb-3 opacity-80" />
          <p className="text-gray-800 text-base font-bold mb-1">
            No geyser models match all selected filters
          </p>
          <p className="text-gray-500 text-sm mb-5">
            Try resetting filters or changing capacity / star rating to explore available stock.
          </p>
          <Button onClick={resetFilters} className="bg-orange-600 hover:bg-orange-700 text-white font-bold">
            Reset All Filters
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {displayedGeysers.map((product, index) => (
              <GeyserGalleryCard
                key={product.id}
                product={product}
                rankIndex={index + 1}
                onSelect={() => setSelectedGeyser(product)}
              />
            ))}
          </div>

          {/* Load More & Progress Bar (Matches GalleryPage) */}
          <div className="mt-10 flex flex-col items-center justify-center gap-3">
            {filteredGeysers.length > PAGE_SIZE && (
              <div className="w-full max-w-xs text-center space-y-1.5">
                <div className="flex justify-between text-xs text-gray-600 font-medium">
                  <span>Loaded Models</span>
                  <span>
                    <strong>{displayedGeysers.length}</strong> of{" "}
                    <strong>{filteredGeysers.length}</strong>
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-orange-600 h-1.5 rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.round((displayedGeysers.length / filteredGeysers.length) * 100)
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {hasMore ? (
              <Button
                type="button"
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="px-8 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer"
              >
                {isLoadingMore ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Loading More Models...</span>
                  </>
                ) : (
                  <>
                    <span>Load More Models (+{Math.min(PAGE_SIZE, filteredGeysers.length - displayedGeysers.length)})</span>
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </Button>
            ) : (
              filteredGeysers.length > PAGE_SIZE && (
                <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-full font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>All {filteredGeysers.length} models loaded</span>
                </div>
              )
            )}
          </div>
        </>
      )}

      {/* Quick-View Specifications Modal */}
      <Dialog open={selectedGeyser !== null} onOpenChange={() => setSelectedGeyser(null)}>
        <DialogContent className="max-w-2xl bg-white border-gray-200 max-h-[92vh] overflow-y-auto rounded-2xl p-6">
          {selectedGeyser && <GeyserModalContent product={selectedGeyser} />}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default GeyserCatalogSection;
