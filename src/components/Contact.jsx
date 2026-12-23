import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Edit3,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

const INITIAL_FORM = {
  name: '',
  company: '',
  phone: '',
  email: '',
  details: '',
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone number.';
  } else if (values.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.details.trim()) {
    errors.details = 'Please describe your project requirements.';
  } else if (values.details.trim().length < 10) {
    errors.details = 'Please include a bit more detail (at least 10 characters).';
  }

  return errors;
}

function buildEnquiryMessage(values) {
  const lines = [
    'Hello B.S.R. Engineering Works,',
    '',
    'I would like to request a quotation with the following details:',
    `Name: ${values.name.trim()}`,
  ];

  if (values.company.trim()) {
    lines.push(`Company: ${values.company.trim()}`);
  }

  lines.push(`Phone: ${values.phone.trim()}`);
  lines.push(`Email: ${values.email.trim()}`);
  lines.push(`Service Required: ${values.service}`);
  lines.push('');
  lines.push('Project Details:');
  lines.push(values.details.trim());

  return lines.join('\n');
}

export default function Contact({ selectedService, onServiceChange }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);
  const [copied, setCopied] = useState(false);

  const activeService = SITE_CONFIG.services.includes(selectedService)
    ? selectedService
    : SITE_CONFIG.services[0];

  const handleChange = (event) => {
    const { name, value } = event.target;
    if (name === 'service') {
      if (onServiceChange) onServiceChange(value);
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setCopied(false);
    setSubmittedEnquiry({ ...formData, service: activeService });
  };

  const handleCopy = async () => {
    if (!submittedEnquiry) return;
    const message = buildEnquiryMessage(submittedEnquiry);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const whatsappDirectUrl = getWhatsAppUrl();
  const enquiryMessage = submittedEnquiry
    ? buildEnquiryMessage(submittedEnquiry)
    : '';
  const whatsappEnquiryUrl = submittedEnquiry
    ? getWhatsAppUrl(enquiryMessage)
    : whatsappDirectUrl;
  const mailtoEnquiryUrl = submittedEnquiry
    ? `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
        `Quote Enquiry: ${submittedEnquiry.service} - ${submittedEnquiry.name.trim()}`
      )}&body=${encodeURIComponent(enquiryMessage)}`
    : `mailto:${SITE_CONFIG.email}`;

  return (
    <section
      id="contact"
      className="w-full bg-[#F2F4F7] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading & Contact Details Card */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow text-[#64748B]">Get a Quote</span>
            <h2 className="mt-3.5 font-display text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#101C2C] sm:text-[38px] lg:text-[40px]">
              Have a Project in Mind?
            </h2>
            <p className="mt-4 text-[14.5px] leading-[1.68] text-[#5A6778]">
              Share your engineering requirements, component drawings, or
              job-work volume with our team in Bhiwadi. We will review your
              specifications and respond promptly.
            </p>

            {/* Contact Info Card */}
            <div className="mt-8 overflow-hidden rounded-[6px] border border-[#DDE3EC] bg-white shadow-[0_1px_2px_rgba(16,28,44,0.04)]">
              <div className="divide-y divide-[#E8EDF4]">
                {/* Location */}
                <div className="flex items-start gap-4 px-5 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-[#5A6778]">
                    <MapPin className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.08em] text-[#64748B] uppercase">
                      Workshop Location
                    </p>
                    <p className="mt-1 text-[13.5px] leading-[1.55] text-[#1E293B]">
                      {SITE_CONFIG.addressFull}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 px-5 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-[#5A6778]">
                    <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.08em] text-[#64748B] uppercase">
                      Phone
                    </p>
                    <p className="mt-1 text-[14px] font-medium text-[#1E293B]">
                      {SITE_CONFIG.phoneDisplay}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 px-5 py-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#E2E8F0] bg-[#F4F6F9] text-[#5A6778]">
                    <Mail className="h-[18px] w-[18px]" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.08em] text-[#64748B] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-1 inline-block text-[14px] font-medium text-[#1E293B] transition-colors hover:text-[#F28C28] break-all"
                    >
                      {SITE_CONFIG.emailDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button Row */}
              <div className="border-t border-[#E8EDF4] bg-[#F8FAFC] p-4">
                <a
                  id="contact-whatsapp-btn"
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#101C2C] px-5 py-3.5 text-[13.5px] font-semibold text-white transition-all duration-200 hover:bg-[#1B2C42] active:translate-y-px"
                >
                  <MessageSquare
                    className="h-4 w-4 text-[#F28C28]"
                    strokeWidth={2.2}
                  />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Quote Request Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-[#DDE3EC] bg-white p-6 shadow-[0_2px_8px_rgba(16,28,44,0.04)] sm:p-9">
              {!submittedEnquiry ? (
                <form id="quote-form" onSubmit={handleSubmit} noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-[12.5px] font-semibold text-[#101C2C]"
                      >
                        Name <span className="text-[#F28C28]">*</span>
                      </label>
                      <input
                        id="quote-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className={`mt-2 w-full rounded-[4px] border bg-white px-4 py-3 text-[14px] text-[#101C2C] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#CBD5E1] focus:border-[#F28C28]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Company Name */}
                    <div>
                      <label
                        htmlFor="quote-company"
                        className="block text-[12.5px] font-semibold text-[#101C2C]"
                      >
                        Company Name
                      </label>
                      <input
                        id="quote-company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Organization or firm name"
                        className="mt-2 w-full rounded-[4px] border border-[#CBD5E1] bg-white px-4 py-3 text-[14px] text-[#101C2C] placeholder:text-[#94A3B8] transition-colors focus:border-[#F28C28] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-[12.5px] font-semibold text-[#101C2C]"
                      >
                        Phone <span className="text-[#F28C28]">*</span>
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98XXX XXXXX"
                        className={`mt-2 w-full rounded-[4px] border bg-white px-4 py-3 text-[14px] text-[#101C2C] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#CBD5E1] focus:border-[#F28C28]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-[12.5px] font-semibold text-[#101C2C]"
                      >
                        Email <span className="text-[#F28C28]">*</span>
                      </label>
                      <input
                        id="quote-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={`mt-2 w-full rounded-[4px] border bg-white px-4 py-3 text-[14px] text-[#101C2C] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-[#CBD5E1] focus:border-[#F28C28]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service Required */}
                  <div className="mt-5">
                    <label
                      htmlFor="quote-service"
                      className="block text-[12.5px] font-semibold text-[#101C2C]"
                    >
                      Service Required
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      value={activeService}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-[4px] border border-[#CBD5E1] bg-white px-4 py-3 text-[14px] text-[#101C2C] transition-colors focus:border-[#F28C28] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25"
                    >
                      {SITE_CONFIG.services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Project Details */}
                  <div className="mt-5">
                    <label
                      htmlFor="quote-details"
                      className="block text-[12.5px] font-semibold text-[#101C2C]"
                    >
                      Project Details <span className="text-[#F28C28]">*</span>
                    </label>
                    <textarea
                      id="quote-details"
                      name="details"
                      rows={5}
                      required
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Describe material grade, tolerances, batch quantity, or delivery timeline..."
                      className={`mt-2 w-full resize-y rounded-[4px] border bg-white px-4 py-3 text-[14px] text-[#101C2C] placeholder:text-[#94A3B8] transition-colors focus:outline-none focus:ring-2 focus:ring-[#F28C28]/25 ${
                        errors.details
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[#CBD5E1] focus:border-[#F28C28]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {/* Submit Bar */}
                  <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      id="quote-submit-btn"
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#F28C28] px-7 py-3.5 text-[14px] font-semibold text-[#101C2C] transition-all duration-200 hover:bg-[#DC7B1B] active:translate-y-px cursor-pointer"
                    >
                      Send Enquiry
                      <Send className="h-4 w-4" strokeWidth={2.2} />
                    </button>
                    <p className="text-[12.5px] text-[#64748B]">
                      Direct response from our Bhiwadi engineering desk.
                    </p>
                  </div>
                </form>
              ) : (
                /* Client-side Enquiry Dispatch Panel (no fake backend submission) */
                <div className="animate-fade-up">
                  <div className="flex items-start gap-3.5 rounded-[5px] border border-[#F28C28]/30 bg-[#FFF7ED] p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
                    <div>
                      <h3 className="font-display text-[16px] font-bold text-[#101C2C]">
                        Your enquiry is ready to send
                      </h3>
                      <p className="mt-1 text-[13.5px] leading-[1.55] text-[#475569]">
                        This website runs without a backend server, so nothing has
                        been transmitted yet. Choose WhatsApp or Email below to
                        send your prepared enquiry directly.
                      </p>
                    </div>
                  </div>

                  {/* Preview Summary */}
                  <div className="mt-6 rounded-[4px] border border-[#DDE3EC] bg-[#F8FAFC] p-5">
                    <p className="text-[11px] font-bold tracking-[0.1em] text-[#64748B] uppercase">
                      Prepared Enquiry Summary
                    </p>
                    <pre className="mt-3 whitespace-pre-wrap font-sans text-[13.5px] leading-[1.6] text-[#1E293B]">
                      {enquiryMessage}
                    </pre>
                  </div>

                  {/* Working Action Buttons */}
                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <a
                      id="enquiry-send-whatsapp"
                      href={whatsappEnquiryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#101C2C] px-5 py-3.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1C2E45]"
                    >
                      <MessageSquare className="h-4 w-4 text-[#F28C28]" />
                      Send via WhatsApp
                    </a>
                    <a
                      id="enquiry-send-email"
                      href={mailtoEnquiryUrl}
                      className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-[#F28C28] px-5 py-3.5 text-[13.5px] font-semibold text-[#101C2C] transition-colors hover:bg-[#DC7B1B]"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email Client
                    </a>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECF2] pt-4">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#334155] transition-colors hover:text-[#101C2C] cursor-pointer"
                    >
                      <Copy className="h-4 w-4" />
                      {copied ? 'Copied to clipboard' : 'Copy enquiry text'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedEnquiry(null)}
                      className="inline-flex items-center gap-2 text-[13px] font-medium text-[#334155] transition-colors hover:text-[#F28C28] cursor-pointer"
                    >
                      <Edit3 className="h-4 w-4" />
                      Edit details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
