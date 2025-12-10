import { Link } from "wouter";
import logoImage from "@assets/circle-logo_1765319100826.png";
import ContactModal from "@/components/ContactModal";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={logoImage} 
                alt="Local SEO Rush Logo" 
                className="h-8 w-8 rounded object-cover"
              />
              <span className="font-bold text-xl text-white">Local SEO Rush</span>
            </div>
            <p className="text-slate-400 max-w-sm">
              Helping local businesses thrive in the digital age with proven SEO strategies and transparent reporting.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Local SEO</li>
              <li>Google Ads</li>
              <li>Content Marketing</li>
              <li>Link Building</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <ContactModal>
                  <button className="hover:text-primary text-left">Contact</button>
                </ContactModal>
              </li>
              <li>
                <Link href="/privacy-policy">
                  <a className="hover:text-primary">Privacy Policy</a>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Local SEO Rush. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
