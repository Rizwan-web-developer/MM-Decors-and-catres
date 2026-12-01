import { CheckCircle2, Loader2 } from 'lucide-react';
import React, { useState } from 'react';
import {
  EVENT_TYPE_OPTIONS,
  SERVICE_SELECTION_OPTIONS,
  buildWhatsAppUrl,
} from '../lib/business.ts';
import { WhatsAppIcon } from './WhatsAppButton.tsx';

interface QuoteFormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  eventLocation: string;
  requiredServices: string[];
  estimatedBudget: string;
  additionalRequirements: string;
}

const INITIAL_STATE: QuoteFormState = {
  fullName: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  guestCount: '',
  eventLocation: '',
  requiredServices: [],
  estimatedBudget: '',
  additionalRequirements: '',
};

interface SubmittedSnapshot {
  fullName: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  eventLocation: string;
  requiredServices: string[];
  estimatedBudget: string;
}

export function QuoteForm({ preselectedService }: { preselectedService?: string }) {
  const [form, setForm] = useState<QuoteFormState>(() => ({
    ...INITIAL_STATE,
    requiredServices:
      preselectedService &&
      (SERVICE_SELECTION_OPTIONS as readonly string[]).includes(preselectedService)
        ? [preselectedService]
        : [],
  }));
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [lastSubmitted, setLastSubmitted] = useState<SubmittedSnapshot | null>(null);

  const toggleService = (service: string) => {
    setForm((prev) => {
      const exists = prev.requiredServices.includes(service);
      return {
        ...prev,
        requiredServices: exists
          ? prev.requiredServices.filter((s) => s !== service)
          : [...prev.requiredServices, service],
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setErrorMessage(null);
    setSuccessMessage(null);

    if (!form.fullName.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    const cleanDigits = form.phone.replace(/[\s()-]/g, '').trim();
    if (!/^\+?[0-9]{7,16}$/.test(cleanDigits)) {
      setErrorMessage('Please enter a valid phone number (for example, +92 308 2879790).');
      return;
    }
    if (!form.eventType) {
      setErrorMessage('Please select an event type.');
      return;
    }
    if (!form.eventLocation.trim()) {
      setErrorMessage('Please enter the event location or venue area.');
      return;
    }
    if (form.requiredServices.length === 0) {
      setErrorMessage('Please select at least one required service.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || undefined,
          eventType: form.eventType,
          eventDate: form.eventDate || undefined,
          guestCount: form.guestCount ? Number(form.guestCount) : undefined,
          eventLocation: form.eventLocation.trim(),
          requiredServices: form.requiredServices,
          estimatedBudget: form.estimatedBudget.trim() || undefined,
          additionalRequirements: form.additionalRequirements.trim() || undefined,
        }),
      });

      const payload = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setErrorMessage(payload.error || 'Could not submit your inquiry. Please try again.');
        return;
      }

      setLastSubmitted({
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
        eventType: form.eventType,
        eventDate: form.eventDate,
        guestCount: form.guestCount,
        eventLocation: form.eventLocation.trim(),
        requiredServices: [...form.requiredServices],
        estimatedBudget: form.estimatedBudget.trim(),
      });
      setSuccessMessage(
        payload.message ||
          'Thank you for contacting MM Caterers & Decorators. Your inquiry has been received. Our team will contact you shortly.'
      );
      setForm(INITIAL_STATE);
    } catch {
      setErrorMessage('Network error while submitting inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildSubmittedWhatsAppMessage = (snap: SubmittedSnapshot) => {
    const lines = [
      `Hello MM Caterers & Decorators! I have submitted an event inquiry.`,
      `Name: ${snap.fullName}`,
      `Phone: ${snap.phone}`,
      `Event Type: ${snap.eventType}`,
      snap.eventDate ? `Event Date: ${snap.eventDate}` : null,
      snap.guestCount ? `Estimated Guests: ${snap.guestCount}` : null,
      `Location: ${snap.eventLocation}`,
      `Required Services: ${snap.requiredServices.join(', ')}`,
      snap.estimatedBudget ? `Estimated Budget: ${snap.estimatedBudget}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  };

  return (
    <div className="bg-[#FAF6F0] border border-[#252222]/12 rounded-xl p-6 sm:p-10">
      {successMessage && (
        <div
          role="status"
          className="mb-8 p-6 rounded-xl bg-[#571D2B] text-[#F7F1E8] space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#D5B88A] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-serif text-xl text-[#F7F1E8]">Inquiry Received</p>
              <p className="text-sm text-[#F7F1E8]/90 leading-relaxed">{successMessage}</p>
            </div>
          </div>

          {lastSubmitted && (
            <div className="pt-2 border-t border-[#D5B88A]/25 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#D5B88A]">
                Prefer to continue the conversation right away on WhatsApp?
              </span>
              <a
                href={buildWhatsAppUrl(buildSubmittedWhatsAppMessage(lastSubmitted))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#D5B88A] text-[#252222] text-xs font-semibold tracking-wide hover:bg-[#F7F1E8] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Details via WhatsApp</span>
              </a>
            </div>
          )}
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-lg border border-[#742B3D] bg-[#742B3D]/10 text-[#571D2B] text-sm font-medium"
        >
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="quote-fullName" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
              Full Name <span className="text-[#742B3D]">*</span>
            </label>
            <input
              id="quote-fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              placeholder="e.g. Ayesha Siddiqui"
              className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] focus:border-[#571D2B] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quote-phone" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
              Phone Number <span className="text-[#742B3D]">*</span>
            </label>
            <input
              id="quote-phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              placeholder="e.g. +92 308 2879790"
              className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] tabular-nums focus:border-[#571D2B] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="quote-email" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
              Email Address <span className="text-[#252222]/45">(Optional)</span>
            </label>
            <input
              id="quote-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] focus:border-[#571D2B] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quote-eventType" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
              Event Type <span className="text-[#742B3D]">*</span>
            </label>
            <select
              id="quote-eventType"
              required
              value={form.eventType}
              onChange={(e) => setForm((p) => ({ ...p, eventType: e.target.value }))}
              className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] focus:border-[#571D2B] focus:outline-none"
            >
              <option value="">Select event type</option>
              {EVENT_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <label htmlFor="quote-eventDate" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
              Event Date <span className="text-[#252222]/45">(Optional)</span>
            </label>
            <input
              id="quote-eventDate"
              type="date"
              value={form.eventDate}
              onChange={(e) => setForm((p) => ({ ...p, eventDate: e.target.value }))}
              className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] tabular-nums focus:border-[#571D2B] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quote-guestCount" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
              Number of Guests <span className="text-[#252222]/45">(Optional)</span>
            </label>
            <input
              id="quote-guestCount"
              type="number"
              min={1}
              max={100000}
              value={form.guestCount}
              onChange={(e) => setForm((p) => ({ ...p, guestCount: e.target.value }))}
              placeholder="e.g. 250"
              className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] tabular-nums focus:border-[#571D2B] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quote-budget" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
              Estimated Budget <span className="text-[#252222]/45">(Optional)</span>
            </label>
            <input
              id="quote-budget"
              type="text"
              value={form.estimatedBudget}
              onChange={(e) => setForm((p) => ({ ...p, estimatedBudget: e.target.value }))}
              placeholder="Enter preferred budget"
              className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] focus:border-[#571D2B] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="quote-location" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
            Event Location <span className="text-[#742B3D]">*</span>
          </label>
          <input
            id="quote-location"
            type="text"
            required
            value={form.eventLocation}
            onChange={(e) => setForm((p) => ({ ...p, eventLocation: e.target.value }))}
            placeholder="e.g. Gulshan-e-Iqbal, DHA, Clifton, or specific venue name in Karachi"
            className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] focus:border-[#571D2B] focus:outline-none"
          />
        </div>

        <div>
          <span className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-3">
            Required Services <span className="text-[#742B3D]">*</span>
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {SERVICE_SELECTION_OPTIONS.map((service) => {
              const selected = form.requiredServices.includes(service);
              return (
                <label
                  key={service}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm cursor-pointer transition-colors ${
                    selected
                      ? 'bg-[#571D2B] border-[#571D2B] text-[#F7F1E8]'
                      : 'bg-[#F7F1E8] border-[#252222]/15 text-[#252222] hover:border-[#571D2B]/50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleService(service)}
                    className="sr-only"
                  />
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 ${
                      selected ? 'border-[#D5B88A] bg-[#D5B88A] text-[#252222]' : 'border-[#252222]/35'
                    }`}
                    aria-hidden="true"
                  >
                    {selected ? '✓' : ''}
                  </span>
                  <span className="font-medium leading-tight">{service}</span>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="quote-requirements" className="block text-xs font-medium tracking-wide text-[#252222]/80 mb-2">
            Additional Requirements <span className="text-[#252222]/45">(Optional)</span>
          </label>
          <textarea
            id="quote-requirements"
            rows={4}
            value={form.additionalRequirements}
            onChange={(e) => setForm((p) => ({ ...p, additionalRequirements: e.target.value }))}
            placeholder="Share preferred decor tones, stage style, seating layout, or menu preferences..."
            className="w-full px-4 py-3 rounded-lg bg-[#F7F1E8] border border-[#252222]/20 text-sm text-[#252222] focus:border-[#571D2B] focus:outline-none resize-y"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#571D2B] text-[#F7F1E8] text-sm font-medium tracking-wide hover:bg-[#742B3D] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{submitting ? 'Submitting Inquiry...' : 'Submit Event Inquiry'}</span>
          </button>

          <a
            href={buildWhatsAppUrl(
              `Hello MM Caterers & Decorators! I would like to discuss a ${
                form.eventType || 'celebration'
              } inquiry.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 text-xs font-medium text-[#571D2B] hover:text-[#742B3D] transition-colors py-2"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Or message us directly on WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
