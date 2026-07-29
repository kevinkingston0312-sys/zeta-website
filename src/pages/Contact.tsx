import {
  MapPin,
  Phone,
  Mail,
  User,
  Clock,
  ArrowRight,
  Building2,
  MessageSquare,
} from 'lucide-react';
import { COMPANY, type PageId } from '@/lib/constants';

interface ContactProps {
  onNavigate: (page: PageId) => void;
}

export default function Contact({ onNavigate }: ContactProps) {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-primary-700 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/10871929/pexels-photo-10871929.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Technician inspecting electrical panels"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 to-primary-800/70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-fadeIn">
          <span className="text-sm font-semibold tracking-wider text-accent-500 uppercase">
            Contact Us
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-white tracking-tight font-heading">
            Let&apos;s build something reliable together
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200 leading-relaxed">
            Reach us by phone, email, or in person at our Trichy office. We
            respond to every enquiry &mdash; usually within one business day.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <ContactCard
              icon={MapPin}
              title="Visit Us"
              lines={[COMPANY.address]}
            />
            <ContactCard
              icon={Phone}
              title="Call Us"
              lines={[COMPANY.phoneDisplay, COMPANY.mdPhoneDisplay]}
              href={`tel:${COMPANY.phone}`}
            />
            <ContactCard
              icon={Mail}
              title="Email Us"
              lines={[COMPANY.email]}
              href={`mailto:${COMPANY.email}`}
            />
          </div>

          {/* MD highlight + map */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-steel-200 bg-lightbg p-8">
              <div className="flex items-center gap-2 text-accent-500 mb-4">
                <User className="h-5 w-5" />
                <span className="text-sm font-semibold tracking-wider uppercase">
                  Managing Director
                </span>
              </div>
              <div className="flex items-center gap-5">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-600 text-xl font-bold text-accent-500">
                  {COMPANY.mdName.charAt(0)}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-steel-900 font-heading">
                    {COMPANY.mdName}
                  </h3>
                  <p className="text-sm text-steel-500">
                    Managing Director, {COMPANY.name}
                  </p>
                  <a
                    href={`tel:${COMPANY.mdPhone}`}
                    className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-accent-600 hover:text-accent-500"
                  >
                    <Phone className="h-4 w-4" />
                    {COMPANY.mdPhoneDisplay}
                  </a>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-steel-200 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="flex items-center gap-2 text-steel-500 mb-1">
                    <Building2 className="h-4 w-4" />
                    Office
                  </div>
                  <p className="text-steel-700 font-medium">{COMPANY.address}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-steel-500 mb-1">
                    <Clock className="h-4 w-4" />
                    Hours
                  </div>
                  <p className="text-steel-700 font-medium">
                    Mon&ndash;Sat, 9am&ndash;6pm
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-xl border border-steel-200 min-h-[320px]">
              <iframe
                title="Zeta Industrial Solutions location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=78.6267%2C10.7239%2C78.7067%2C10.8039&layer=mapnik&marker=10.7639%2C78.6667"
                className="w-full h-full min-h-[320px] border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Quick enquiry CTA */}
          <div className="mt-12 rounded-2xl bg-primary-700 p-10 text-center">
            <MessageSquare className="h-8 w-8 text-accent-500 mx-auto" />
            <h2 className="mt-4 text-2xl font-bold text-white font-heading">
              Have a project in mind?
            </h2>
            <p className="mt-3 text-slate-200 max-w-xl mx-auto">
              Fill out our detailed query form and our engineering team will
              prepare a tailored proposal for you.
            </p>
            <button
              onClick={() => onNavigate('query')}
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-7 py-3.5 text-sm font-semibold text-white hover:bg-accent-600 transition-colors"
            >
              Submit a Query
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  lines,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: string[];
  href?: string;
}) {
  const content = (
    <div className="group h-full rounded-2xl border border-steel-200 bg-white p-8 shadow-sm hover:shadow-xl hover:border-accent-300 transition-all">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 group-hover:bg-accent-500 transition-colors">
        <Icon className="h-6 w-6 text-accent-500 group-hover:text-white transition-colors" />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-steel-900 font-heading">{title}</h3>
      <div className="mt-2 space-y-1">
        {lines.map((line) => (
          <p key={line} className="text-steel-600">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="block h-full">
      {content}
    </a>
  ) : (
    content
  );
}
