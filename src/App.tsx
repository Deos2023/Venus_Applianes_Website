import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, lazy } from "react";
import HomePage from "./pages/HomePage";
import GlobalContactButtons from "./components/GlobalContactButtons";
import ScrolltoTop from "./components/ScrolltoTop";
import ErrorBoundary from "./components/ErrorBoundary";

const Toaster = lazy(() =>
  import("@/components/ui/toaster").then((m) => ({ default: m.Toaster }))
);

const TypeSelectionPage = lazy(() => import("./pages/TypeSelectionPage"));
const BrandSelectionPage = lazy(() => import("./pages/BrandSelectionPage"));
const InverterSelectionPage = lazy(() => import("./pages/InverterSelectionPage"));
const TonnageSelectionPage = lazy(() => import("./pages/TonnagePage"));
const StarSelectionPage = lazy(() => import("./pages/StarSelectionPage"));
const ProductResultsPage = lazy(() => import("./pages/ProductResultsPage"));
const BrandPage = lazy(() => import("./pages/BrandPage"));
const ACDetailsPage = lazy(() => import("./pages/ACDetailsPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const AppliancesPage = lazy(() => import("./pages/AppliancesPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ProductDetailsPage = lazy(() => import("./pages/ProductDetailsPage"));
const GeyserBrandSelectionPage = lazy(() => import("./pages/geysers/GeyserBrandSelectionPage"));
const GeyserTypeSelectionPage = lazy(() => import("./pages/geysers/GeyserTypeSelectionPage"));
const GeyserStarSelectionPage = lazy(() => import("./pages/geysers/GeyserStarSelectionPage"));
const GeyserCapacitySelectionPage = lazy(() => import("./pages/geysers/GeyserCapacitySelectionPage"));
const GeyserResultsPage = lazy(() => import("./pages/geysers/GeyserResultsPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

const LoadingSpinner = () => (
  <div className="flex min-h-screen items-center justify-center">
    <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600" />
  </div>
);

const App = () => (
  <BrowserRouter
    future={{
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    }}
  >
    <ScrolltoTop />
    <GlobalContactButtons />
    <Suspense fallback={null}>
      <Toaster />
    </Suspense>
    <ErrorBoundary componentName="AppRoot">
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/select-type" element={<TypeSelectionPage />} />
          <Route path="/select-brand/:type" element={<BrandSelectionPage />} />
          <Route path="/select-inverter/:type/:brand" element={<InverterSelectionPage />} />
          <Route path="/select-tonnage/:type/:brand/:inverter" element={<TonnageSelectionPage />} />
          <Route path="/select-star/:type/:brand/:inverter/:tonnage" element={<StarSelectionPage />} />
          <Route path="/products/:type/:brand/:inverter/:tonnage/:star?" element={<ProductResultsPage />} />
          <Route path="/brand/:brandName" element={<BrandPage />} />
          <Route path="/brand/:brandName/ton/:tonValue/star/:starRating" element={<ACDetailsPage />} />
          <Route path="/product/:id" element={<ProductDetailsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/appliances" element={<AppliancesPage />} />
          <Route path="/appliances/:category" element={<AppliancesPage />} />
          <Route path="/geysers" element={<GeyserBrandSelectionPage />} />
          <Route path="/geysers/:brand" element={<GeyserTypeSelectionPage />} />
          <Route path="/geysers/:brand/:type" element={<GeyserStarSelectionPage />} />
          <Route path="/geysers/:brand/:type/:star" element={<GeyserCapacitySelectionPage />} />
          <Route path="/geysers/:brand/:type/:star/:capacity" element={<GeyserResultsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  </BrowserRouter>
);

export default App;
