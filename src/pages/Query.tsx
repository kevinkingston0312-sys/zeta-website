import { useState, FormEvent } from 'react';
import {
  User,
  Mail,
  Phone,
  Building2,
  MessageSquare,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, COMPANY, type PageId } from '@/lib/constants';

interface QueryProps {
  onNavigate: (page: PageId) => void;
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function Query({ onNavigate }: QueryProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const attachment = formData.get("attachment") as File;
    const payload = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      company: String(formData.get('company') ?? '').trim(),
      service: String(formData.get('service') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }
    const submitData = new FormData();

submitData.append("access_key", "5c7d92f5-be78-4255-a8e5-05a2b12ccf61");
submitData.append("subject", "New Query from Zeta Industrial Solutions");

Object.entries(payload).forEach(([key, value]) => {
  submitData.append(key, value);
});

if (attachment && attachment.size > 0) {
  submitData.append("attachment", attachment);
}

const response = await fetch("https://api.web3forms.com/submit", {
  method: "POST",
  body: submitData,
});
    const result = await response.json();
    if(!result.success){
      setStatus('error');
      setErrorMsg('Failed to send your query. Please try again.');
      return;
    }
    setStatus("success");
setErrorMsg("");
form.reset();
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative pt-32 pb-20 bg-primary-700 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/34526423/pexels-photo-34526423.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt="Technician repairing control panel"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950 to-primary-800/70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 animate-fadeIn">
          <span className="text-sm font-semibold tracking-wider text-accent-500 uppercase">
            Submit a Query
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-white tracking-tight font-heading">
            Tell us about your automation project
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-200 leading-relaxed">
            Share a few details and our engineering team will get back to you
            with a tailored proposal &mdash; typically within one business day.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              <div className="rounded-2xl bg-primary-700 p-7 text-slate-200">
                <h3 className="text-lg font-semibold text-white font-heading">
                  Why reach out?
                </h3>
                <ul className="mt-5 space-y-4 text-sm">
                  {[
                    'Free initial consultation and site visit',
                    'Detailed proposal with timeline and costing',
                    'No-obligation assessment of your automation needs',
                    'Direct access to our engineering team',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent-500 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-steel-200 bg-lightbg p-7">
                <h3 className="text-sm font-semibold text-steel-900 uppercase tracking-wider font-heading">
                  Prefer to talk?
                </h3>
                <p className="mt-3 text-sm text-steel-600">
                  Call our office or reach the Managing Director directly.
                </p>
                <div className="mt-4 space-y-3 text-sm">
                  <a
                    href={`tel:${COMPANY.phone}`}
                    className="flex items-center gap-2 text-steel-700 hover:text-accent-600 font-medium"
                  >
                    <Phone className="h-4 w-4 text-accent-500" />
                    {COMPANY.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${COMPANY.mdPhone}`}
                    className="flex items-center gap-2 text-steel-700 hover:text-accent-600 font-medium"
                  >
                    <User className="h-4 w-4 text-accent-500" />
                    {COMPANY.mdName} &middot; {COMPANY.mdPhoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Form card */}
            <div className="lg:col-span-2">
              {status === 'success' ? (
                <div className="rounded-2xl border border-green-200 bg-green-50 p-10 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 mx-auto">
                    <CheckCircle2 className="h-9 w-9 text-white" />
                  </div>
                  <h2 className="mt-5 text-2xl font-bold text-steel-900 font-heading">
                    Query submitted successfully
                  </h2>
                  <p className="mt-3 text-steel-600 max-w-md mx-auto">
                    Thank you for reaching out to {COMPANY.name}. Our team will
                    review your request and respond shortly.
                  </p>
                  <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={() => setStatus('idle')}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-steel-300 bg-white px-6 py-3 text-sm font-semibold text-steel-700 hover:bg-lightbg transition-colors"
                    >
                      Submit another query
                    </button>
                    <button
                      onClick={() => onNavigate('home')}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                    >
                      Back to home
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-steel-200 bg-white p-8 shadow-sm"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Full Name"
                      name="name"
                      icon={User}
                      required
                      placeholder="Your name"
                    />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      icon={Mail}
                      required
                      placeholder="you@company.com"
                    />
                    <Field
                      label="Phone"
                      name="phone"
                      type="tel"
                      icon={Phone}
                      placeholder="+91 ..."
                    />
                    <Field
                      label="Company"
                      name="company"
                      icon={Building2}
                      placeholder="Company name"
                    />
                  </div>

                  <div className="mt-5">
                    <label className="block text-sm font-medium text-steel-700 mb-1.5">
                      Service of Interest
                    </label>
                    <div className="relative">
                      <select
                        name="service"
                        className="w-full appearance-none rounded-lg border border-steel-300 bg-white px-4 py-3 pr-10 text-sm text-steel-700 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition"
                        defaultValue=""
                      >
                        <option value="">Select a service (optional)</option>
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Other">Other / Not sure</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-5">
                    <label className="block text-sm font-medium text-steel-700 mb-1.5">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-5 w-5 text-steel-400" />
                      <textarea
                        name="message"
                        required
                        rows={5}
                        placeholder="Describe your project, current setup, or the problem you'd like to solve..."
                        className="w-full rounded-lg border border-steel-300 bg-white pl-10 pr-4 py-3 text-sm text-steel-700 placeholder:text-steel-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition resize-none"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
  <label className="block text-sm font-medium text-steel-700 mb-2">
    Attach File
  </label>

  <input
    type="file"
    name="attachment"
    accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
    className="block w-full text-sm text-steel-700
      file:mr-4 file:py-2 file:px-4
      file:rounded-lg file:border-0
      file:bg-accent-500 file:text-white
      file:cursor-pointer hover:file:bg-accent-600"
  />
</div>

                  {status === 'error' && (
                    <div className="mt-5 flex items-start gap-3 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                      <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-accent-600/20 hover:bg-accent-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Query
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = 'text',
  icon: Icon,
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  icon: React.ComponentType<{ className?: string }>;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-steel-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="relative">
        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-steel-400" />
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          className="w-full rounded-lg border border-steel-300 bg-white pl-10 pr-4 py-3 text-sm text-steel-700 placeholder:text-steel-400 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition"
        />
      </div>
    </div>
  );
}
