import { useState } from 'react';

type SubmitStatus = 'idle' | 'success' | 'error';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    eventType: '',
    message: '',
    newsletter: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement;
    const value = target.type === 'checkbox' ? target.checked : target.value;
    setFormData((prev) => ({ ...prev, [target.name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) return;
    if (formData.message.length > 500) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const body = new URLSearchParams();
      body.append('firstName', formData.firstName);
      body.append('lastName', formData.lastName);
      body.append('email', formData.email);
      body.append('phone', formData.phone);
      body.append('eventType', formData.eventType);
      body.append('message', formData.message);
      body.append('newsletter', formData.newsletter ? 'Yes' : 'No');

      const res = await fetch('https://readdy.ai/api/form/d6ug72m7ipaugi04l930', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      if (res.ok) {
        setSubmitStatus('success');
        setFormData({ firstName: '', lastName: '', email: '', phone: '', eventType: '', message: '', newsletter: false });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-form" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-14">

          {/* ── Left column: Contact Details ── */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Contact Details</h2>
              <p className="text-gray-500 text-sm">
                Reach out directly or fill in the form and we&apos;ll get back to you within 24 hours.
              </p>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="ri-phone-line text-2xl text-teal-400"></i>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Phone</p>
                <a
                  href="tel:+16563477380"
                  className="text-gray-900 font-bold text-base hover:text-teal-500 transition-colors"
                >
                  +1 656-347-7380
                </a>
                <p className="text-xs text-gray-400 mt-0.5">Mon–Fri: 8:00 AM – 5:00 PM</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="ri-mail-line text-2xl text-teal-400"></i>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Email</p>
                <a
                  href="mailto:info@popprotents.com"
                  className="text-gray-900 font-bold text-base hover:text-teal-500 transition-colors"
                >
                  info@popprotents.com
                </a>
              </div>
            </div>

            {/* Follow Us */}
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Follow Us</p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/popprotents/"
                  target="_blank"
                  rel="nofollow"
                  className="w-11 h-11 bg-gray-100 hover:bg-teal-400 rounded-xl flex items-center justify-center transition-colors group cursor-pointer"
                >
                  <i className="ri-facebook-fill text-xl text-gray-500 group-hover:text-white"></i>
                </a>
                <a
                  href="https://www.instagram.com/popprotents"
                  target="_blank"
                  rel="nofollow"
                  className="w-11 h-11 bg-gray-100 hover:bg-teal-400 rounded-xl flex items-center justify-center transition-colors group cursor-pointer"
                >
                  <i className="ri-instagram-line text-xl text-gray-500 group-hover:text-white"></i>
                </a>
                <a
                  href="https://www.linkedin.com/company/popprotents"
                  target="_blank"
                  rel="nofollow"
                  className="w-11 h-11 bg-gray-100 hover:bg-teal-400 rounded-xl flex items-center justify-center transition-colors group cursor-pointer"
                >
                  <i className="ri-linkedin-fill text-xl text-gray-500 group-hover:text-white"></i>
                </a>
              </div>
            </div>
          </div>

          {/* ── Right column: Enquiry Form ── */}
          <div className="lg:col-span-3 bg-gray-50 rounded-2xl p-8">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">Send an Enquiry</h2>

            <form data-readdy-form onSubmit={handleSubmit} className="space-y-5">
              {/* First + Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    First Name <span className="text-teal-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="Jane"
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                    Last Name <span className="text-teal-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Smith"
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email Address <span className="text-teal-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="jane@example.com"
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
              </div>

              {/* Event Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Event Type
                </label>
                <div className="relative">
                  <select
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    className="w-full appearance-none px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent cursor-pointer text-gray-700"
                  >
                    <option value="">Select event type</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Festival">Festival</option>
                    <option value="Corporate Event">Corporate Event</option>
                    <option value="Private Party">Private Party</option>
                    <option value="Other">Other</option>
                  </select>
                  <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Message <span className="text-teal-500">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  maxLength={500}
                  rows={4}
                  placeholder="Tell us about your event: date, location, guest count, and any special requirements..."
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent resize-none"
                ></textarea>
                <p className="text-right text-xs text-gray-400 mt-1">
                  {formData.message.length}/500
                </p>
              </div>

              {/* Newsletter checkbox */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 accent-teal-400 cursor-pointer flex-shrink-0"
                />
                <span className="text-sm text-gray-600">
                  Subscribe to our newsletter for latest news &amp; updates
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-teal-400 hover:bg-teal-500 text-white py-3.5 rounded-lg font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {/* Status */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg text-teal-700 text-sm">
                  Thank you! Your enquiry has been sent. We&apos;ll get back to you within 24 hours.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                  Something went wrong. Please try again or email us directly.
                </div>
              )}

              {/* Privacy note */}
              <p className="text-xs text-gray-400 leading-relaxed">
                By submitting this form, you have read and understood our Privacy Policy and consent to the processing of your personal data.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
