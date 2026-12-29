import { Button } from "@/components/ui/button";
import type { GeyserProduct } from "@/data/geysers-data";
import { getGeyserBrandMeta } from "@/lib/geyser-metadata";
import {
  Star,
  Zap,
  Eye,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  ExternalLink,
  Phone,
} from "lucide-react";

export const StarRatingDisplay = ({
  rating,
}: {
  rating: GeyserProduct["starRating"];
}) => {
  if (rating === "Instant") {
    return (
      <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
        <Zap className="w-3 h-3 fill-amber-500 text-amber-600" />
        <span>Instant 3000W</span>
      </div>
    );
  }
  const count = parseInt(rating, 10) || 0;
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} star rating`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i <= count ? "fill-amber-400 text-amber-400" : "text-gray-200"
          }`}
        />
      ))}
      <span className="text-xs font-semibold text-gray-700 ml-1">{count}★</span>
    </div>
  );
};

export const GeyserGalleryCard = ({
  product,
  rankIndex,
  onSelect,
}: {
  product: GeyserProduct;
  rankIndex?: number;
  onSelect: () => void;
}) => {
  const brandMeta = getGeyserBrandMeta(product.brand);
  const savings = product.mrp - product.offerPrice;
  const discountPct =
    product.mrp > 0 ? Math.round((savings / product.mrp) * 100) : 0;
  const isFreeInstall = product.installationTerms
    .toUpperCase()
    .includes("FREE");

  const waText = `Hi Venus Appliances Kolkata, I want to inquire about ${product.brand} ${product.name} (Capacity: ${product.capacity}, Offer Price: Rs.${product.offerPrice.toLocaleString()}). Please confirm stock and delivery at Chandni Chowk store.`;

  return (
    <div
      onClick={onSelect}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer hover:-translate-y-1 overflow-hidden border border-gray-200/90 flex flex-col justify-between h-full"
    >
      <div>
        {/* Image Box */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-gray-50 to-gray-100/60 flex items-center justify-center p-4">
          {typeof rankIndex === "number" && (
            <span className="absolute top-2.5 left-2.5 z-10 text-[10px] font-extrabold bg-slate-900/85 text-white px-2 py-0.5 rounded-md">
              #{rankIndex}
            </span>
          )}

          <div className="absolute top-2.5 right-2.5 z-10 flex flex-col items-end gap-1 pointer-events-none">
            {discountPct > 0 && (
              <span className="text-[10px] font-black bg-emerald-600 text-white px-2 py-0.5 rounded shadow-xs">
                {discountPct}% OFF
              </span>
            )}
            {isFreeInstall && (
              <span className="text-[9px] font-bold bg-blue-600 text-white px-1.5 py-0.5 rounded shadow-xs uppercase">
                Free Install
              </span>
            )}
          </div>

          <img
            src={product.image}
            alt={`${product.name} dealer in Kolkata`}
            loading="lazy"
            decoding="async"
            width="220"
            height="165"
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/lovable-uploads/geysers/venus-water-geyser.webp";
            }}
          />
        </div>

        {/* Body */}
        <div className="p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            {brandMeta ? (
              <img
                src={brandMeta.logo}
                alt={brandMeta.name}
                loading="lazy"
                decoding="async"
                width="68"
                height="20"
                className="h-5 w-auto object-contain"
              />
            ) : (
              <span className="text-xs font-bold text-orange-700 uppercase">
                {product.brand}
              </span>
            )}
            <StarRatingDisplay rating={product.starRating} />
          </div>

          <h3
            className="text-sm font-bold text-gray-900 mb-2 line-clamp-2 min-h-[2.5rem] group-hover:text-orange-600 transition-colors"
            title={product.name}
          >
            {product.name}
          </h3>

          <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
            <span className="text-[10px] bg-orange-50 text-orange-800 px-2 py-0.5 rounded-full font-bold border border-orange-200/70">
              {product.capacity}
            </span>
            <span className="text-[10px] bg-blue-50 text-blue-800 px-2 py-0.5 rounded-full font-bold uppercase">
              {product.orientation}
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full font-semibold truncate max-w-full">
              {product.tankWarranty}
            </span>
          </div>

          <p className="text-[11px] text-gray-600 truncate" title={product.tankType}>
            {product.tankType}
          </p>
        </div>
      </div>

      {/* Pricing & Actions */}
      <div className="px-4 pb-4 pt-2 border-t border-gray-100 mt-auto">
        <div className="flex items-baseline justify-between mb-3">
          <div>
            <span className="text-[10px] text-gray-500 block font-medium">
              Wholesale Price
            </span>
            <span className="text-lg font-black text-gray-900">
              ₹{product.offerPrice.toLocaleString("en-IN")}
            </span>
          </div>
          {product.mrp > product.offerPrice && (
            <span className="text-xs text-gray-500 line-through">
              MRP ₹{product.mrp.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" /> View Specs
          </button>
          <a
            href={`https://wa.me/919331962120?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold transition-colors"
            aria-label={`Inquire about ${product.name} on WhatsApp`}
          >
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export const GeyserModalContent = ({ product }: { product: GeyserProduct }) => {
  const brandMeta = getGeyserBrandMeta(product.brand);
  const savings = product.mrp - product.offerPrice;
  const discountPct =
    product.mrp > 0 ? Math.round((savings / product.mrp) * 100) : 0;
  const isFreeInstall = product.installationTerms
    .toUpperCase()
    .includes("FREE");

  const whatsappMessage = encodeURIComponent(
    `Hello Venus Appliances Kolkata! I am inquiring about the ${product.brand} ${product.name} (Capacity: ${product.capacity}, Star Rating: ${product.starRating}, Type: ${product.orientation}, Offer Price: Rs.${product.offerPrice.toLocaleString("en-IN")}). Please share stock availability and Kolkata delivery details.`
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-2">
          {brandMeta && (
            <img
              src={brandMeta.logo}
              alt={brandMeta.name}
              width="84"
              height="26"
              className="h-6 w-auto object-contain"
            />
          )}
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Genuine Manufacturer Stock
          </span>
          <StarRatingDisplay rating={product.starRating} />
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-gray-900 leading-snug">
          {product.name}
        </h2>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Main Image */}
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 flex items-center justify-center h-60 sm:h-64">
        <img
          src={product.image}
          alt={product.name}
          className="max-h-full max-w-full object-contain"
          loading="eager"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "/lovable-uploads/geysers/venus-water-geyser.webp";
          }}
        />
      </div>

      {/* 4-Tile Quick Specs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {[
          { label: "Capacity", value: product.capacity },
          { label: "Star Rating", value: product.starRating },
          { label: "Mounting", value: product.orientation.toUpperCase() },
          { label: "Model Code", value: product.modelCode },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="bg-gray-50 rounded-xl p-2.5 text-center border border-gray-100"
          >
            <span className="text-[11px] text-gray-500 block mb-0.5">{label}</span>
            <span className="text-xs sm:text-sm font-bold text-gray-900">{value}</span>
          </div>
        ))}
      </div>

      {/* Technical & Warranty Specs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-50 p-3.5 rounded-xl border border-gray-100">
        <div>
          <span className="text-gray-500">Inner Tank: </span>
          <strong className="text-gray-900">{product.tankType}</strong>
        </div>
        <div>
          <span className="text-gray-500">Tank Warranty: </span>
          <strong className="text-emerald-700">{product.tankWarranty}</strong>
        </div>
        <div>
          <span className="text-gray-500">Heating Element: </span>
          <strong className="text-gray-900">{product.heatingElement}</strong>
        </div>
        <div>
          <span className="text-gray-500">Element Warranty: </span>
          <strong className="text-gray-900">{product.elementWarranty}</strong>
        </div>
        <div>
          <span className="text-gray-500">Body Material: </span>
          <strong className="text-gray-900">{product.bodyMaterial}</strong>
        </div>
        <div>
          <span className="text-gray-500">Product Warranty: </span>
          <strong className="text-gray-900">{product.productWarranty}</strong>
        </div>
        <div>
          <span className="text-gray-500">Dimensions: </span>
          <strong className="text-gray-900">{product.dimensions}</strong>
        </div>
        <div>
          <span className="text-gray-500">Available Colors: </span>
          <strong className="text-gray-900">{product.colors.join(", ")}</strong>
        </div>
      </div>

      {/* Installation Banner */}
      <div
        className={`text-xs font-bold px-3.5 py-2.5 rounded-xl border flex items-center gap-2 ${
          isFreeInstall
            ? "text-emerald-800 bg-emerald-50 border-emerald-200"
            : "text-blue-900 bg-blue-50 border-blue-200"
        }`}
      >
        <ShieldCheck
          className={`h-4 w-4 shrink-0 ${
            isFreeInstall ? "text-emerald-600" : "text-blue-600"
          }`}
        />
        <span>{product.installationTerms}</span>
      </div>

      {/* Features */}
      {product.features.length > 0 && (
        <div>
          <span className="text-xs font-bold text-gray-700 block mb-1.5 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-500" /> Key Features
          </span>
          <div className="flex flex-wrap gap-1.5">
            {product.features.map((f, i) => (
              <span
                key={i}
                className="text-[11px] bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full font-medium"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer Pricing & Actions */}
      <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] text-gray-500 block font-medium">
            Kolkata Dealer Price
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">
              ₹{product.offerPrice.toLocaleString("en-IN")}
            </span>
            {product.mrp > product.offerPrice && (
              <span className="text-xs text-gray-500 line-through">
                MRP ₹{product.mrp.toLocaleString("en-IN")}
              </span>
            )}
            {discountPct > 0 && (
              <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                {discountPct}% OFF
              </span>
            )}
          </div>
          <span className="text-[10px] text-emerald-700 font-semibold block">
            Inclusive of GST • Authorized Kolkata Dealership
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`https://wa.me/919331962120?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-bold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Best Deal
          </a>
          {product.officialUrl ? (
            <Button
              asChild
              variant="outline"
              className="rounded-xl px-4 py-2 text-xs font-bold"
            >
              <a
                href={product.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Official Specs <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </a>
            </Button>
          ) : (
            <Button
              asChild
              variant="outline"
              className="rounded-xl px-4 py-2 text-xs font-bold"
            >
              <a href="tel:+919331962120">
                <Phone className="w-3.5 h-3.5 mr-1.5" /> Call Store
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
