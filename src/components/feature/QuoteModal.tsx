import { useState, useEffect } from 'react';
import { useQuoteModal } from '../../context/QuoteModalContext';

type SubmitStatus = 'idle' | 'success' | 'error';

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  productInterest: '',
  eventDate: '',
  eventLocation: '',
  guestCount: '',
  message: '',
};

export default function QuoteModal() {
  const { isOpen, closeModal } = useQuoteModal();
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setStatus('idle');
      setForm(initialForm);
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [closeModal]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) return;

    setIsSubmitting(true);
    try {
      const body = new URLSearchParams();
      Object.entries(form).forEach(([k, v]) => body.append(k, v));

      const res = await fetch('https://readdy.ai/api/form/d6ug9l7b245v7h34obj0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });

      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center p-4"
      onClick={closeModal}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>

      {/* Modal */}
      <div
        className="relative z-10 bg-gray-900 rounded-2xl w-full max-w-2xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Teal accent top bar */}
        <div className="h-1 w-full bg-gradient-to-r from-teal-400 to-teal-600 rounded-t-2xl"></div>

        {/* Header */}
        <div className="px-8 pt-7 pb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white mb-1">Get a Quote</h2>
            <p className="text-gray-400 text-sm">
              Tell us about your event and we&apos;ll get back to you within 24 hours
            </p>
          </div>
          <button
            onClick={closeModal}
            className="w-9 h-9 flex-shrink-0 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors cursor-pointer mt-0.5"
          >
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        {/* Success State */}
        {status === 'success' ? (
          <div className="px-8 pb-10 pt-6 text-center">
            <div className="w-16 h-16 bg-teal-400/20 rounded-full flex items-center justify-center mx-auto mb-5">
              <i className="ri-check-line text-3xl text-teal-400"></i>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Request Received!</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Thank you! We&apos;ve received your request and will be in touch within 24 hours.
            </p>
            <button
              onClick={closeModal}
              className="bg-teal-400 hover:bg-teal-500 text-white px-8 py-3 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <form
            data-readdy-form
            onSubmit={handleSubmit}
            className="px-8 pb-8 space-y-4"
          >
            {/* Row 1: First + Last Name */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  First Name <span className="text-teal-400">*</span>
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  placeholder="Jane"
                  className="w-full bg-white/10 text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  Last Name <span className="text-teal-400">*</span>
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Smith"
                  className="w-full bg-white/10 text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Row 2: Email + Phone */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  Email Address <span className="text-teal-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="jane@example.com"
                  className="w-full bg-white/10 text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full bg-white/10 text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Product Interest */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                Product Interest
              </label>
              <div className="relative">
                <select
                  name="productInterest"
                  value={form.productInterest}
                  onChange={handleChange}
                  className="w-full appearance-none bg-white/10 text-white border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 cursor-pointer"
                >
                  <option value="" className="bg-gray-900">Select a product</option>
                  <option value="Standard Stretch Tents" className="bg-gray-900">Standard Stretch Tents</option>
                  <option value="Custom Stretch Tents" className="bg-gray-900">Custom Stretch Tents</option>
                  <option value="Printed Stretch Tents" className="bg-gray-900">Printed Stretch Tents</option>
                  <option value="Bespoke Decor" className="bg-gray-900">Bespoke Decor</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            {/* Row 3: Event Date + Event Location */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  Event Date
                </label>
                <input
                  type="date"
                  name="eventDate"
                  value={form.eventDate}
                  onChange={handleChange}
                  className="w-full bg-white/10 text-white border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent [color-scheme:dark]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                  Event Location
                </label>
                <input
                  type="text"
                  name="eventLocation"
                  value={form.eventLocation}
                  onChange={handleChange}
                  placeholder="City or venue name"
                  className="w-full bg-white/10 text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent"
                />
              </div>
            </div>

            {/* Guest Count */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                Expected Guest Count
              </label>
              <div className="relative">
                <select
                  name="guestCount"
                  value={form.guestCount}
                  onChange={handleChange}
                  className="w-full appearance-none bg-white/10 text-white border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 cursor-pointer"
                >
                  <option value="" className="bg-gray-900">Select range</option>
                  <option value="Under 50" className="bg-gray-900">Under 50</option>
                  <option value="50-100" className="bg-gray-900">50–100</option>
                  <option value="100-200" className="bg-gray-900">100–200</option>
                  <option value="200-350" className="bg-gray-900">200–350</option>
                  <option value="350-500" className="bg-gray-900">350–500</option>
                  <option value="500+" className="bg-gray-900">500+</option>
                </select>
                <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"></i>
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
                Additional Message <span className="text-gray-500">(Optional)</span>
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                maxLength={500}
                rows={3}
                placeholder="Any additional details about your event..."
                className="w-full bg-white/10 text-white placeholder-gray-500 border border-white/10 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent resize-none"
              ></textarea>
            </div>

            {/* Error message */}
            {status === 'error' && (
              <p className="text-red-400 text-xs">
                Something went wrong. Please try again or email us at info@popprotents.com.
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-teal-400 hover:bg-teal-500 text-white py-3.5 rounded-lg font-bold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
            </button>

            {/* Privacy */}
            <p className="text-center text-xs text-gray-500 leading-relaxed">
              By submitting this form you agree to our Privacy Policy. We will respond within 24 hours.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
