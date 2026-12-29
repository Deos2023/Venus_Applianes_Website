import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import WhatsAppInquiry from "@/components/WhatsAppInquiry";
import { Star, ChevronRight, Check, Shield, Truck, Zap } from "lucide-react";
import { brands, acTypes } from "@/lib/ac-metadata";
import { acProducts } from "@/lib/ac-selection-data";
import { formatCoolingCapacity } from "@/lib/utils";
import SEO from "@/components/SEO";

function getStarNumber(starRating: string) {
  // Extracts number from values like "5★", "3★"
  const match = starRating.match(/\d+/);
  return match ? Number(match[0]) : 0;
}

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [mainImage, setMainImage] = useState(0);

  // Find the product by id
  const product = acProducts.find(p => p.id === id);

  // Robust image path handling
  function fixImagePath(img?: string) {
    if (!img) return "/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.webp";
    return img.startsWith("public/")
      ? img.replace(/^public/, "")
      : img;
  }

  // Get product images from the product data
  const productImages = product?.images 
    ? product.images.map(img => fixImagePath(img))
    : product?.image 
      ? [fixImagePath(product.image)] 
      : ["/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.webp"];
      
  // Ensure we have at least one image
  if (productImages.length === 0) {
    productImages.push("/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.webp");
  }
  const handleGoback = ()=>{ 
  if (window.history.length > 1) {
    navigate(-1);
  } else {
    navigate('/'); // fallback route
  }
};

  
  if (!product) {
    return (
      <Layout>
        <SEO title="Product Not Found" canonical={`/product/${id || ""}`} />
        <div className="container mx-auto px-4 py-12">
          <div className="bg-white p-8 rounded-xl shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-4">Product Not Found</h2>
            <p className="mb-4 text-gray-500">Sorry, we couldn&apos;t find details for this product.</p>
            <Button onClick={() => handleGoback()}>Go Back</Button>
          </div>
        </div>
      </Layout>
    );
  }

  // Brand & Type lookup
  const brand = brands.find(b => b.id === product.brand)?.name || product.brand;
  const acType = acTypes.find(t => t.id === product.type)?.name || product.type;
  const brandLogo = brands.find(b => b.id === product.brand)?.logo;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${brand} ${product.tonnage} ${product.starRating} ${acType} (${product.modelNumber})`,
    description: product.description,
    sku: product.modelNumber,
    brand: { "@type": "Brand", name: brand },
    image: `https://www.venusappliances.com${productImages[0]}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "Venus Appliances Kolkata" },
    },
  };

  return (
    <Layout>
      <SEO
        title={`${brand} ${product.tonnage} ${product.starRating} ${product.modelNumber} Price in Kolkata`}
        description={product.description}
        canonical={`/product/${product.id}`}
        ogImage={productImages[0]}
        schema={productSchema}
      />
      <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto max-w-7xl">
        {/* Back button and Breadcrumb */}
        <div className="flex justify-between items-center mb-6">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => {
              // Construct the URL to go back to product results
              const backUrl = `/products/${product.type}/${product.brand}/${product.inverter}/${encodeURIComponent(product.tonnage)}${product.starRating ? `/${encodeURIComponent(product.starRating)}` : '/'}`;              
              navigate(backUrl);
            }}
            className="group"
          >
            <ChevronRight className="h-4 w-4 mr-1 rotate-180 group-hover:-translate-x-1 transition-transform" />
            Back to Results
          </Button>
          
          <div className="text-sm text-gray-600 flex items-center gap-1">
            <Link to="/" className="hover:underline text-blue-600">Home</Link>
            <span>›</span>
            <Link to={`/brand/${product.brand}`} className="hover:underline text-blue-600">{brand}</Link>
            <span>›</span>
            <span className="text-gray-800">{product.modelNumber}</span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {/* Main product section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6">
            {/* Image gallery - left column */}
            <div className="lg:col-span-7">
              <div className="sticky top-4">
                {/* Main image */}
                <div className="bg-gray-50 rounded-lg border border-gray-200 flex items-center justify-center p-4 mb-4 h-96">
                  <img
                    src={productImages[mainImage]}
                    alt={product.modelNumber}
                    className="max-h-full max-w-full object-contain"
                    width="400"
                    height="384"
                    loading="eager"

                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.webp";
                    }}
                  />
                </div>

                {/* Thumbnail gallery */}
                <div className="flex gap-2 overflow-x-auto py-2">
                  {productImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setMainImage(idx)}
                      className={`flex-shrink-0 w-16 h-16 border rounded-md overflow-hidden transition-all ${mainImage === idx ? 'border-blue-500 ring-2 ring-blue-300' : 'border-gray-200'}`}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        decoding="async"
                        width="64"
                        height="64"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/lovable-uploads/e804a384-717d-4b21-8f27-3926969ddc06.webp";
                        }}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Product info - right column */}
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2">
                {brandLogo && (
                  <img 
                    src={fixImagePath(brandLogo)} 
                    alt={brand} 
                    className="h-8 object-contain"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
                <span className="text-lg font-medium text-gray-700">{brand}</span>
                {product.features?.some(f => f.includes("2026")) && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    2026 Model
                  </span>
                )}
                {product.specialFeatures?.map((badge, bIdx) => (
                  <span
                    key={bIdx}
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      badge.includes("Hot & Cold")
                        ? "bg-rose-100 text-rose-800 border border-rose-300"
                        : badge.includes("220")
                        ? "bg-purple-100 text-purple-800 border border-purple-300"
                        : "bg-blue-100 text-blue-800 border border-blue-300"
                    }`}
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <h1 className="text-2xl md:text-3xl font-bold mb-2 text-gray-900">
                {product.tonnage} {acType} {product.modelNumber}
              </h1>

              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center bg-blue-50 px-2 py-1 rounded">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < getStarNumber(product.starRating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                  <span className="ml-1 text-sm font-medium text-gray-700">{product.starRating}</span>
                </div>
                <span className="text-sm text-blue-600 hover:underline cursor-pointer">142 Ratings</span>
              </div>

              <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <div className="text-lg text-gray-500 line-through mb-1">MRP: ₹{product.mrp ? product.mrp.toLocaleString() : '---'}</div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">Price: ₹{product.price ? product.price.toLocaleString() : '---'}</div>
                  <div className="text-green-600 font-medium mb-2">
                    You Save: ₹{product.mrp && product.price ? (product.mrp - product.price).toLocaleString() : '---'}
                    {product.mrp && product.price ? ` (${Math.round(((product.mrp - product.price) / product.mrp) * 100)}% off)` : ''}
                  </div>
                  <div className="text-green-600 font-medium flex items-center gap-1">
                    <Check className="h-4 w-4" />
                    <span>Inclusive of all taxes</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    EMI starts at ₹{product.price ? Math.round(product.price / 12).toLocaleString() : '---'}/month
                  </div>
                </div>

              {/* Key highlights */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-3 text-gray-900">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <ChevronRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Delivery options */}
              <div className="mb-6 border border-gray-200 rounded-lg p-4">
                <div className="flex items-start gap-3 mb-3">
                  <Truck className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">Delivery Options</div>
                    <div className="text-sm text-gray-600">Free standard delivery in 2-4 business days</div>
                    <div className="text-sm text-gray-600">Express delivery available</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900">Warranty</div>
                    <div className="text-sm text-gray-600">1 year comprehensive warranty</div>
                    <div className="text-sm text-gray-600">5 years on compressor</div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="space-y-3">
                <WhatsAppInquiry
                  productName={`${brand} ${product.tonnage} ${product.starRating} ${acType}`}
                  modelNumber={product.modelNumber}
                  price={product.price}
                  className="w-full"
                />
                
                <Button asChild variant="outline" className="w-full gap-2">
                  <a
                    href={`https://wa.me/919331962120?text=${encodeURIComponent(
                      `Hi Venus Appliances Kolkata, I would like an installation quote for ${brand} ${product.tonnage} ${acType} (Model: ${product.modelNumber}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Zap className="h-4 w-4" />
                    Request Installation Quote
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Product details tabs */}
          <div className="border-t border-gray-200 p-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-xl font-bold mb-4 text-gray-900">Product Details</h2>
              <div className="prose prose-sm text-gray-600">
                <p>{product.description}</p>
                <h3 className="text-lg font-semibold mt-6 mb-2">Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Brand</span>
                      <span className="text-gray-600">{brand}</span>
                    </div>
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Model</span>
                      <span className="text-gray-600">{product.modelNumber}</span>
                    </div>
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Type</span>
                      <span className="text-gray-600">{acType}</span>
                    </div>
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Cooling Capacity</span>
                      <span className="text-gray-600">{formatCoolingCapacity(product.coolingCapacity) || '---'}</span>
                    </div>
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Gas Type</span>
                      <span className="text-gray-600">{product.gasType || '---'}</span>
                    </div>
                    {product.indoorUnitDimensions && (
                      <div className="flex">
                        <span className="w-40 font-medium text-gray-700">Indoor Unit Size</span>
                        <span className="text-gray-600">{product.indoorUnitDimensions}</span>
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Capacity</span>
                      <span className="text-gray-600">{product.tonnage}</span>
                    </div>
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Energy Rating</span>
                      <span className="text-gray-600">{product.starRating}</span>
                    </div>
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Inverter</span>
                      <span className="text-gray-600">{product.inverter === 'inverter' ? 'Yes' : 'No'}</span>
                    </div>
                    {product.outdoorUnitDimensions && (
                      <div className="flex">
                        <span className="w-40 font-medium text-gray-700">Outdoor Unit Size</span>
                        <span className="text-gray-600">{product.outdoorUnitDimensions}</span>
                      </div>
                    )}
                    {product.airWing && (
                      <div className="flex">
                        <span className="w-40 font-medium text-gray-700">Air Wing</span>
                        <span className="text-gray-600">{product.airWing}</span>
                      </div>
                    )}
                    {product.specialFeatures && (
                      <div className="flex">
                        <span className="w-40 font-medium text-gray-700">Special Features</span>
                        <span className="text-gray-600">{Array.isArray(product.specialFeatures) ? product.specialFeatures.join(", ") : product.specialFeatures}</span>
                      </div>
                    )}
                    <div className="flex">
                      <span className="w-40 font-medium text-gray-700">Product Link</span>
                      {product.productUrl ? (
                        <a href={product.productUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">View Details</a>
                      ) : (
                        <span className="text-gray-600">---</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </Layout>
  );
};

export default ProductDetailsPage;
