import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Calendar, User, Users, Coffee, Anchor, Compass, ShieldCheck } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  date: string;
  timeSlot: string;
  salonChamber: string;
  guests: number;
  dietaryNotes: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  date: "",
  timeSlot: "",
  salonChamber: "",
  guests: 2,
  dietaryNotes: ""
};

export default function Reservation() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [ticketNo, setTicketNo] = useState("");

  const timeSlots = [
    { value: "08:00", label: "Sunrise Ritual (08:00 AM)" },
    { value: "12:00", label: "Noon Tidal Flow (12:00 PM)" },
    { value: "16:30", label: "Sunset Solitude (04:30 PM)" },
    { value: "20:00", label: "Twilight Biolun (08:00 PM)" },
    { value: "22:00", label: "Midnight Sea Docks (10:00 PM)" },
  ];

  const chambers = [
    { value: "abyss-dome", label: "The Royal Abyss Dome (Submerged Glass Floor)" },
    { value: "solarium", label: "Coral Reef Solarium (Panoramic Sea Breeze)" },
    { value: "captain-deck", label: "The Captain's Private Anchor Deck (Premium Cliffside)" },
  ];

  const validate = (): boolean => {
    const tempErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) tempErrors.name = "Full Name is required for high-end boarding.";
    else if (form.name.trim().length < 3) tempErrors.name = "Name must be at least 3 characters.";

    if (!form.email.trim()) tempErrors.email = "Email is required for coordinate confirmations.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) tempErrors.email = "Please input a valid email address.";

    if (!form.date) tempErrors.date = "Please select a boarding date.";
    
    if (!form.timeSlot) tempErrors.timeSlot = "Please choose a dining ritual hour.";
    
    if (!form.salonChamber) tempErrors.salonChamber = "Please choose a luxury observation chamber.";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate luxury concierge booking
    setTimeout(() => {
      setIsSubmitting(false);
      // Generate custom boarding serial pass e.g. CO-819A2
      const serial = "CO-" + Math.floor(10000 + Math.random() * 90000).toString(16).toUpperCase();
      setTicketNo(serial);
      setShowSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setForm(INITIAL_STATE);
    setErrors({});
    setShowSuccess(false);
  };

  return (
    <section 
      id="reservation" 
      className="relative py-24 md:py-32 bg-slate-950 px-6 md:px-12 border-t border-slate-900"
    >
      {/* Decorative bioluminescent glowing background panel */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.04)_0%,rgba(0,0,0,1)_75%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left Hand Information / Mood board */}
        <div className="lg:col-span-5 flex flex-col items-start text-left" id="reservation-mood-panel">
          <div className="inline-flex items-center space-x-1.5 text-cyan-400 font-mono text-xs tracking-widest uppercase mb-4">
            <Anchor className="h-4 w-4 animate-bounce" />
            <span>SECURE AN ANCHOR</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight text-white uppercase">
            Sailing Table <br />
            <span className="font-normal text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-300">
               Reservations
            </span>
          </h2>

          <div className="h-[2px] w-24 bg-gradient-to-r from-cyan-500 to-transparent mt-6 mb-8" />

          <p className="text-slate-300 text-sm leading-relaxed max-w-md">
            Reservations are strictly limited to twelve tables per dining ritual. Setting an anchor guarantees a dedicated 2-hour salon timeframe overlooking the heavy deep tides.
          </p>

          <div className="mt-10 space-y-6" id="reservation-guarantees">
            <div className="flex items-start space-x-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-slate-900/40 text-cyan-400">
                <Compass className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200">Custom Coordinates</h4>
                <p className="text-xs text-slate-500 mt-1">Receive precise cliffside longitude-latitude details inside your boarding ticket.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-slate-900/40 text-cyan-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-200">Exclusive Valet Docks</h4>
                <p className="text-xs text-slate-500 mt-1">Free coastal drone check-in and private oceanside yacht docking services included.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Hand Reservation Interaction Suite Form */}
        <div className="lg:col-span-7" id="reservation-form-container">
          <div className="relative p-6 sm:p-10 rounded-2xl border border-slate-900 bg-slate-900/20 backdrop-blur-xl">
            {/* Soft bioluminescent glow line around the form */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none" />

            {/* Main Booking Form */}
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10" id="boarding-pass-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Full name field */}
                <div className="flex flex-col text-left">
                  <label className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-cyan-500" />
                    Boarding Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`px-4 py-3 rounded-xl border bg-slate-950/80 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors ${
                      errors.name ? "border-rose-500/40" : "border-slate-800"
                    }`}
                    placeholder="E.g. Captain Nemo"
                    id="input-name"
                  />
                  {errors.name && <span className="text-[10px] text-rose-500 mt-1 font-mono">{errors.name}</span>}
                </div>

                {/* Email Address */}
                <div className="flex flex-col text-left">
                  <label className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-cyan-500" />
                    Coordinate Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`px-4 py-3 rounded-xl border bg-slate-950/80 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors ${
                      errors.email ? "border-rose-500/40" : "border-slate-800"
                    }`}
                    placeholder="E.g. nemo@abyss.com"
                    id="input-email"
                  />
                  {errors.email && <span className="text-[10px] text-rose-500 mt-1 font-mono">{errors.email}</span>}
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Boarding Date */}
                <div className="flex flex-col text-left">
                  <label className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                    Boarding Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className={`px-4 py-3 rounded-xl border bg-slate-950/80 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors ${
                      errors.date ? "border-rose-500/40" : "border-slate-800"
                    }`}
                    id="input-date"
                  />
                  {errors.date && <span className="text-[10px] text-rose-500 mt-1 font-mono">{errors.date}</span>}
                </div>

                {/* Ritual time slots selection */}
                <div className="flex flex-col text-left">
                  <label className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                    <Coffee className="h-3.5 w-3.5 text-cyan-500" />
                    Tasting Ritual hour
                  </label>
                  <select
                    value={form.timeSlot}
                    onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
                    className={`px-4 py-3 rounded-xl border bg-slate-950/80 text-white text-sm focus:outline-none focus:border-cyan-400 appearance-none transition-colors ${
                      errors.timeSlot ? "border-rose-500/40" : "border-slate-800"
                    }`}
                    id="input-timeSlot"
                  >
                    <option value="" disabled className="bg-slate-950">Select Time Ceremony</option>
                    {timeSlots.map((slot) => (
                      <option key={slot.value} value={slot.value} className="bg-slate-950 text-white">
                        {slot.label}
                      </option>
                    ))}
                  </select>
                  {errors.timeSlot && <span className="text-[10px] text-rose-500 mt-1 font-mono">{errors.timeSlot}</span>}
                </div>

              </div>

              {/* Observation chamber selection */}
              <div className="flex flex-col text-left">
                <label className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2 flex items-center gap-1.5">
                  <Compass className="h-3.5 w-3.5 text-cyan-500" />
                  Observation Chamber
                </label>
                <select
                  value={form.salonChamber}
                  onChange={(e) => setForm({ ...form, salonChamber: e.target.value })}
                  className={`px-4 py-3 rounded-xl border bg-slate-950/80 text-white text-sm focus:outline-none focus:border-cyan-400 appearance-none transition-colors ${
                    errors.salonChamber ? "border-rose-500/40" : "border-slate-800"
                  }`}
                  id="input-chamber"
                >
                  <option value="" disabled className="bg-slate-950">Select Private Lookout Chamber</option>
                  {chambers.map((ch) => (
                    <option key={ch.value} value={ch.value} className="bg-slate-950 text-white">
                      {ch.label}
                    </option>
                  ))}
                </select>
                {errors.salonChamber && <span className="text-[10px] text-rose-500 mt-1 font-mono">{errors.salonChamber}</span>}
              </div>

              {/* Guest Slider selection count */}
              <div className="flex flex-col text-left">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[10px] font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-cyan-500" />
                    Salon Attendants Density
                  </label>
                  <span className="text-xs font-mono text-cyan-400">{form.guests} Seafaring Guests</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })}
                  className="h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  id="input-guests-range"
                />
              </div>

              {/* Special dietary / marine notes */}
              <div className="flex flex-col text-left">
                <label className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mb-2">
                  Special Maritime Dietary Preferences (Optional)
                </label>
                <textarea
                  rows={3}
                  value={form.dietaryNotes}
                  onChange={(e) => setForm({ ...form, dietaryNotes: e.target.value })}
                  className="px-4 py-3 rounded-xl border border-slate-800 bg-slate-950/80 text-white text-sm focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  placeholder="E.g. Sea oyster allergies, preferred champagne temperature, etc."
                />
              </div>

              {/* Submit trigger button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl font-mono text-xs font-semibold tracking-widest uppercase text-slate-950 bg-gradient-to-r from-cyan-400 to-teal-400 hover:from-cyan-300 hover:to-teal-300 active:scale-[0.98] transition-all duration-300 shadow-[0_15px_30px_rgba(6,182,212,0.25)] hover:shadow-none focus:outline-none"
                id="submit-boarding-trigger"
              >
                {isSubmitting ? "PROCESSING CODELINES..." : "TRANSMIT RESERVATION"}
              </button>

            </form>
          </div>
        </div>

      </div>

      {/* SUCCESS BOARDING PASS MODAL ANIMATION SCREEN */}
      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark modal overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleReset}
              className="absolute inset-0 bg-black/95 backdrop-blur-md"
              id="success-backdrop"
            />

            {/* Luxurious Boarding Ticket layout */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              className="relative w-full max-w-lg rounded-2xl border-2 border-cyan-400/30 bg-slate-950 p-6 md:p-8 overflow-hidden shadow-2xl z-10 font-sans"
              id="success-ticket-modal"
            >
              {/* Inner ambient glow elements */}
              <div className="absolute -top-12 -left-12 h-36 w-36 rounded-full bg-cyan-400/10 blur-2xl" />
              <div className="absolute -bottom-12 -right-12 h-36 w-36 rounded-full bg-teal-400/10 blur-2xl" />

              {/* Ticket header */}
              <div className="text-center pb-6 border-b border-dashed border-slate-800 relative z-10">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400 bg-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.2)] mb-4">
                  <Compass className="h-8 w-8 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                
                <h3 className="text-xl font-sans font-light text-white tracking-widest uppercase">
                  SALON BOARDING SECURED
                </h3>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest mt-1 block">
                  COOP RATING EXCLUSIVE RESERVATION
                </span>
                
                {/* Boarding ref id */}
                <div className="mt-4 px-4 py-1 bg-slate-900 border border-slate-800 rounded-lg inline-block font-mono text-[11px] text-slate-300">
                  TICKET NO: <span className="text-cyan-400 font-bold">{ticketNo}</span>
                </div>
              </div>

              {/* Ticket specs grid */}
              <div className="py-6 space-y-4 text-left font-mono text-xs text-slate-300 relative z-10">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">COMMANDER</span>
                    <span className="text-white font-medium break-all">{form.name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">VISITOR LEVEL</span>
                    <span className="text-white font-medium">{form.guests} ATTENDANTS</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">BOARDING DATE</span>
                    <span className="text-white font-medium">{form.date}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">RITUAL SLOT</span>
                    <span className="text-white font-medium">{form.timeSlot}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-slate-500 uppercase block">Lookout chamber</span>
                  <span className="text-cyan-300">
                    {chambers.find(c => c.value === form.salonChamber)?.label || "Cliffside Outlook"}
                  </span>
                </div>

                <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-lg text-[11px] text-slate-400 line-clamp-2">
                  🔔 A drone coordinator has locked this slot. Coordination beacons have been dispatched to <strong>{form.email}</strong>. Please present your digital serial at dock gates 15 mins early.
                </div>
              </div>

              {/* Ticket Footer action */}
              <div className="pt-4 relative z-10 text-center">
                <button
                  onClick={handleReset}
                  className="px-8 py-3 rounded-lg border border-slate-800 hover:border-cyan-400 hover:text-cyan-400 bg-slate-950 font-mono text-[11px] tracking-widest uppercase text-slate-400 transition-all duration-300 cursor-pointer"
                  id="success-ticket-dismiss"
                >
                  Return to Sea Floor
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
