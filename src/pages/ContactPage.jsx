import { useState } from 'react';
import { Check } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import { buildWhatsAppUrl, STUDIO_INFO } from '../data/studio';

const LOOKING_OPTIONS = ['Yes', 'No'];
const LOCATION_OPTIONS = ['Ahmedabad', 'Gandhinagar', 'Kalol', 'Vavol', 'Other'];
const TIMELINE_OPTIONS = [
  'Immediately!',
  'in 10-15 days!',
  '1-3 Month',
  '3-6 Month',
  'Not sure yet!',
];
const PROPERTY_TYPES = ['2 BHK', '3 BHK', '4 BHK', '5 BHK', 'Commercial'];
const BUDGET_OPTIONS = [
  'Rs. 7.49 Lakhs - Rs. 10 Lakhs',
  'Rs. 10 Lakhs - Rs. 15 Lakhs',
  'Rs. 15 Lakhs - Rs. 20 Lakhs',
  'Rs. 20 Lakhs & above',
];

const ESTIMATE_HIGHLIGHTS = [
  '15+ Years of Industry Expertise',
  'End-to-End Interior Design & Execution',
  '100% Customer Satisfaction Guaranteed',
  'Trusted By Happy And Satisfied Clients',
  'Personalized Solution For Every Budget',
];

const initialForm = {
  activelyLooking: '',
  siteLocation: '',
  otherLocation: '',
  siteName: '',
  timeline: '',
  propertyType: '',
  budget: '',
  name: '',
  phone: '',
  notes: '',
};

function OptionGroup({
  label,
  options,
  value,
  onSelect,
  error,
  layoutClass = 'flex flex-wrap gap-2',
  pillClass = 'rounded-full px-4 py-2',
}) {
  return (
    <div>
      <p className="text-[13.5px] font-medium text-[#1F1A16]">
        {label} <span className="text-[#957836]">*</span>
      </p>
      <div className={`mt-2.5 ${layoutClass}`}>
        {options.map((option) => {
          const isSelected = value === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => onSelect(option)}
              aria-pressed={isSelected}
              className={`cursor-pointer border text-[13px] font-medium transition-all duration-200 ${pillClass} ${
                isSelected
                  ? 'border-[#211B16] bg-[#211B16] text-[#FBF4EC] shadow-xs'
                  : 'border-[#957836]/25 bg-[#FBF4EC]/70 text-[#1F1A16] hover:border-[#957836] hover:bg-[#F3E8DA]'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
      {error && <p className="mt-1.5 text-xs font-medium text-[#957836]">{error}</p>}
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.activelyLooking) {
      nextErrors.activelyLooking = 'Please select Yes or No.';
    }
    if (!form.siteLocation) {
      nextErrors.siteLocation = 'Please select your site location.';
    } else if (form.siteLocation === 'Other' && !form.otherLocation.trim()) {
      nextErrors.otherLocation = 'Please enter your site location.';
    }
    if (!form.siteName.trim()) {
      nextErrors.siteName = 'Please enter your site or project name.';
    }
    if (!form.timeline) {
      nextErrors.timeline = 'Please select your preferred timeline.';
    }
    if (!form.propertyType) {
      nextErrors.propertyType = 'Please select a property type.';
    }
    if (!form.budget) {
      nextErrors.budget = 'Please select your estimated budget.';
    }
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const resolvedLocation =
      form.siteLocation === 'Other' ? form.otherLocation.trim() : form.siteLocation;

    const lines = [
      'Hello CASA Interior Studio — Free Price Estimate Inquiry',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Actively Looking: ${form.activelyLooking}`,
      `Site Location: ${resolvedLocation}`,
      `Site Name: ${form.siteName.trim()}`,
      `Timeline: ${form.timeline}`,
      `Property Type: ${form.propertyType}`,
      `Budget: ${form.budget}`,
    ];

    if (form.notes.trim()) {
      lines.push(`Additional Notes: ${form.notes.trim()}`);
    }

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
    setForm(initialForm);
  };

  const inputBase =
    'mt-2 w-full rounded-xl border border-[#957836]/25 bg-[#FBF4EC]/65 px-4 py-2.5 text-sm text-[#1F1A16] placeholder:text-[#4A433B]/55 focus:border-[#957836] focus:bg-[#FFFDF9] focus:outline-none transition-colors';

  return (
    <>
      <PageMeta
        title="Contact & Free Estimate — CASA Interior Studio | Interior Design Studio"
        description="Get a free price estimate and book a consultation with CASA Interior Studio, an interior design studio in Ahmedabad & Gandhinagar."
      />

      <div className="mx-auto max-w-[1320px] px-5 pt-28 pb-16 md:px-10 md:pt-32 md:pb-20 lg:px-12">
        <Reveal>
          <div className="border-b border-[#957836]/25 pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#957836]">
              Consultation &amp; Estimate
            </p>
            <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h1 className="font-serif text-4xl font-medium text-[#1F1A16] md:text-5xl">
                Get Free Price Estimate
              </h1>
              <p className="max-w-md text-[15px] leading-relaxed text-[#4A433B]">
                Share your property details and budget below to receive a tailored estimate directly on WhatsApp.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-9">
          {/* Estimate & Consultation Form */}
          <div className="lg:col-span-7">
            <Reveal className="h-full">
              {submittedUrl && (
                <div
                  role="status"
                  className="mb-6 rounded-2xl border border-[#957836]/40 bg-[#F3E8DA] p-6"
                >
                  <p className="font-serif text-2xl font-medium text-[#1F1A16]">
                    Thank you, your estimate request is ready.
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A433B]">
                    Your project details have been prepared for WhatsApp. If WhatsApp did not open automatically, click below to send.
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#211B16] px-6 py-2.5 text-xs font-medium text-[#FBF4EC] transition-colors hover:bg-[#957836]"
                  >
                    Open Prefilled WhatsApp Message &rarr;
                  </a>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex h-full flex-col justify-between space-y-6 rounded-2xl border border-[#957836]/20 bg-[#FFFDF9] p-6 shadow-[0_6px_24px_rgba(31,26,22,0.04)] sm:p-8"
              >
                <div className="space-y-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#957836]">
                      Project Scope
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-medium text-[#1F1A16]">
                      Tell us about your space
                    </h2>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <OptionGroup
                      label="Are you actively looking for interior designing?"
                      options={LOOKING_OPTIONS}
                      value={form.activelyLooking}
                      onSelect={(val) => setField('activelyLooking', val)}
                      error={errors.activelyLooking}
                    />

                    <div>
                      <label
                        htmlFor="contact-site-name"
                        className="block text-[13.5px] font-medium text-[#1F1A16]"
                      >
                        What is your site name? <span className="text-[#957836]">*</span>
                      </label>
                      <input
                        id="contact-site-name"
                        name="siteName"
                        type="text"
                        value={form.siteName}
                        onChange={(e) => setField('siteName', e.target.value)}
                        placeholder="Apartment, society, or villa name"
                        className={inputBase}
                        required
                      />
                      {errors.siteName && (
                        <p className="mt-1 text-xs font-medium text-[#957836]">{errors.siteName}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <OptionGroup
                      label="Site Location"
                      options={LOCATION_OPTIONS}
                      value={form.siteLocation}
                      onSelect={(val) => setField('siteLocation', val)}
                      error={errors.siteLocation}
                    />
                    {form.siteLocation === 'Other' && (
                      <div className="mt-3">
                        <input
                          type="text"
                          value={form.otherLocation}
                          onChange={(e) => setField('otherLocation', e.target.value)}
                          placeholder="Enter your city / site location"
                          className={inputBase}
                          aria-label="Other site location"
                        />
                        {errors.otherLocation && (
                          <p className="mt-1 text-xs font-medium text-[#957836]">
                            {errors.otherLocation}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <OptionGroup
                    label="Property Type"
                    options={PROPERTY_TYPES}
                    value={form.propertyType}
                    onSelect={(val) => setField('propertyType', val)}
                    error={errors.propertyType}
                  />

                  <div className="border-t border-[#957836]/15 pt-6">
                    <OptionGroup
                      label="Timeline to start a project"
                      options={TIMELINE_OPTIONS}
                      value={form.timeline}
                      onSelect={(val) => setField('timeline', val)}
                      error={errors.timeline}
                    />
                  </div>

                  <OptionGroup
                    label="What is your budget?"
                    options={BUDGET_OPTIONS}
                    value={form.budget}
                    onSelect={(val) => setField('budget', val)}
                    error={errors.budget}
                    layoutClass="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    pillClass="rounded-xl px-4 py-3 text-left"
                  />

                  <div className="grid gap-5 border-t border-[#957836]/15 pt-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13.5px] font-medium text-[#1F1A16]"
                      >
                        Name <span className="text-[#957836]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setField('name', e.target.value)}
                        placeholder="Your full name"
                        className={inputBase}
                        required
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-[#957836]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[13.5px] font-medium text-[#1F1A16]"
                      >
                        Phone number <span className="text-[#957836]">*</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setField('phone', e.target.value)}
                        placeholder="Your 10-digit WhatsApp number"
                        className={inputBase}
                        required
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-medium text-[#957836]">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-[13.5px] font-medium text-[#4A433B]"
                    >
                      Additional Notes (Optional)
                    </label>
                    <textarea
                      id="contact-notes"
                      name="notes"
                      rows={2}
                      value={form.notes}
                      onChange={(e) => setField('notes', e.target.value)}
                      placeholder="Specific rooms, style preferences, or possession date..."
                      className={`${inputBase} resize-none`}
                    />
                  </div>
                </div>

                <div className="flex flex-col items-start justify-between gap-3 border-t border-[#957836]/15 pt-5 sm:flex-row sm:items-center">
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-[#211B16] px-8 py-3.5 text-center text-xs font-medium tracking-[0.06em] text-[#FBF4EC] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#957836] sm:w-auto"
                  >
                    Get Free Estimate via WhatsApp &rarr;
                  </button>
                  <span className="text-xs text-[#4A433B]">
                    Direct studio response via WhatsApp
                  </span>
                </div>
              </form>
            </Reveal>
          </div>

          {/* Highlights, Studio Details & Map */}
          <div className="lg:col-span-5">
            <Reveal delay={80} className="h-full">
              <div className="flex h-full flex-col gap-6">
                <div className="rounded-2xl border border-[#957836]/20 bg-[#F3E8DA] p-6 sm:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#957836]">
                    Studio Promise
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[#1F1A16]">
                    Why CASA Interior Studio
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {ESTIMATE_HIGHLIGHTS.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[14px] text-[#1F1A16]">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#957836]/15 text-[#957836]">
                          <Check className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                        </span>
                        <span className="font-medium leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#957836]/20 bg-[#FFFDF9] p-6 sm:p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#957836]">
                    Visit or Reach Out
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[#1F1A16]">
                    Studio Details
                  </h2>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A433B]">
                        Phone
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#1F1A16]">{STUDIO_INFO.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A433B]">
                        Email
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#1F1A16]">{STUDIO_INFO.email}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A433B]">
                        Studio Address
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#1F1A16]">{STUDIO_INFO.address}</dd>
                    </div>
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4A433B]">
                        Instagram
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={STUDIO_INFO.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#1F1A16] transition-colors hover:text-[#957836]"
                        >
                          {STUDIO_INFO.instagramHandle}
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="min-h-[220px] flex-1 overflow-hidden rounded-2xl border border-[#957836]/25 bg-[#F3E8DA]">
                  <iframe
                    title="CASA Interior Studio Ahmedabad Location"
                    src="https://maps.google.com/maps?q=Sindhu%20Bhavan%20Road,%20Bodakdev,%20Ahmedabad&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[220px] w-full border-0"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </>
  );
}
