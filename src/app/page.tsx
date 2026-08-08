'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import HypeLoadingAdvert from '@/components/HypeLoadingAdvert';

export default function Home() {
  const router = useRouter();
  const [showAd, setShowAd] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCreateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowAd(true);
  };

  const handleAdComplete = () => {
    setShowAd(false);
    router.push('/create');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const faqs = [
    {
      q: 'Who can participate in Hacker House Goa?',
      a: "Anyone with a passion for building! Whether you're a developer, designer, product manager, or hardware hacker - you're welcome here. Teams of 1-3 people are encouraged."
    },
    {
      q: 'How does the Image ID generator work?',
      a: 'Upload your photo, select one of the four official HH Goa 2026 poster templates, enter your name, role, X handle, adjust crop/zoom/rotate controls, and export a high-res image ready for X (Twitter).'
    },
    {
      q: 'Is participation in HH Goa free?',
      a: "Yes! Participation in Hacker House Goa is completely free. We provide workspace, high-speed fiber WiFi, meals, and caffeine during the 4-day event."
    },
    {
      q: 'What should I bring to the event?',
      a: "Bring your laptop, charger, hardware components, and your creative energy. We'll handle power outlets, wifi, meals, and ocean vibes."
    }
  ];

  return (
    <div className="min-h-screen bg-[#fffbe8] text-black selection:bg-hh-pink selection:text-hh-yellow flex flex-col font-mono overflow-x-hidden">
      {/* 3-Second Hype Loading Screen Advert */}
      <HypeLoadingAdvert isOpen={showAd} onComplete={handleAdComplete} />

      {/* Navigation Header */}
      <header className="border-b border-black w-full sticky top-0 bg-[#fffbe8]/95 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 sm:space-x-6">
            <Link href="/" className="font-bold tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm hover:text-hh-pink transition-colors whitespace-nowrap">
              HH GOA 2026
            </Link>
            <span className="font-mono text-xs text-neutral-400 hidden sm:inline-block">
              · 28 – 31 OCT
            </span>
          </div>

          <nav className="hidden md:flex space-x-8 text-xs font-bold uppercase tracking-wider">
            <button onClick={() => scrollToSection('vibes-section')} className="hover:text-hh-pink transition-colors">
              POSTER VIBES
            </button>
            <button onClick={() => scrollToSection('about-section')} className="hover:text-hh-pink transition-colors">
              ABOUT
            </button>
            <button onClick={() => scrollToSection('timeline-section')} className="hover:text-hh-pink transition-colors">
              TIMELINE
            </button>
            <button onClick={() => scrollToSection('faq-section')} className="hover:text-hh-pink transition-colors">
              FAQ
            </button>
          </nav>

          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={handleCreateClick}
              className="bg-hh-green hover:bg-black text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest px-3 py-2 sm:px-5 sm:py-2.5 border border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] sm:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-150 whitespace-nowrap"
            >
              CREATE YOUR ID
            </button>
          </div>
        </div>
      </header>

      {/* Ticker Tape Banner */}
      <div className="bg-black text-hh-yellow border-b border-black overflow-hidden whitespace-nowrap py-2 text-[10px] sm:text-xs font-mono font-bold tracking-widest uppercase select-none">
        <div className="inline-block animate-marquee">
          HH GOA 2026 · OCT 28-31 · 500 ELITE BUILDERS · HIGH-SPEED FIBER · OCEAN AT YOUR DOORSTEP · #FRAMEINGOA · LESS NOISE MORE SIGNAL ·&nbsp;
        </div>
        <div className="inline-block animate-marquee" aria-hidden="true">
          HH GOA 2026 · OCT 28-31 · 500 ELITE BUILDERS · HIGH-SPEED FIBER · OCEAN AT YOUR DOORSTEP · #FRAMEINGOA · LESS NOISE MORE SIGNAL ·&nbsp;
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="hero-section min-h-[85vh] flex flex-col justify-center border-b border-black px-4 sm:px-6 lg:px-8 relative overflow-hidden py-10 sm:py-16">
          {/* Grid pattern background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Typographic Column */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
              <div className="space-y-3 sm:space-y-4">
                <span className="inline-block text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] font-semibold text-hh-pink bg-hh-pink/10 border border-hh-pink/20 px-2.5 py-1 rounded-full">
                  OFFICIAL HH GOA 2026 DIGITAL ACTIVATION
                </span>
                
                <h1 className="text-4xl xs:text-5xl sm:text-7xl md:text-[9rem] lg:text-[11rem] font-bold tracking-tight text-hh-green font-display leading-[0.85] sm:leading-[0.8] uppercase break-words">
                  <span className="block">HACKER HOUSE</span>
                  <span className="block text-stroke-pink">IMAGE ID</span>
                </h1>
              </div>

              <p className="text-base sm:text-xl text-neutral-800 font-mono max-w-xl leading-relaxed">
                Turn your mugshot into your official Hacker House Goa 2026 identity. 4 custom poster templates, HHG26-#### Builder IDs, meme quote badges, and instant 1-click sharing on X.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  onClick={handleCreateClick}
                  className="bg-hh-yellow text-black hover:bg-black hover:text-white px-6 sm:px-8 py-4 sm:py-5 border-2 border-black font-bold uppercase tracking-wider text-xs sm:text-sm text-center shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 transition-all duration-200"
                >
                  CREATE YOUR IMAGE ID NOW →
                </button>

                <button
                  onClick={() => scrollToSection('vibes-section')}
                  className="px-4 py-3 font-mono text-xs uppercase tracking-wider hover:underline flex items-center justify-center space-x-2 text-neutral-700"
                >
                  <span>SEE POSTER VIBES</span>
                  <span className="animate-bounce">↓</span>
                </button>
              </div>
            </div>

            {/* Right Deck of Cards Showcase (Matching attached design mockup) */}
            <div className="lg:col-span-5 relative flex justify-center py-4 sm:py-6 overflow-hidden">
              <div className="relative w-full max-w-lg h-[380px] xs:h-[420px] sm:h-[460px] flex items-center justify-center scale-[0.82] xs:scale-[0.92] sm:scale-100 origin-center">
                {/* Card 1: Goa Builder (Far left behind) */}
                <div className="absolute left-0 sm:left-2 top-0 w-44 xs:w-48 sm:w-56 bg-white border-2 border-black p-2 sm:p-2.5 shadow-[4px_4px_0px_0px_rgba(11,104,57,1)] sm:shadow-[6px_6px_0px_0px_rgba(11,104,57,1)] z-10 transition-transform duration-300 hover:z-50 hover:-translate-y-2">
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-100 border border-black">
                    <img src="/hhgoa-poster-1.png" alt="Goa Builder" className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-2 text-left">
                    <p className="text-[10px] sm:text-[11px] font-bold text-black tracking-tight">GOA BUILDER</p>
                  </div>
                </div>

                {/* Card 2: Game On (Overlaps Card 1) */}
                <div className="absolute left-10 xs:left-14 sm:left-20 top-3 sm:top-6 w-44 xs:w-48 sm:w-56 bg-white border-2 border-black p-2 sm:p-2.5 shadow-[4px_4px_0px_0px_rgba(255,0,128,1)] sm:shadow-[6px_6px_0px_0px_rgba(255,0,128,1)] z-20 transition-transform duration-300 hover:z-50 hover:-translate-y-2">
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-100 border border-black">
                    <img src="/hhgoa-poster-2.png" alt="Game On" className="w-full h-full object-cover" />
                  </div>
                  <div className="mt-2 text-left">
                    <p className="text-[10px] sm:text-[11px] font-bold text-black tracking-tight">GAME ON</p>
                  </div>
                </div>

                {/* Card 3: Pixel Arcade (Overlaps Card 2) */}
                <div className="absolute left-20 xs:left-28 sm:left-38 top-6 sm:top-12 w-44 xs:w-48 sm:w-56 bg-white border-2 border-black p-2 sm:p-2.5 shadow-[4px_4px_0px_0px_rgba(254,225,1,1)] sm:shadow-[6px_6px_0px_0px_rgba(254,225,1,1)] z-30 transition-transform duration-300 hover:z-50 hover:-translate-y-2">
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-100 border border-black">
                    <img src="/hhgoa-poster-3.png" alt="Pixel Arcade" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-[10px] sm:text-[11px] font-bold text-black tracking-tight">PIXEL ARCADE</p>
                    <span className="text-[7px] sm:text-[8px] bg-hh-yellow text-black font-bold px-1 sm:px-1.5 py-0.5 border border-black">8-BIT</span>
                  </div>
                </div>

                {/* Card 4: Sunset Retro (Front-most card on the right with pink NEW badge) */}
                <div className="absolute left-30 xs:left-42 sm:left-56 top-9 sm:top-18 w-44 xs:w-48 sm:w-56 bg-white border-2 border-black p-2 sm:p-2.5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] sm:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] z-40 transition-transform duration-300 hover:z-50 hover:-translate-y-2">
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-100 border border-black">
                    <img src="/hhgoa-poster-4.png" alt="Sunset Retro" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <p className="text-[10px] sm:text-[11px] font-bold text-black tracking-tight">SUNSET RETRO</p>
                    <span className="text-[7px] sm:text-[8px] bg-hh-pink text-white font-bold px-1 sm:px-1.5 py-0.5 border border-black">NEW</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Poster Vibes Showcase Section */}
        <section id="vibes-section" className="py-24 px-4 sm:px-6 lg:px-8 border-b border-black">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-hh-pink font-bold">01 / FOUR COLLECTIBLE VIBES</p>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-hh-green uppercase">
                CHOOSE YOUR IDENTITY
              </h2>
              <p className="text-sm font-mono text-neutral-600 max-w-xl mx-auto">
                Each poster represents a unique HH Goa 2026 identity. Pick yours and customize your HHG26-#### Builder ID.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Card 1 */}
              <div className="border-2 border-black bg-white p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:border-hh-green hover:shadow-[10px_10px_0px_0px_rgba(11,104,57,1)] transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="aspect-[4/5] overflow-hidden border border-black relative">
                    <img src="/hhgoa-poster-1.png" alt="Goa Builder" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-2 left-2 bg-black text-white text-[9px] font-bold tracking-wider uppercase px-2 py-0.5">
                      CLASSIC
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black uppercase">01. GOA BUILDER</h3>
                    <p className="text-[11px] font-mono text-neutral-500 mt-1">Chill Goa energy. Sunset, oars, and signpost HHG26 ID.</p>
                  </div>
                </div>

                <button
                  onClick={handleCreateClick}
                  className="mt-4 w-full text-center py-2.5 bg-hh-green text-white font-bold text-xs uppercase tracking-wider border border-black hover:bg-black transition-colors"
                >
                  CREATE THIS VIBE →
                </button>
              </div>

              {/* Card 2 */}
              <div className="border-2 border-black bg-white p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:border-hh-pink hover:shadow-[10px_10px_0px_0px_rgba(255,0,128,1)] transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="aspect-[4/5] overflow-hidden border border-black relative">
                    <img src="/hhgoa-poster-2.png" alt="Game On" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-2 left-2 bg-hh-pink text-white text-[9px] font-bold tracking-wider uppercase px-2 py-0.5">
                      ACTION
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black uppercase">02. GAME ON</h3>
                    <p className="text-[11px] font-mono text-neutral-500 mt-1">Full hackathon mode. Megaphone & diagonal ribbon HHG26 ID.</p>
                  </div>
                </div>

                <button
                  onClick={handleCreateClick}
                  className="mt-4 w-full text-center py-2.5 bg-hh-pink text-white font-bold text-xs uppercase tracking-wider border border-black hover:bg-black transition-colors"
                >
                  CREATE THIS VIBE →
                </button>
              </div>

              {/* Card 3 */}
              <div className="border-2 border-black bg-white p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:border-hh-yellow hover:shadow-[10px_10px_0px_0px_rgba(254,225,1,1)] transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="aspect-[4/5] overflow-hidden border border-black relative">
                    <img src="/hhgoa-poster-3.png" alt="Pixel Arcade" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-2 left-2 bg-hh-yellow text-black text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 border border-black">
                      8-BIT
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black uppercase">03. PIXEL ARCADE</h3>
                    <p className="text-[11px] font-mono text-neutral-500 mt-1">Retro 8-bit mode. Pixel hearts, castle, and capsule box ID.</p>
                  </div>
                </div>

                <button
                  onClick={handleCreateClick}
                  className="mt-4 w-full text-center py-2.5 bg-hh-yellow text-black font-bold text-xs uppercase tracking-wider border border-black hover:bg-black hover:text-white transition-colors"
                >
                  CREATE THIS VIBE →
                </button>
              </div>

              {/* Card 4 */}
              <div className="border-2 border-black bg-white p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:border-black hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 flex flex-col justify-between group">
                <div className="space-y-3">
                  <div className="aspect-[4/5] overflow-hidden border border-black relative">
                    <img src="/hhgoa-poster-4.png" alt="Sunset Retro" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <span className="absolute top-2 left-2 bg-hh-pink text-white text-[9px] font-bold tracking-wider uppercase px-2 py-0.5">
                      NEW VIBE
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-black uppercase">04. SUNSET RETRO</h3>
                    <p className="text-[11px] font-mono text-neutral-500 mt-1">Meme quote & X handle mode. Yellow pill fields & beach sunset.</p>
                  </div>
                </div>

                <button
                  onClick={handleCreateClick}
                  className="mt-4 w-full text-center py-2.5 bg-black text-white font-bold text-xs uppercase tracking-wider border border-black hover:bg-hh-pink transition-colors"
                >
                  CREATE THIS VIBE →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* About HH Goa Section */}
        <section id="about-section" className="border-b border-black bg-hh-green text-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
            <p className="text-xs uppercase tracking-[0.3em] text-hh-yellow font-bold">LESS NOISE. MORE SIGNAL</p>
            <h2 className="text-6xl sm:text-8xl font-bold font-display uppercase tracking-tight text-white leading-none">
              INSIDE THE <span className="text-stroke-yellow">HOUSE</span>
            </h2>
            <p className="text-lg sm:text-xl text-neutral-200 font-mono leading-relaxed max-w-3xl mx-auto">
              Most hackathons are just hype and no substance. We're changing that. From October 28–31, we're taking over Goa for the country's biggest build-station.
            </p>
            <p className="text-sm font-mono text-neutral-300 max-w-2xl mx-auto">
              This is for the developers who live in their terminals and ship things that matter. No fluff, no useless networking—just 500 elite builders, high-speed fiber, and the ocean at your doorstep. If you're ready to lock in and build your legacy, we'll see you on the sand.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 text-center">
              <div className="border border-white/20 p-6 bg-white/5">
                <p className="text-4xl sm:text-5xl font-bold font-display text-hh-yellow">500+</p>
                <p className="text-xs font-mono text-neutral-300 uppercase tracking-widest mt-2">Registrations</p>
              </div>
              <div className="border border-white/20 p-6 bg-white/5">
                <p className="text-4xl sm:text-5xl font-bold font-display text-hh-yellow">100+</p>
                <p className="text-xs font-mono text-neutral-300 uppercase tracking-widest mt-2">Projects</p>
              </div>
              <div className="border border-white/20 p-6 bg-white/5">
                <p className="text-4xl sm:text-5xl font-bold font-display text-hh-yellow">200+</p>
                <p className="text-xs font-mono text-neutral-300 uppercase tracking-widest mt-2">Hackers</p>
              </div>
              <div className="border border-white/20 p-6 bg-white/5">
                <p className="text-4xl sm:text-5xl font-bold font-display text-hh-yellow">$50k+</p>
                <p className="text-xs font-mono text-neutral-300 uppercase tracking-widest mt-2">Bounties</p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section id="timeline-section" className="border-b border-black py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-hh-pink font-semibold">02 / ROADMAP</p>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-hh-green uppercase">THE RHYTHM</h2>
            </div>

            <div className="space-y-6">
              {[
                { day: 'DAY 01', title: 'GENESIS DAY', desc: 'Where it all begins. Team forming, brainstorming, and locking down core ideas.' },
                { day: 'DAY 02', title: 'DAY OF TRIANGLE', desc: 'Problem. Solution. Market validation and mentor feedback reviews.' },
                { day: 'DAY 03', title: 'BUILD DAY', desc: 'Heads down. Ship or ship. Pure programming, API integrations, and testing.' },
                { day: 'DAY 04', title: 'LAUNCH DAY', desc: 'The world watches. Demos, live project pitches, and partner judging.' }
              ].map((item, index) => (
                <div key={index} className="border border-black p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#fffbe8] transition-colors duration-150 group">
                  <span className="font-bold text-hh-pink text-xl tracking-wider min-w-[120px] group-hover:text-black transition-colors">{item.day}</span>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-black uppercase">{item.title}</h3>
                    <p className="text-sm font-mono text-neutral-600 mt-1">{item.desc}</p>
                  </div>
                  <span className="text-xs uppercase font-mono px-3 py-1 bg-hh-green/10 text-hh-green border border-hh-green/20 self-start md:self-auto font-bold">LOCKED IN</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq-section" className="border-b border-black py-24 px-4 sm:px-6 lg:px-8 bg-[#fffbe8]">
          <div className="max-w-3xl mx-auto space-y-12">
            <div className="text-center space-y-2">
              <p className="text-xs uppercase tracking-[0.25em] text-hh-pink font-semibold">03 / FAQS</p>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-hh-green uppercase">QUESTIONS & ANSWERS</h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-black bg-white overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-6 text-left font-bold text-base flex justify-between items-center text-black hover:text-hh-pink transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="text-xl font-mono">{openFaq === idx ? '−' : '+'}</span>
                  </button>

                  {openFaq === idx && (
                    <div className="px-6 pb-6 pt-0 text-sm font-mono text-neutral-600 border-t border-black/10 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black text-white text-center border-b border-black">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-6xl sm:text-8xl font-bold font-display uppercase tracking-tight text-hh-yellow">
              READY TO LOCK IN?
            </h2>
            <p className="text-base font-mono text-neutral-400 max-w-xl mx-auto">
              Create your custom HH Goa 2026 identity card right now. Upload your mugshot, pick a vibe, and post it with #FrameInGoa.
            </p>
            <div>
              <button
                onClick={handleCreateClick}
                className="inline-block bg-hh-pink text-white hover:bg-hh-yellow hover:text-black px-10 py-5 border-2 border-white font-bold uppercase tracking-wider text-base shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-none transition-all duration-200"
              >
                CREATE YOUR IMAGE ID NOW →
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold tracking-[0.25em] text-sm text-hh-yellow">HH GOA 2026</p>
            <p className="text-xs text-neutral-500 font-mono mt-1">© 2026 HH-Goa. All rights reserved.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-wider font-bold">
            <a href="https://hhgoa.com" target="_blank" rel="noopener noreferrer" className="hover:text-hh-pink transition-colors">
              Official Site
            </a>
            <a href="https://x.com/247pmstudio" target="_blank" rel="noopener noreferrer" className="hover:text-hh-pink transition-colors">
              X Profile
            </a>
            <a href="mailto:satapathyprayasu@gmail.com" className="hover:text-hh-pink transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
