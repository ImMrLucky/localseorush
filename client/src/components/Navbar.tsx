import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/generated_images/logo_with_green_background_and_white_runner.png";

export default function Navbar() {
  const scrollToAudit = () => {
    const element = document.getElementById("audit-form");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <img 
            src={logoImage} 
            alt="Local SEO Rush Logo" 
            className="h-10 w-10 rounded-md object-cover"
          />
          <span className="font-bold text-xl tracking-tight text-primary">
            Local SEO Rush
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#process" className="hover:text-primary transition-colors">Process</a>
          <a href="#why-us" className="hover:text-primary transition-colors">Why Us</a>
        </div>

        <Button 
          onClick={scrollToAudit}
          className="bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          Free Audit
        </Button>
      </div>
    </nav>
  );
}
