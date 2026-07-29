import { Cog, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY, type PageId } from '@/lib/constants';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-primary-700 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-steel-600">
                <Cog className="h-5 w-5 text-accent-500" />
              </div>
              <div>
                <div className="text-base font-bold text-white leading-none font-heading">
                  ZETA
                </div>
                <div className="text-[9px] font-medium tracking-[0.2em] text-accent-500 uppercase">
                  Industrial Solutions
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 max-w-xs">
              {COMPANY.tagline}. Delivering end-to-end industrial automation
              solutions across Tamil Nadu and beyond.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5 font-heading">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm">
              {([
                ['home', 'Home'],
                ['services', 'Services'],
                ['contact', 'Contact Us'],
                ['query', 'Request a Quote'],
              ] as [PageId, string][]).map(([id, label]) => (
                <li key={id}>
                  <button
                    onClick={() => onNavigate(id)}
                    className="flex items-center gap-2 hover:text-accent-500 transition-colors group"
                  >
                    <ArrowRight className="h-3 w-3 text-accent-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5 font-heading">
              Services
            </h4>
            <ul className="space-y-3 text-sm">
              <li>PLC &amp; SCADA Automation</li>
              <li>Control Panel Manufacturing</li>
              <li>Drives &amp; Motion Control</li>
              <li>Industrial IoT &amp; Industry 4.0</li>
              <li>Robotics &amp; Material Handling</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-5 font-heading">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-accent-500 mt-0.5 flex-shrink-0" />
                <span>{COMPANY.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-accent-500 mt-0.5 flex-shrink-0" />
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="hover:text-accent-500 transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-accent-500 mt-0.5 flex-shrink-0" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="hover:text-accent-500 transition-colors"
                >
                  {COMPANY.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {COMPANY.name}. All rights
            reserved.
          </p>
          <p className="text-xs text-slate-400">
            Managed by {COMPANY.mdName} &middot; {COMPANY.mdPhoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
