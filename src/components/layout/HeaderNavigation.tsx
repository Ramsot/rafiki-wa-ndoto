import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, Globe } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

export function HeaderNavigation() {
  const { photographer, series, language, setLanguage } = usePortfolio();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!photographer) return null;

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const toggleLang = () => setLanguage(language === "en" ? "sw" : "en");

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="relative w-full py-4">
      <div className="flex items-center justify-between">
        {/* Logo / Title */}
        <Link to="/" className="flex-shrink-0 z-50">
          <h1 className="font-sans text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground hover:opacity-80 transition-opacity">
            {photographer.name}
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <nav>
            <ul className="flex items-center gap-6">
              <li>
                <Link 
                  to="/about" 
                  className={`text-sm font-medium transition-colors hover:text-primary ${isActive("/about") ? "text-primary" : "text-muted-foreground"}`}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/stories" 
                  className={`text-sm font-medium transition-colors hover:text-primary ${isActive("/stories") ? "text-primary" : "text-muted-foreground"}`}
                >
                  Stories
                </Link>
              </li>
              {series.map((s) => (
                <li key={s.id}>
                  <Link
                    to={`/series/${s.slug}`}
                    className={`text-sm font-medium transition-colors hover:text-primary ${isActive(`/series/${s.slug}`) ? "text-primary" : "text-muted-foreground"}`}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  to="/volunteer" 
                  className={`text-sm font-medium transition-colors hover:text-primary ${isActive("/volunteer") ? "text-primary" : "text-muted-foreground"}`}
                >
                  Volunteer
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-3 pl-6 border-l">
            <button 
              onClick={toggleLang}
              className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <Globe className="h-4 w-4" />
              {language.toUpperCase()}
            </button>
            <Link to="/donate">
              <Button size="sm" className="font-semibold">Donate</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-4">
          <Link to="/donate">
            <Button size="sm" variant="default">Donate</Button>
          </Link>
          
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <SheetHeader>
                <SheetTitle className="text-left">Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <Link
                    to="/about"
                    onClick={handleNavClick}
                    className="text-lg font-medium hover:text-primary"
                  >
                    About Us
                  </Link>
                  <Link
                    to="/stories"
                    onClick={handleNavClick}
                    className="text-lg font-medium hover:text-primary"
                  >
                    Stories
                  </Link>
                  {series.map((s) => (
                    <Link
                      key={s.id}
                      to={`/series/${s.slug}`}
                      onClick={handleNavClick}
                      className="text-lg font-medium hover:text-primary pl-4 border-l-2 border-transparent hover:border-primary"
                    >
                      {s.title}
                    </Link>
                  ))}
                  <Link
                    to="/volunteer"
                    onClick={handleNavClick}
                    className="text-lg font-medium hover:text-primary"
                  >
                    Volunteer
                  </Link>
                </div>

                <div className="mt-auto pt-8 border-t space-y-4">
                  <button 
                    onClick={toggleLang}
                    className="flex items-center gap-2 text-base font-medium"
                  >
                    <Globe className="h-5 w-5" />
                    Switch to {language === "en" ? "Swahili" : "English"}
                  </button>
                  
                  <div className="flex flex-col gap-2 text-sm text-muted-foreground">
                    <a href={`mailto:${photographer.contact.email}`} className="hover:text-foreground">
                      {photographer.contact.email}
                    </a>
                    <a href={`tel:${photographer.contact.phone}`} className="hover:text-foreground">
                      {photographer.contact.phone}
                    </a>
                  </div>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}
