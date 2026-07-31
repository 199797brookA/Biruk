import React, { useState } from 'react';
import { X, Calendar, Clock, Video, UserCheck, CheckCircle2, Phone, Mail, Sparkles, Download } from 'lucide-react';
import { Property, TourBooking } from '../types';

interface TourBookingModalProps {
  property: Property;
  onClose: () => void;
  onBookingComplete: (booking: TourBooking) => void;
}

export const TourBookingModal: React.FC<TourBookingModalProps> = ({
  property,
  onClose,
  onBookingComplete,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [tourType, setTourType] = useState<'in_person' | 'virtual'>('in_person');
  const [selectedDate, setSelectedDate] = useState<string>('2026-08-08');
  const [selectedTime, setSelectedTime] = useState<string>('11:00 AM');
  const [userName, setUserName] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userPhone, setUserPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const upcomingDates = [
    { label: 'Sat, Aug 8', value: '2026-08-08' },
    { label: 'Sun, Aug 9', value: '2026-08-09' },
    { label: 'Mon, Aug 10', value: '2026-08-10' },
    { label: 'Tue, Aug 11', value: '2026-08-11' },
    { label: 'Wed, Aug 12', value: '2026-08-12' },
  ];

  const timeSlots = [
    '09:30 AM',
    '11:00 AM',
    '01:30 PM',
    '03:00 PM',
    '04:30 PM',
    '06:00 PM',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newBooking: TourBooking = {
      id: `tour-${Date.now()}`,
      propertyId: property.id,
      tourType,
      date: selectedDate,
      timeSlot: selectedTime,
      userName,
      userEmail,
      userPhone,
      notes,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };
    onBookingComplete(newBooking);
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden text-slate-900 dark:text-white">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold tracking-tight">Schedule Private Tour</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-xs">{property.title}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        {step < 4 && (
          <div className="flex items-center justify-between px-8 py-3 bg-slate-100 dark:bg-slate-950/50 border-b border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-400">
            <span className={step >= 1 ? 'text-amber-500' : ''}>1. Tour Type</span>
            <span>&rarr;</span>
            <span className={step >= 2 ? 'text-amber-500' : ''}>2. Date & Time</span>
            <span>&rarr;</span>
            <span className={step >= 3 ? 'text-amber-500' : ''}>3. Your Contact</span>
          </div>
        )}

        {/* Step 1: Select Tour Type */}
        {step === 1 && (
          <div className="p-6 space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Select Your Preferred Viewing Mode
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setTourType('in_person')}
                className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                  tourType === 'in_person'
                    ? 'border-amber-500 bg-amber-500/10 text-slate-900 dark:text-white shadow-lg'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="p-3 rounded-xl bg-amber-500 text-slate-950 w-fit mb-3">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-extrabold text-base mb-1">In-Person Tour</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Walk through the property with senior agent {property.agent.name}.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTourType('virtual')}
                className={`p-5 rounded-2xl border-2 text-left transition-all flex flex-col justify-between ${
                  tourType === 'virtual'
                    ? 'border-indigo-500 bg-indigo-500/10 text-slate-900 dark:text-white shadow-lg'
                    : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="p-3 rounded-xl bg-indigo-600 text-white w-fit mb-3">
                  <Video className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-extrabold text-base mb-1">HD Live Video Tour</h5>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Guided live walk-through via Zoom / FaceTime link.
                  </p>
                </div>
              </button>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
              >
                Continue to Date Selection &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time Slot Selection */}
        {step === 2 && (
          <div className="p-6 space-y-6">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Select Date
              </h4>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                {upcomingDates.map((d) => (
                  <button
                    key={d.value}
                    type="button"
                    onClick={() => setSelectedDate(d.value)}
                    className={`py-3 px-2 rounded-xl border text-center text-xs font-bold transition-all ${
                      selectedDate === d.value
                        ? 'border-amber-500 bg-amber-500 text-slate-950 shadow-md'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-500" /> Select Time Slot
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedTime(t)}
                    className={`py-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                      selectedTime === t
                        ? 'border-indigo-500 bg-indigo-500 text-white shadow-md'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                &larr; Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
              >
                Next: Contact Details &rarr;
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Contact Form */}
        {step === 3 && (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Your Contact Information
            </h4>

            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Full Name *</label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="(555) 000-0000"
                  value={userPhone}
                  onChange={(e) => setUserPhone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">Special Requests / Notes</label>
              <textarea
                rows={2}
                placeholder="Interested in financing options, school district info..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2 text-sm font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                &larr; Back
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold hover:bg-amber-400 transition-colors shadow-lg shadow-amber-500/20"
              >
                Confirm Booking &rarr;
              </button>
            </div>
          </form>
        )}

        {/* Step 4: Confirmation Screen */}
        {step === 4 && (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 border border-emerald-500/40 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-2xl font-black text-slate-900 dark:text-white mb-1">Tour Confirmed!</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your appointment has been dispatched to lead agent <strong className="text-slate-900 dark:text-white">{property.agent.name}</strong>.
              </p>
            </div>

            {/* Appointment Summary Ticket */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-left space-y-2 text-xs">
              <div className="flex justify-between font-bold border-b border-slate-200 dark:border-slate-700 pb-2">
                <span className="text-slate-400 uppercase">Viewing Mode</span>
                <span className="text-amber-500 capitalize">{tourType === 'in_person' ? 'In-Person Guided Tour' : 'HD Virtual Video Call'}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span className="text-slate-400">Date & Time</span>
                <span className="text-slate-900 dark:text-white">{selectedDate} at {selectedTime}</span>
              </div>
              <div className="flex justify-between font-bold">
                <span className="text-slate-400">Property</span>
                <span className="text-slate-900 dark:text-white truncate max-w-[200px]">{property.title}</span>
              </div>
              <div className="flex justify-between font-bold pt-1 border-t border-slate-200 dark:border-slate-700">
                <span className="text-slate-400">Assigned Agent</span>
                <span className="text-slate-900 dark:text-white">{property.agent.name} ({property.agent.phone})</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  alert('Calendar entry generated! (.ics file simulation)');
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs flex items-center gap-1.5 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <Download className="w-4 h-4 text-amber-500" />
                Add to Calendar (.ics)
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold hover:bg-amber-400 transition-colors shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
