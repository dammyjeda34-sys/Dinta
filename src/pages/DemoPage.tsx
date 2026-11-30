import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle2, Building, Mail, User, Globe, ArrowRight, ShieldCheck, Download } from 'lucide-react';

export const DemoPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    workMail: '',
    company: '',
    country: 'Nigeria',
    preferredDate: '20/10/2026',
    timeSlot: '10:00 AM (WAT)',
    requirements: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const countries = [
    'Nigeria',
    'Ghana',
    'Kenya',
    'South Africa',
    'Egypt',
    'Rwanda',
    'Uganda',
    'Tanzania',
    'Cote d\'Ivoire',
    'Senegal',
    'Cameroon',
    'United Kingdom',
    'United States',
    'Other',
  ];

  const timeSlots = [
    '09:00 AM (WAT)',
    '10:00 AM (WAT)',
    '11:30 AM (WAT)',
    '02:00 PM (WAT)',
    '03:30 PM (WAT)',
    '05:00 PM (WAT)',
    '10:00 AM (EAT)',
    '02:00 PM (EAT)',
    '01:00 PM (GMT)',
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.workMail.trim() || !formData.company.trim()) {
      setErrorMsg('Please complete all required fields marked with *');
      return;
    }

    if (!formData.workMail.includes('@') || !formData.workMail.includes('.')) {
      setErrorMsg('Please provide a valid enterprise work email');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setBookingRef(`FO-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 600);
  };

  const handleDownloadCalendarInvite = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Dinta//Product Tour//EN',
      'BEGIN:VEVENT',
      `SUMMARY:Dinta 30-Minute Product Tour (${formData.company})`,
      `DESCRIPTION:Personalized demonstration of Dinta Enterprise Route-to-Market Platform for ${formData.fullName}. Meeting link will be sent via calendar invite.`,
      `LOCATION:Google Meet / Zoom (Enterprise Link)`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Dinta-Product-Tour.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white min-h-[calc(100vh-200px)]">
      <div className="w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[780px]">
          {/* Left Column: Authentic African Customer Operations Image */}
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-full bg-slate-900 overflow-hidden">
            <img
              src="/images/demo_agent.jpg"
              alt="Dinta customer success specialist guiding enterprise team on retail operations"
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle Gradient vignette on mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent lg:hidden" />
            <div className="absolute bottom-4 left-4 right-4 text-white lg:hidden">
              <span className="inline-block bg-[#0066cc] text-xs font-semibold px-2.5 py-1 rounded-full mb-1">
                Enterprise Support
              </span>
              <p className="text-xs text-white/90 font-medium">
                Live campaign management for Africa&apos;s leading consumer brands.
              </p>
            </div>
          </div>

          {/* Right Column: Demo Booking Header & Form */}
          <div className="lg:col-span-6 flex flex-col justify-center px-4 sm:px-8 md:px-12 lg:px-14 py-10 lg:py-16">
            <div className="max-w-xl w-full mx-auto">
              {/* Header Texts */}
              <div className="mb-6 space-y-2">
                <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#022956] tracking-tight leading-snug">
                  Book Your 30 Minute Product Tour.
                </h1>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed pt-1">
                  Schedule a personalized demo tailored to your unique challenges.
                </p>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                  Discover how Dinta can unlock hidden margins within your retail operations.
                </p>
              </div>

              {/* Form or Submitted State */}
              {submitted ? (
                <div className="bg-[#edf5ff] border border-blue-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5 animate-in fade-in duration-300">
                  <div className="flex items-center gap-3 text-emerald-600">
                    <CheckCircle2 className="w-8 h-8 text-[#0066cc]" />
                    <div>
                      <h3 className="text-lg font-bold text-[#022956]">
                        Product Tour Scheduled!
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        Reference ID: <span className="font-mono text-slate-800 font-semibold">{bookingRef}</span>
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 border border-blue-100 space-y-2 text-sm text-slate-700">
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">Attendee:</span>
                      <span className="font-semibold text-slate-800">{formData.fullName} ({formData.company})</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">Scheduled Date:</span>
                      <span className="font-semibold text-slate-800">{formData.preferredDate}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-100">
                      <span className="text-slate-500">Time Slot:</span>
                      <span className="font-semibold text-slate-800">{formData.timeSlot}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-slate-500">Confirmation Sent To:</span>
                      <span className="font-semibold text-[#0066cc]">{formData.workMail}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      onClick={handleDownloadCalendarInvite}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0066cc] text-white py-2.5 px-4 rounded-lg text-sm font-semibold hover:bg-[#0055aa] transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Add to Calendar (.ics)
                    </button>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          workMail: '',
                          company: '',
                          country: 'Nigeria',
                          preferredDate: '20/10/2026',
                          timeSlot: '10:00 AM (WAT)',
                          requirements: '',
                        });
                      }}
                      className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      Book Another Slot
                    </button>
                  </div>

                  <p className="text-[11px] text-center text-slate-500 pt-1">
                    An enterprise solution architect has been assigned to your session.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-[#edf5ff] border border-blue-100/80 rounded-2xl p-5 sm:p-7 shadow-sm space-y-4"
                >
                  {errorMsg && (
                    <div className="bg-rose-50 text-rose-700 text-xs px-3.5 py-2.5 rounded-lg border border-rose-200 font-medium">
                      {errorMsg}
                    </div>
                  )}

                  {/* Row 1: Full Name & Work Mail */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Adebayo Ogunlesi"
                        required
                        className="w-full bg-white border border-blue-300 rounded-lg px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent transition-all shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Work Mail *
                      </label>
                      <input
                        type="email"
                        name="workMail"
                        value={formData.workMail}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        required
                        className="w-full bg-white border border-blue-300 rounded-lg px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent transition-all shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company & Country */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Company/Organization *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Dangote Group / Unilever"
                        required
                        className="w-full bg-white border border-blue-300 rounded-lg px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent transition-all shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Country
                      </label>
                      <div className="relative">
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          className="w-full bg-white border border-blue-300 rounded-lg px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent transition-all shadow-2xs appearance-none pr-8 cursor-pointer"
                        >
                          {countries.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-500">
                          <svg className="fill-current h-4 w-4" viewBox="0 0 20 20">
                            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Preferred Date & Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Preferred Date *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          placeholder="20/10/2026"
                          required
                          className="w-full bg-white border border-blue-300 rounded-lg px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent transition-all shadow-2xs"
                        />
                        <Calendar className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Time Slot
                      </label>
                      <div className="relative">
                        <select
                          name="timeSlot"
                          value={formData.timeSlot}
                          onChange={handleChange}
                          className="w-full bg-white border border-blue-300 rounded-lg px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent transition-all shadow-2xs appearance-none pr-8 cursor-pointer"
                        >
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <Clock className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Operational Requirements (Optional) */}
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Operational Requirements / Depot Details (Optional)
                    </label>
                    <textarea
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Tell us about your distributor network, number of field agents, or specific goals..."
                      className="w-full bg-white border border-blue-300 rounded-lg px-3.5 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0066cc] focus:border-transparent transition-all shadow-2xs resize-none"
                    />
                  </div>

                  {/* Schedule Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#022956] hover:bg-[#033774] text-white font-medium py-3 px-6 rounded-lg text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-150 active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Reserving Tour Slot...</span>
                        </>
                      ) : (
                        <span>Schedule Product Demonstration</span>
                      )}
                    </button>

                    <p className="text-center text-[11px] text-slate-500 mt-2.5">
                      Confidentiality protected under standard enterprise NDA
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
