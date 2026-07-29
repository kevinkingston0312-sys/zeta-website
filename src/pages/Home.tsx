import {
  ArrowRight,
  Cpu,
  PanelTop,
  Gauge,
  Network,
  Bot,
  Zap,
  ShieldCheck,
  TrendingUp,
  Clock,
  Users,
  CheckCircle2,
} from 'lucide-react';
import { COMPANY, SERVICES, type PageId } from '@/lib/constants';

interface HomeProps {
  onNavigate: (page: PageId) => void;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  PanelTop,
  Gauge,
  Network,
  Bot,
  Zap,
};

const STATS = [
  { icon: Clock, value: '10+', label: 'Years of Experience' },
  { icon: Users, value: '250+', label: 'Projects Delivered' },
  { icon: TrendingUp, value: '98%', label: 'Client Retention' },
  { icon: ShieldCheck, value: '24/7', label: 'Support Coverage' },
];

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/38336747/pexels-photo-38336747.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Automated beverage bottling factory"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-900/90 to-primary-800/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-950 via-transparent to-primary-950/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-2xl animate-fadeIn">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-accent-500 uppercase mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500 animate-pulse" />
              Trusted Industrial Automation Partner
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight font-heading">
              Engineering Tomorrow&apos;s{' '}
              <span className="text-accent-500">Automation</span>, Today
            </h1>
            <p className="mt-6 text-lg text-slate-200 leading-relaxed max-w-xl">
              From PLC programming to smart factory integration, {COMPANY.name}{' '}
              delivers end-to-end automation solutions that boost productivity,
              cut downtime, and future-proof your operations.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('query')}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent-500 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-accent-600/25 hover:bg-accent-600 transition-all hover:scale-[1.02]"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center rounded-lg border border-slate-400/40 bg-primary-900/40 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-white hover:bg-primary-800 hover:border-slate-400 transition-colors"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-primary-800/80 bg-primary-950/80 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-primary-800">
              {STATS.map((stat) => (
                <div key={stat.label} className="py-6 px-4 text-center">
                  <stat.icon className="h-5 w-5 text-accent-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white font-heading">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About / Intro */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/17842843/pexels-photo-17842843.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Engineer inspecting industrial electrical system"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
              </div>
              <div className="absolute -mt-16 ml-8 hidden lg:block rounded-xl bg-primary-600 px-6 py-5 shadow-xl max-w-[220px]">
                <div className="text-3xl font-bold text-accent-500 font-heading">10+</div>
                <div className="text-sm text-slate-200 mt-1">
                  Years powering industries across Tamil Nadu
                </div>
              </div>
            </div>
            <div className="animate-slideUp">
              <span className="text-sm font-semibold tracking-wider text-accent-500 uppercase">
                Who We Are
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-steel-900 leading-tight font-heading">
                A Trichy-based automation partner built on precision and trust
              </h2>
              <p className="mt-5 text-steel-600 leading-relaxed">
                Founded in {COMPANY.founded}, {COMPANY.name} has grown into one
                of the region&apos;s most dependable industrial automation
                providers. We design, build, and maintain control systems for
                manufacturers across the automotive, food &amp; beverage, and
                process industries.
              </p>
              <p className="mt-4 text-steel-600 leading-relaxed">
                Under the leadership of our Managing Director,{' '}
                {COMPANY.mdName}, our team blends deep engineering expertise
                with a hands-on, customer-first approach &mdash; delivering
                solutions that keep your lines running.
              </p>
              <ul className="mt-7 space-y-3">
                {[
                  'Turnkey automation projects from concept to commissioning',
                  'In-house panel manufacturing and quality testing',
                  'Round-the-clock on-site support and AMC services',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-accent-500 mt-0.5 flex-shrink-0" />
                    <span className="text-steel-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-24 bg-lightbg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-semibold tracking-wider text-accent-500 uppercase">
              What We Do
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-steel-900 font-heading">
              Comprehensive automation services
            </h2>
            <p className="mt-4 text-steel-600">
              Six core capabilities that cover every stage of your automation
              journey &mdash; from the first sensor to the cloud dashboard.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = ICONS[service.icon];
              return (
                <button
                  key={service.id}
                  onClick={() => onNavigate('services')}
                  className="group text-left rounded-2xl border border-steel-200 bg-white p-7 shadow-sm hover:shadow-xl hover:border-accent-300 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-600 group-hover:bg-accent-500 transition-colors">
                    {Icon && <Icon className="h-6 w-6 text-accent-500 group-hover:text-white transition-colors" />}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-steel-900 font-heading">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-steel-600 leading-relaxed">
                    {service.short}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-600 group-hover:gap-2.5 transition-all">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/34222005/pexels-photo-34222005.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Industrial robotic arm"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-950/90" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight font-heading">
            Ready to automate your next big idea?
          </h2>
          <p className="mt-5 text-lg text-slate-200 max-w-2xl mx-auto">
            Tell us about your project and our engineers will get back to you
            with a tailored proposal &mdash; usually within one business day.
          </p>
          <button
            onClick={() => onNavigate('query')}
            className="mt-9 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-accent-600/25 hover:bg-accent-600 transition-all hover:scale-[1.02]"
          >
            Start Your Project
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </section>
    </div>
  );
}
