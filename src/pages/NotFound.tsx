import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Home, Search, Phone } from "lucide-react";

const NotFound = () => {
  return (
    <Layout>
      <SEO
        title="Page Not Found | Venus Appliances Kolkata"
        description="The requested page could not be found. Browse our Air Conditioners, Visi Coolers, Deep Freezers, and Water Geysers in Kolkata."
      />
      <div className="min-h-[65vh] flex items-center justify-center bg-gradient-to-b from-blue-50/50 to-white px-4 py-16">
        <div className="max-w-lg w-full text-center bg-white rounded-3xl shadow-lg border border-gray-100 p-8 sm:p-12">
          <div className="text-6xl font-black text-blue-600 mb-3">404</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">
            Page Not Found
          </h1>
          <p className="text-gray-600 text-sm sm:text-base mb-8 leading-relaxed">
            The page or product link you visited may have moved. Explore our complete catalog of ACs, Visi Coolers, Deep Freezers, and Water Geysers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold">
              <Link to="/">
                <Home className="h-4 w-4 mr-2" /> Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-blue-600 text-blue-700 hover:bg-blue-50 font-semibold">
              <Link to="/gallery">
                <Search className="h-4 w-4 mr-2" /> Browse AC Gallery
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold">
              <Link to="/contact">
                <Phone className="h-4 w-4 mr-2" /> Contact Store
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
