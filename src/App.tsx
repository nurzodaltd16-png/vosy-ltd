import { 
  Hammer, 
  Mail, 
  MapPin, 
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

// Custom images
import commercialHero from './assets/images/vose_commercial_hero_1782323704706.jpg';
import residentialScaffold from './assets/images/vose_residential_scaffold_1782323718646.jpg';

const WhatsAppIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    className={className} 
    fill="currentColor"
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-11.997c-.161-.264-.561-.424-1.161-.723-.6-.3-3.541-1.748-4.091-1.948-.55-.2-1-.3-1.4.3-.4.6-1.55 1.946-1.9 2.345-.35.4-.7.45-1.3.15-.6-.3-2.533-1.033-4.825-3.078-1.783-1.59-2.987-3.553-3.337-4.152-.35-.6-.038-.924.262-1.222.27-.268.6-.7.9-1.047.3-.347.4-.6.6-.997.2-.4.1-.75-.05-1.048-.15-.3-1.4-3.374-1.917-4.624-.504-1.218-1.015-1.053-1.4-1.073l-1.197-.023c-.415 0-1.09.156-1.662.782-.572.625-2.184 2.133-2.184 5.2 0 3.067 2.231 6.031 2.54 6.446.31.414 4.389 6.702 10.635 9.403 1.486.643 2.647 1.026 3.551 1.314 1.493.474 2.852.408 3.924.248 1.193-.178 3.541-1.446 4.041-2.84.5-1.394.5-2.589.35-2.839-.15-.25-.55-.4-1.15-.7z"/>
  </svg>
);

export default function App() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800 font-sans selection:bg-amber-500 selection:text-white antialiased flex flex-col justify-between py-8 px-4 sm:px-6">
      
      <div className="max-w-2xl mx-auto w-full space-y-8 my-auto">
        
        {/* Simple Brand Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex p-3.5 bg-stone-900 text-amber-400 rounded-2xl shadow-md border border-stone-800">
            <Hammer className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-stone-950 font-display uppercase">
              Vose Build Ltd
            </h1>
            <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">
              London Building Contractors • NW10
            </p>
          </div>
        </div>

        {/* Dynamic Showcase of the two provided images side by side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative h-64 rounded-2xl overflow-hidden shadow-sm group">
            <img 
              src={residentialScaffold} 
              alt="Vose building site scaffolding" 
              className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-left">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">Residential Site</span>
              <span className="text-xs text-white font-medium">Scaffolding and structural prep</span>
            </div>
          </div>

          <div className="relative h-64 rounded-2xl overflow-hidden shadow-sm group">
            <img 
              src={commercialHero} 
              alt="Vose masonry site work" 
              className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 text-left">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">Bespoke Brickwork</span>
              <span className="text-xs text-white font-medium">Accurate structural masonry</span>
            </div>
          </div>
        </div>

        {/* Minimalist Contact Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6 text-left">
          
          <div className="space-y-3">
            <h2 className="text-xl font-extrabold text-stone-950 font-display">
              Simple, Honest Local Builders
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              We specialize in straightforward domestic building work: rear extensions, loft conversions, structural steel installations, brickwork, and reinforced concrete groundworks.
            </p>
          </div>

          {/* Quick Contact CTAs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a 
              href="https://wa.me/447377419674" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl transition duration-200 text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-sm"
              id="whatsapp-button"
            >
              <WhatsAppIcon className="w-5 h-5 fill-white shrink-0" />
              <span>WhatsApp Chat</span>
            </a>
            
            <a 
              href="mailto:vosebuildltd@gmail.com"
              className="bg-stone-900 hover:bg-stone-800 text-white font-bold py-3.5 px-4 rounded-xl transition duration-200 text-xs uppercase tracking-wider flex items-center justify-center gap-2.5 shadow-sm"
              id="email-button"
            >
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Send Email</span>
            </a>
          </div>

          {/* Clean metadata/legal verification info */}
          <div className="pt-6 border-t border-stone-100 space-y-4 text-xs text-stone-500 font-medium">
            
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                Registered Seat: <strong className="text-stone-800 font-semibold">Flat 13 Prospect House, North Circular Road, London, NW10 7GH</strong>
              </span>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span>Active Private Limited Company registered in England &amp; Wales</span>
                <p className="flex items-center gap-1.5 font-semibold text-stone-700">
                  <span>Company No. 16669336</span>
                  <span className="text-stone-300">|</span>
                  <a 
                    href="https://find-and-update.company-information.service.gov.uk/company/16669336" 
                    target="_blank" 
                    referrerPolicy="no-referrer"
                    className="hover:text-amber-600 transition inline-flex items-center gap-1 underline underline-offset-2"
                  >
                    <span>Companies House</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Understated minimalist Footer */}
      <footer className="text-center text-[10px] text-stone-400 pt-8 max-w-xl mx-auto w-full">
        <p>© 2026 Vose Build Ltd. Co. No. 16669336. London NW10.</p>
      </footer>

      {/* Floating WhatsApp Chat Widget */}
      <a 
        href="https://wa.me/447377419674" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-xl z-50 transition duration-300 transform hover:scale-110 flex items-center justify-center group"
        title="Chat on WhatsApp"
        id="whatsapp-floating-button"
      >
        <WhatsAppIcon className="w-6 h-6 fill-white" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-out text-xs font-bold whitespace-nowrap font-display uppercase tracking-wider">
          Chat
        </span>
      </a>

    </div>
  );
}
