import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, CheckCircle2, User, Phone, Users, MessageSquare, Send } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { weddingData } from '@/data/weddingData';

export const RsvpSection: React.FC = () => {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [attending, setAttending] = useState<'yes' | 'no'>('yes');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [guests, setGuests] = useState<string>('2 Guests');
  const [blessings, setBlessings] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const sheetUrl = weddingData.rsvpSheetUrl?.trim();

    try {
      if (sheetUrl) {
        await fetch(sheetUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
            attending: attending === 'yes' ? 'Joyfully Accept' : 'Regretfully Decline',
            name: name.trim(),
            phone: phone.trim(),
            guests: attending === 'yes' ? guests.trim() : '0',
            blessings: blessings.trim(),
          }),
        });
      }

      setSubmitted(true);

      // Fire celebration confetti
      confetti({
        particleCount: 130,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#F9A8D4', '#fbbf24', '#ffffff', '#9D174D', '#E76F79'],
      });
    } catch {
      setError('Could not save your RSVP right now. Please try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="relative py-14 px-4 sm:px-6 bg-gradient-to-b from-white/75 via-white/50 to-white/75 backdrop-blur-sm select-none">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl sm:rounded-[2.5rem] p-8 sm:p-12 shadow-card max-w-2xl mx-auto border border-amber-200/80 text-center">
        {/* Heart Emblem */}
        <div className="flex justify-center mb-2">
          <span className="w-12 h-12 rounded-full bg-amber-100/90 flex items-center justify-center text-amber-600 shadow-inner">
            <Heart className="w-6 h-6 fill-amber-500/20 text-amber-600" />
          </span>
        </div>

        {/* Header */}
        <p className="font-cinzel text-xs text-ocean-teal font-bold tracking-[0.35em] uppercase mb-2">
          KINDLY RESPOND
        </p>
        <h3 className="font-serif-display text-3xl sm:text-4xl font-bold tracking-wider text-pink-950">
          RSVP &amp; BLESSINGS
        </h3>
        <div className="w-16 h-px bg-amber-300 mx-auto my-3" />

        {submitted ? (
          /* Confirmation Message */
          <div className="py-8 space-y-4 animate-fade-in">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
            <h4 className="font-serif-display text-2xl font-semibold text-slate-900">
              Thank You, {name || 'Dear Guest'}!
            </h4>
            <p className="font-serif-display text-base text-slate-700 max-w-md mx-auto leading-relaxed">
              {attending === 'yes'
                ? `Your RSVP response (${guests || '1 Guest'}) has been received with joy. We look forward to celebrating our special day with you!`
                : 'Thank you for letting us know. Your warm wishes mean the world to us!'}
            </p>
            <Button
              variant="outline"
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded-full border-amber-400 text-ocean-dark hover:bg-amber-50 font-serif-display text-xs tracking-widest uppercase font-semibold"
            >
              Edit RSVP Response
            </Button>
          </div>
        ) : (
          /* RSVP Form */
          <form onSubmit={handleSubmit} className="mt-6 space-y-5 text-left">
            {/* Attending Toggle */}
            <div>
              <label className="block font-cinzel text-xs text-ocean-dark tracking-widest uppercase mb-3 text-center font-bold">
                WILL YOU BE JOINING US? *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAttending('yes')}
                  className={`py-3.5 px-4 rounded-2xl font-serif-display text-sm font-medium transition-all duration-300 border ${
                    attending === 'yes'
                      ? 'bg-amber-50 border-amber-400 text-rose-deep shadow-sm font-bold scale-[1.02]'
                      : 'bg-white/70 border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Joyfully Accept ✨
                </button>
                <button
                  type="button"
                  onClick={() => setAttending('no')}
                  className={`py-3.5 px-4 rounded-2xl font-serif-display text-sm font-medium transition-all duration-300 border ${
                    attending === 'no'
                      ? 'bg-amber-50 border-amber-400 text-rose-deep shadow-sm font-bold scale-[1.02]'
                      : 'bg-white/70 border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Regretfully Decline 💐
                </button>
              </div>
            </div>

            {/* Name and Phone Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 font-cinzel text-xs text-ocean-dark tracking-widest uppercase mb-2 font-semibold">
                  <User className="w-3.5 h-3.5 text-ocean-teal" />
                  YOUR FULL NAME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-900 font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-cinzel text-xs text-ocean-dark tracking-widest uppercase mb-2 font-semibold">
                  <Phone className="w-3.5 h-3.5 text-ocean-teal" />
                  PHONE / WHATSAPP *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-900 font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm"
                />
              </div>
            </div>

            {/* Guests Input (if accepting) */}
            {attending === 'yes' && (
              <div className="animate-fade-in">
                <label className="flex items-center gap-1.5 font-cinzel text-xs text-ocean-dark tracking-widest uppercase mb-2 font-semibold">
                  <Users className="w-3.5 h-3.5 text-ocean-teal" />
                  NUMBER OF GUESTS ATTENDING *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 2 Guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-900 font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm"
                />
              </div>
            )}

            {/* Blessings & Notes */}
            <div>
              <label className="flex items-center gap-1.5 font-cinzel text-xs text-ocean-dark tracking-widest uppercase mb-2 font-semibold">
                <MessageSquare className="w-3.5 h-3.5 text-ocean-teal" />
                BLESSINGS &amp; NOTES FOR COUPLE
              </label>
              <textarea
                rows={3}
                placeholder="Write your blessings or travel arrival notes here..."
                value={blessings}
                onChange={(e) => setBlessings(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-white border border-slate-200 text-slate-900 font-serif-display focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-200/50 transition-all text-sm resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5 text-center font-serif-display">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <div className="pt-2 text-center">
              <Button
                type="submit"
                variant="gold"
                size="lg"
                disabled={submitting}
                className="w-full sm:w-auto rounded-full px-10 py-6 shadow-gold hover:scale-105 transition-all duration-300 font-serif-display text-base font-semibold flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Sending RSVP...' : 'Send RSVP Response'}</span>
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
