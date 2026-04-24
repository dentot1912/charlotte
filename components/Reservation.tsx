import { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function Reservation() {
  const [activeExperience, setActiveExperience] = useState('signature');
  const [fullName, setFullName] = useState("");
  const [guestCount, setGuestCount] = useState('02');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const formRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Time State
  const [timeHour, setTimeHour] = useState('19');
  const [timeMinute, setTimeMinute] = useState('00');

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const experiences = [
    { id: 'signature', name: 'Signature Tasting', desc: 'A curated journey through 5 architectural desserts.' },
    { id: 'private', name: 'The Gold Salon', desc: 'Exclusive private table with personal pastry chef.' },
    { id: 'afternoon', name: 'Afternoon Atelier', desc: 'A refined selection of pastries and artisan teas.' }
  ];

  const guestOptions = ['01', '02', '03', '04', '05+'];
  const hourOptions = ['11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22'];
  const minuteOptions = ['00', '15', '30', '45'];

  // Calendar Helpers
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' }).toUpperCase();
  };

  const isPast = (day: number, month: number, year: number) => {
    const d = new Date(year, month, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d < today;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate premium delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2000);
  };

  const renderCalendar = () => {
    const month = viewDate.getMonth();
    const year = viewDate.getFullYear();
    const days = daysInMonth(year, month);
    const firstDay = firstDayOfMonth(year, month);
    const calendarDays = [];

    // Padding for empty days at the start
    for (let i = 0; i < firstDay; i++) {
      calendarDays.push(<div key={`empty-${i}`} className="h-8 w-8" />);
    }

    for (let d = 1; d <= days; d++) {
      const disabled = isPast(d, month, year);
      const isSelected = selectedDate.getDate() === d && selectedDate.getMonth() === month && selectedDate.getFullYear() === year;

      calendarDays.push(
        <button
          key={d}
          type="button"
          disabled={disabled}
          onClick={() => {
            setSelectedDate(new Date(year, month, d));
            setActiveDropdown(null);
          }}
          className={`h-8 w-8 md:h-9 md:w-9 text-[9px] md:text-[10px] flex items-center justify-center transition-all duration-300 rounded-full
            ${disabled ? 'text-white/5 cursor-not-allowed' : 'text-primary/60 hover:text-primary hover:bg-white/5'}
            ${isSelected ? 'bg-primary !text-black font-bold shadow-[0_0_15px_rgba(229,193,126,0.3)]' : ''}
          `}
        >
          {d}
        </button>
      );
    }
    return calendarDays;
  };

  return (
    <section id="reservation" className="relative bg-[#080808] py-24 md:py-40 lg:py-60 px-6 overflow-hidden">
      <div id="reservation-trigger" className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          
          {/* Left Side: Editorial Content */}
          <div className="lg:col-span-5 reveal-left">
            <span className="text-primary uppercase tracking-[0.6em] text-[10px] mb-8 lg:mb-12 block">Secure Your Presence</span>
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white mb-10 lg:mb-16 font-serif italic leading-[0.9] tracking-tighter">
              The<br className="hidden sm:block" />Atelier<br className="hidden sm:block" />Circle.
            </h2>
            <div className="space-y-10 lg:space-y-12 max-w-sm">
              <p className="text-primary/60 text-sm md:text-base leading-relaxed italic">
                "Experience the silence of design and the symphony of taste. Our tables are limited, our memories are eternal."
              </p>
              <div className="flex flex-col gap-6 lg:gap-8">
                {experiences.map((exp) => (
                  <button
                    key={exp.id}
                    onClick={() => setActiveExperience(exp.id)}
                    className={`text-left group transition-all duration-500 ${activeExperience === exp.id ? 'opacity-100' : 'opacity-30 hover:opacity-60'}`}
                  >
                    <h4 className="text-primary uppercase tracking-[0.3em] text-[10px] mb-2">{exp.name}</h4>
                    <p className="text-white/60 text-xs font-serif italic">{exp.desc}</p>
                    <div className={`h-[1px] bg-primary transition-all duration-700 mt-4 ${activeExperience === exp.id ? 'w-full' : 'w-0'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: The Invitation Card */}
          <div className="lg:col-span-7 relative reveal">
            <div className="relative min-h-[600px] sm:min-h-[700px] lg:h-[800px] w-full overflow-hidden gold-glow-subtle border border-white/5 flex items-center justify-center">
              <div className="absolute inset-0 z-0 transform-gpu will-change-transform overflow-hidden isolation-auto">
                <Image 
                  src="/reservation-hero.png" 
                  alt="Reserved Table" 
                  fill 
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover scale-105 lg:scale-100 transition-transform duration-[4s] ease-out" 
                />
                <div className="absolute inset-0 bg-black/60 lg:bg-black/50 z-[1]" />
              </div>
              
              {/* Form Overlay */}
              <div ref={formRef} className="relative z-10 w-full p-4 sm:p-8 md:p-12 flex items-center justify-center transform-gpu">
                <div className="bg-[#0A0A0A]/95 backdrop-blur-md p-6 sm:p-10 md:p-16 w-full max-w-lg border border-white/10 shadow-2xl my-8 lg:my-0 relative transform-gpu will-change-transform">
                  
                  {isSuccess ? (
                    <div className="py-12 md:py-20 text-center animate-in fade-in zoom-in duration-700">
                      <div className="w-16 h-16 border border-primary rounded-full flex items-center justify-center mx-auto mb-8">
                        <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="text-white text-3xl font-serif italic mb-4">Request Received</h3>
                      <p className="text-primary/60 text-xs tracking-widest uppercase mb-8">Your presence is being curated.</p>
                      <button 
                        onClick={() => setIsSuccess(false)}
                        className="text-primary text-[9px] uppercase tracking-[0.4em] hover:text-white transition-colors"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="text-center mb-8 md:mb-12">
                        <h3 className="text-white text-2xl md:text-3xl font-serif italic mb-2">Request Access</h3>
                        <p className="text-primary/40 text-[9px] uppercase tracking-widest">Architectural Guest Inquiry</p>
                      </div>
                      
                      <form onSubmit={handleSubmit} className="space-y-6 md:space-y-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10">
                          <div className="space-y-2">
                            <label className="text-[8px] uppercase tracking-widest text-primary/60">Full Name</label>
                            <input 
                              type="text" 
                              required
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              className="w-full bg-transparent border-b border-white/10 py-2 outline-none text-white text-sm focus:border-primary transition-colors placeholder:text-white/5" 
                              placeholder="V. ARCHIVE" 
                            />
                          </div>
                          
                          {/* Custom Dropdown for Guest Count */}
                          <div className="space-y-2 relative">
                            <label className="text-[8px] uppercase tracking-widest text-primary/60">Guest Count</label>
                            <button 
                              type="button"
                              onClick={() => setActiveDropdown(activeDropdown === 'guests' ? null : 'guests')}
                              className="w-full bg-transparent border-b border-white/10 py-2 flex justify-between items-center text-white text-sm focus:border-primary transition-colors"
                            >
                              <span>{guestCount}</span>
                              <svg className={`w-3 h-3 transition-transform duration-500 ${activeDropdown === 'guests' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                            
                            <div className={`absolute top-full left-0 w-full z-20 bg-[#0A0A0A] border border-white/10 mt-2 transition-all duration-500 ${activeDropdown === 'guests' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                              {guestOptions.map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setGuestCount(opt);
                                    setActiveDropdown(null);
                                  }}
                                  className="w-full px-4 py-3 text-left text-[10px] uppercase tracking-widest text-primary/40 hover:text-primary hover:bg-white/5 transition-all"
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
                          {/* Custom Calendar Date Picker */}
                          <div className="space-y-2 relative">
                            <label className="text-[8px] uppercase tracking-widest text-primary/60">Desired Date</label>
                            <button 
                              type="button"
                              onClick={() => setActiveDropdown(activeDropdown === 'date' ? null : 'date')}
                              className="w-full bg-transparent border-b border-white/10 py-2 flex justify-between items-center text-white text-sm focus:border-primary transition-colors"
                            >
                              <span>{mounted ? formatDate(selectedDate) : "--- --"}</span>
                              <svg className={`w-3 h-3 transition-transform duration-500 ${activeDropdown === 'date' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 9l-7 7-7-7" />
                              </svg>
                            </button>
                            
                            {/* Calendar Dropdown */}
                            <div className={`absolute top-full left-0 md:left-auto md:right-0 w-[240px] md:w-[280px] z-30 bg-[#0A0A0A] border border-white/10 mt-2 p-4 md:p-6 transition-all duration-500 shadow-2xl ${activeDropdown === 'date' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                              <div className="flex justify-between items-center mb-6">
                                <button 
                                  type="button"
                                  onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1))}
                                  className="text-primary/40 hover:text-primary p-2 transition-colors"
                                >
                                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M15 19l-7-7 7-7" strokeWidth={2} /></svg>
                                </button>
                                <span className="text-[10px] uppercase tracking-widest text-white font-bold">
                                  {mounted ? viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : "Loading..."}
                                </span>
                                <button 
                                  type="button"
                                  onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1))}
                                  className="text-primary/40 hover:text-primary p-2 transition-colors"
                                >
                                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth={2} /></svg>
                                </button>
                              </div>
                              <div className="grid grid-cols-7 gap-1 text-center mb-4">
                                {['S','M','T','W','T','F','S'].map((d, i) => (
                                  <span key={i} className="text-[8px] text-primary/20 font-bold">{d}</span>
                                ))}
                              </div>
                              <div className="grid grid-cols-7 gap-1 md:gap-2">
                                {mounted && renderCalendar()}
                              </div>
                            </div>
                          </div>

                          {/* Custom Dual Dropdown for Time (Hour & Minute) */}
                          <div className="space-y-2 relative">
                            <label className="text-[8px] uppercase tracking-widest text-primary/60">Desired Time</label>
                            <div className="grid grid-cols-2 gap-4">
                              {/* Hour Picker */}
                              <div className="relative">
                                <button 
                                  type="button"
                                  onClick={() => setActiveDropdown(activeDropdown === 'hour' ? null : 'hour')}
                                  className="w-full bg-transparent border-b border-white/10 py-2 flex justify-between items-center text-white text-sm focus:border-primary transition-colors"
                                >
                                  <span>{timeHour}</span>
                                  <svg className={`w-2 h-2 opacity-40 transition-transform ${activeDropdown === 'hour' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M19 9l-7 7-7-7" strokeWidth={2} />
                                  </svg>
                                </button>
                                <div className={`absolute top-full left-0 w-full z-30 bg-[#0A0A0A] border border-white/10 mt-2 max-h-40 overflow-y-auto transition-all duration-500 ${activeDropdown === 'hour' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                                  {hourOptions.map((opt) => (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => {
                                        setTimeHour(opt);
                                        setActiveDropdown(null);
                                      }}
                                      className="w-full px-3 py-2 text-left text-[10px] text-primary/40 hover:text-primary hover:bg-white/5"
                                    >
                                      {opt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                              {/* Minute Picker */}
                              <div className="relative">
                                <button 
                                  type="button"
                                  onClick={() => setActiveDropdown(activeDropdown === 'minute' ? null : 'minute')}
                                  className="w-full bg-transparent border-b border-white/10 py-2 flex justify-between items-center text-white text-sm focus:border-primary transition-colors"
                                >
                                  <span>{timeMinute}</span>
                                  <svg className={`w-2 h-2 opacity-40 transition-transform ${activeDropdown === 'minute' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path d="M19 9l-7 7-7-7" strokeWidth={2} />
                                  </svg>
                                </button>
                                <div className={`absolute top-full left-0 w-full z-30 bg-[#0A0A0A] border border-white/10 mt-2 transition-all duration-500 ${activeDropdown === 'minute' ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-2 pointer-events-none'}`}>
                                  {minuteOptions.map((opt) => (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => {
                                        setTimeMinute(opt);
                                        setActiveDropdown(null);
                                      }}
                                      className="w-full px-3 py-2 text-left text-[10px] text-primary/40 hover:text-primary hover:bg-white/5"
                                    >
                                      {opt}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        <button 
                          disabled={isSubmitting}
                          className="w-full py-4 md:py-5 border border-primary/30 text-primary text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-primary hover:text-black transition-all duration-700 mt-6 md:mt-8 relative overflow-hidden group"
                        >
                          <span className={`transition-all duration-500 ${isSubmitting ? 'opacity-0' : 'opacity-100'}`}>
                            Dispatch Inquiry
                          </span>
                          {isSubmitting && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                            </div>
                          )}
                        </button>
                        
                        <p className="text-[8px] text-center text-primary/20 uppercase tracking-widest leading-relaxed">
                          Confirmation will be sent via encrypted channel within 24 hours.
                        </p>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Locations Footer */}
        <div className="mt-24 lg:mt-32 pt-12 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-[0.4em] text-primary/30">
          <p>Jl. Purus 1 no.1f, Padang</p>
          <p>Jl. Sutan Usman, Payakumbuh</p>
        </div>
      </div>
    </section>
  );
}
