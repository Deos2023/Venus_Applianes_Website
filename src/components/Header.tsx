import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const next = window.scrollY > 50;
        setScrolled((prev) => (prev === next ? prev : next));
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", path: "/", hasDropdown: false },
    { name: "Gallery", path: "/gallery", hasDropdown: false },
    { name: "About", path: "/about", hasDropdown: false },
    { name: "Contact", path: "/contact", hasDropdown: false },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg border-b border-gray-200/70"
            : "bg-gradient-to-r from-blue-900/90 to-blue-800/90 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
            {/* Logo Section */}
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-3 group"
              aria-label="Venus Appliances Homepage"
            >
              <div className="relative">
                <div className="flex items-center justify-center transition-all duration-300">
                  <img
                    src="/lovable-uploads/venus-logo.webp"
                    alt="Venus Appliances Kolkata"
                    width="180"
                    height="64"
                    decoding="async"
                    className="h-14 sm:h-16 lg:h-20 w-auto object-contain drop-shadow-lg scale-110"
                  />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-300 pointer-events-none" />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-2 xl:gap-4" aria-label="Main navigation">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`relative px-4 xl:px-6 py-2 xl:py-3 rounded-2xl font-medium text-sm xl:text-base transition-all duration-200 group ${
                    scrolled
                      ? "text-gray-800 hover:text-blue-600 hover:bg-blue-50/70"
                      : "text-white hover:text-blue-200 hover:bg-white/15"
                  }`}
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-0" />
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.name}
                    {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
                  </span>
                  <div className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-8 group-hover:-translate-x-1/2 transition-all duration-200 rounded-full z-10" />
                  <div className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10" />
                </Link>
              ))}
            </nav>

            {/* Contact Info & CTA - Desktop */}
            <div className="hidden xl:flex items-center gap-4">
              <div className="flex items-center gap-4 text-sm">
                <a
                  href="tel:+919331962120"
                  className={`flex items-center gap-2 transition-transform duration-200 hover:scale-105 ${
                    scrolled ? "text-gray-700" : "text-blue-100"
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${scrolled ? "bg-blue-50" : "bg-white/10"}`}>
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-medium">93319 62120</span>
                </a>
                <div className={`w-px h-5 ${scrolled ? "bg-gray-300" : "bg-white/30"}`} />
                <a
                  href="mailto:venusapplianceskol@gmail.com"
                  className={`flex items-center gap-2 transition-transform duration-200 hover:scale-105 ${
                    scrolled ? "text-gray-700" : "text-blue-100"
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${scrolled ? "bg-blue-50" : "bg-white/10"}`}>
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <span className="font-medium hidden 2xl:inline">venusapplianceskol@gmail.com</span>
                  <span className="font-medium 2xl:hidden">Email</span>
                </a>
              </div>
              <Button
                asChild
                size="lg"
                className={`font-medium transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl rounded-2xl px-4 xl:px-6 ${
                  scrolled
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                    : "bg-white text-blue-700 hover:bg-blue-50"
                }`}
              >
                <Link to="/contact">Get Quote</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMenuOpen((o) => !o)}
                aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isMenuOpen}
                className={`p-2 sm:p-3 rounded-2xl transition-all duration-200 active:scale-95 ${
                  scrolled
                    ? "text-gray-800 hover:bg-blue-50 hover:text-blue-600"
                    : "text-white hover:bg-white/15"
                }`}
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className={`lg:hidden animate-fade-in ${
              scrolled
                ? "bg-white/95 backdrop-blur-xl border-t border-gray-100/50"
                : "bg-blue-900/95 backdrop-blur-xl border-t border-white/10"
            }`}
          >
            <nav className="max-w-7xl mx-auto px-4 py-6 sm:py-8" aria-label="Mobile navigation">
              <div className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 sm:px-6 py-3 sm:py-4 rounded-2xl transition-all duration-200 font-medium text-base ${
                      scrolled
                        ? "text-gray-800 hover:bg-blue-50/70 hover:text-blue-600"
                        : "text-white hover:bg-white/15"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{item.name}</span>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Mobile Contact Info */}
              <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10 space-y-4 sm:space-y-6">
                <a
                  href="tel:+919331962120"
                  className={`flex items-center gap-3 sm:gap-4 px-4 sm:px-6 text-sm ${
                    scrolled ? "text-gray-700" : "text-blue-100"
                  }`}
                >
                  <div className={`p-2 rounded-xl ${scrolled ? "bg-blue-50" : "bg-white/10"}`}>
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="font-medium">93319 62120</span>
                </a>
                <a
                  href="mailto:venusapplianceskol@gmail.com"
                  className={`flex items-center gap-3 sm:gap-4 px-4 sm:px-6 text-sm ${
                    scrolled ? "text-gray-700" : "text-blue-100"
                  }`}
                >
                  <div className={`p-2 rounded-xl ${scrolled ? "bg-blue-50" : "bg-white/10"}`}>
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="font-medium break-all">venusapplianceskol@gmail.com</span>
                </a>
                <div className="px-4 sm:px-6">
                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-2xl py-3 sm:py-4"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Link to="/contact">Get Quote</Link>
                  </Button>
                </div>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Spacer to prevent content overlap */}
      <div className="h-14 sm:h-16 lg:h-20" />
    </>
  );
};

export default Header;
