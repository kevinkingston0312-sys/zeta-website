import {
  Cpu,
  PanelTop,
  Gauge,
  Network,
  Bot,
  Zap,
  ArrowRight,
  CheckCircle2,
  Workflow,
  ShieldCheck,
  Headset,
  Wrench,
} from 'lucide-react';
import { SERVICES, type PageId } from '@/lib/constants';

interface ServicesProps {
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

const PROCESS = [
  {
    icon: Workflow,
    title: 'Consult & Audit',
    desc: 'We study your process, identify bottlenecks, and map the automation opportunity.',
  },
  {
    icon: Wrench,
    title: 'Design & Build',
    desc: 'Custom engineering, panel fabrication, and software development in-house.',
  },
  {
    icon: ShieldCheck,
    title: 'Commission & Validate',
    desc: 'On-site installation, testing, and validation against your quality standards.',
  },
  {
    icon: Headset,
    title: 'Support & Optimize',
    desc: 'AMC, remote monitoring, and continuous improvement to keep you ahead.',
  },
];

export default function Services({ onNavigate }: ServicesProps) {
  return (
    <div className="bg-white">
      {/* Page header */}
      <section className="relative pt-32 pb-20 bg-primary-700 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/28265032/pexels-photo-28265032.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Industrial control panel wiring"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 to-primary-800/70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-fadeIn">
          <span className="text-sm font-semibold tracking-wider text-accent-500 uppercase">
            Our Services
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-white tracking-tight font-heading">
            Automation solutions for every stage of your plant
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200 leading-relaxed">
            Whether you&apos;re modernizing a legacy line or building a greenfield
            smart factory, we have the engineering depth to deliver it
            end-to-end.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon];
            const reversed = index % 2 === 1;
            return (
              <div
                key={service.id}
                className={`grid gap-10 lg:grid-cols-2 items-center ${
                  reversed ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-600">
                      {Icon && <Icon className="h-7 w-7 text-accent-500" />}
                    </div>
                    <span className="text-sm font-semibold tracking-wider text-accent-500 uppercase">
                      Service {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-steel-900 font-heading">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-steel-600 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-accent-500 mt-0.5 flex-shrink-0" />
                        <span className="text-steel-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => onNavigate('query')}
                    className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                  >
                    Request this service
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[340px] group">
                  <img
                    src={getServiceImage(service.id)}
                    alt={service.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-900/50 to-transparent" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-lightbg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-semibold tracking-wider text-accent-500 uppercase">
              How We Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-steel-900 font-heading">
              A proven four-step delivery model
            </h2>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-2xl border border-steel-200 bg-white p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute -top-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent-500 text-sm font-bold text-white">
                  {index + 1}
                </div>
                <step.icon className="h-8 w-8 text-primary-600" />
                <h3 className="mt-4 text-lg font-semibold text-steel-900 font-heading">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-steel-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary-700">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white font-heading">
            Not sure which service fits your need?
          </h2>
          <p className="mt-4 text-slate-200">
            Reach out and our engineers will recommend the right approach for
            your plant &mdash; no obligation.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent-500 px-7 py-3.5 text-sm font-semibold text-white hover:bg-accent-600 transition-colors"
          >
            Talk to an Engineer
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}

function getServiceImage(id: string): string {
  const images: Record<string, string> = {
    plc: 'https://images.pexels.com/photos/33427061/pexels-photo-33427061.jpeg?auto=compress&cs=tinysrgb&w=1200',
    panel:
      'https://images.pexels.com/photos/28265032/pexels-photo-28265032.jpeg?auto=compress&cs=tinysrgb&w=1200',
    drives:
      'https://images.pexels.com/photos/19841115/pexels-photo-19841115.jpeg?auto=compress&cs=tinysrgb&w=1200',
    iot: 'https://images.pexels.com/photos/36423820/pexels-photo-36423820.jpeg?auto=compress&cs=tinysrgb&w=1200',
    robotics:
      'https://images.pexels.com/photos/34207359/pexels-photo-34207359.jpeg?auto=compress&cs=tinysrgb&w=1200',
    energy:
      'https://images.pexels.com/photos/14319099/pexels-photo-14319099.jpeg?auto=compress&cs=tinysrgb&w=1200',
  };
  return images[id] ?? images.plc;
}
