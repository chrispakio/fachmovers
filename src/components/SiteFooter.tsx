interface SiteFooterProps {
  onNavigatePath: (path: string) => void;
}

export function SiteFooter({ onNavigatePath }: SiteFooterProps) {
  const linkClass =
    'text-xs text-slate-600 hover:text-slate-900 transition-colors text-left cursor-pointer';

  return (
    <footer className="border-t border-slate-200 bg-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-3">
            <button
              type="button"
              onClick={() => onNavigatePath('/')}
              aria-label="Fach Movers & Logistics Ltd Home"
              className="inline-flex items-center cursor-pointer"
            >
              <img
                src="/assets/aistudio/FACH-MOVERS-LOGO_57529f48.png"
                alt="Fach Movers & Logistics Ltd"
                className="h-14 w-auto object-contain"
              />
            </button>
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              Licensed Kenyan residential, corporate, and long-distance moving carrier operating hydraulic-tailgate enclosed trucks across Nairobi, Mombasa, Kitengela, and all 47 counties.
            </p>
            <div className="pt-2 text-xs text-[#0044b8] font-semibold space-y-1 font-mono tabular-nums">
              <div>+254 704 440 831</div>
              <div className="font-sans text-slate-700 font-medium">info@fachmovers.com</div>
            </div>
          </div>

          {/* Core Pages */}
          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-900">Company</h3>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={() => onNavigatePath('/about')} className={linkClass}>
                  About Fach Movers
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/pricing')} className={linkClass}>
                  Pricing & Rate Card
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/quote')} className={linkClass}>
                  Instant Quote Calculator
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/book')} className={linkClass}>
                  Book a Move
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/contact')} className={linkClass}>
                  Contact & Offices
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/blog')} className={linkClass}>
                  Relocation Guides
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-900">Moving Divisions</h3>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={() => onNavigatePath('/services')} className={linkClass}>
                  All Moving Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/services/residential-moving')} className={linkClass}>
                  Residential Moving
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/services/office-corporate-relocation')} className={linkClass}>
                  Office & Corporate Relocation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/services/long-distance-relocation')} className={linkClass}>
                  Long-Distance Relocation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/services/furniture-removal-transportation')} className={linkClass}>
                  Furniture Transportation
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/services/packing-unpacking')} className={linkClass}>
                  Packing & Unpacking
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/services/specialised-moving-solutions')} className={linkClass}>
                  Specialised Rigging & Storage
                </button>
              </li>
            </ul>
          </div>

          {/* Regional Hubs */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-900">Kenya Hubs & Corridors</h3>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={() => onNavigatePath('/best-movers-in-kenya')} className={linkClass}>
                  Best Movers in Kenya
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/movers-in-nairobi')} className={linkClass}>
                  Movers in Nairobi
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/house-movers-in-nairobi')} className={linkClass}>
                  House Movers in Nairobi
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/office-movers-in-nairobi')} className={linkClass}>
                  Office Movers in Nairobi
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/movers-in-mombasa')} className={linkClass}>
                  Movers in Mombasa
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/movers-in-kitengela')} className={linkClass}>
                  Movers in Kitengela
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigatePath('/long-distance-movers-kenya')} className={linkClass}>
                  Long-Distance Movers Kenya
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>
            Nairobi (Westlands & Embakasi) · Mombasa (Ivory & Kigress) · Kitengela (Old Naivas)
          </span>
          <span>© {new Date().getFullYear()} Fach Movers & Logistics Ltd</span>
        </div>
      </div>
    </footer>
  );
}
