
import React, { useEffect, useState } from 'react';

interface HomeProps {
  onNavigateServices: () => void;
}

const Home: React.FC<HomeProps> = ({ onNavigateServices }) => {
  const [userOriginal, setUserOriginal] = useState<string | null>(null);
  const [userEnhanced, setUserEnhanced] = useState<string | null>(null);

  // Fallback "Proven Results" images (Mirrors the user's reference images)
  const defaultBefore = "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop"; 
  const defaultAfter = "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop";

  useEffect(() => {
    // Check if there are any real processed results from the user's session
    const storedOriginal = localStorage.getItem('listinglift_last_source');
    const storedEnhanced = localStorage.getItem('listinglift_last_enhanced');
    
    if (storedOriginal && storedEnhanced) {
      setUserOriginal(storedOriginal);
      setUserEnhanced(storedEnhanced);
    }
  }, []);

  const hasRealResults = !!(userOriginal && userEnhanced);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="text-center lg:text-left mb-16 lg:mb-0">
              <div className="inline-flex items-center bg-amber-50 px-4 py-2 rounded-full mb-8 border border-amber-100 shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-amber-600 mr-2 animate-pulse"></span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-900">
                  {hasRealResults ? "Recent Session Result" : "4K Virtual Staging Demo"}
                </span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-blue-900 leading-[1.1] mb-8">
                From <span className="text-amber-800">Abandoned</span> Shells to <span className="text-blue-700">Luxury</span> Homes.
              </h1>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Our AI corrects lighting, optimizes camera perspectives, and virtually stages empty spaces with designer furniture in seconds.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-5">
                <button 
                  onClick={onNavigateServices}
                  className="px-10 py-5 bg-blue-900 text-white rounded-2xl font-black text-lg hover:bg-blue-800 transition-all shadow-2xl shadow-blue-900/30 active:scale-95 flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Open AI Studio
                </button>
                <button 
                  onClick={onNavigateServices}
                  className="px-10 py-5 bg-white text-blue-900 border-2 border-slate-200 rounded-2xl font-black text-lg hover:border-blue-900 transition-all active:scale-95"
                >
                  {hasRealResults ? "Enhance Another" : "View Proven Results"}
                </button>
              </div>
              
              <div className="mt-12 flex items-center justify-center lg:justify-start space-x-6 text-sm text-slate-500">
                <div className="flex -space-x-3">
                  {[11, 12, 13, 14].map((i) => (
                    <img 
                      key={i}
                      className="w-10 h-10 rounded-full border-4 border-white shadow-sm" 
                      src={`https://i.pravatar.cc/100?img=${i}`} 
                      alt="Agent" 
                    />
                  ))}
                </div>
                <div className="text-left">
                  <p className="font-black text-slate-900 text-base leading-none">Used by 1,200+ agents</p>
                  <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-tighter">Global Brokerage Standard</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              {/* Dual Frame Showcase */}
              <div className="flex flex-col space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
                  {/* Before Frame */}
                  <div className="flex flex-col space-y-3">
                    <div className="relative group overflow-hidden rounded-[2.5rem] border border-slate-200 shadow-lg bg-slate-100 aspect-[4/3]">
                      <img 
                        src={userOriginal || defaultBefore} 
                        alt="Before" 
                        className="w-full h-full object-cover grayscale opacity-70" 
                      />
                      <div className="absolute top-6 left-6">
                        <span className="bg-black/70 backdrop-blur-md text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl">
                          BEFORE: RAW CAPTURE
                        </span>
                      </div>
                    </div>
                    {!hasRealResults && (
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 text-center">
                        Dim, Empty, and Uninviting
                      </p>
                    )}
                  </div>

                  {/* After Frame */}
                  <div className="flex flex-col space-y-3">
                    <div className="relative group overflow-hidden rounded-[2.5rem] border-4 border-blue-900 shadow-2xl bg-white aspect-[4/3] transform xl:translate-y-4">
                      <img 
                        src={userEnhanced || defaultAfter} 
                        alt="After" 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      />
                      <div className="absolute top-6 left-6">
                        <span className="bg-blue-900 text-white px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl border border-blue-800">
                          AFTER: AI LUXURY STAGED
                        </span>
                      </div>
                      <div className="absolute bottom-6 right-6 bg-white/95 backdrop-blur-md px-5 py-2.5 rounded-2xl shadow-2xl flex items-center space-x-3 border border-slate-100">
                        <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></div>
                        <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">4K HI-FIDELITY</span>
                      </div>
                    </div>
                    {!hasRealResults && (
                      <p className="text-[10px] font-black text-blue-900 uppercase tracking-widest px-4 text-center">
                        Bright, Designer Staged, High-End
                      </p>
                    )}
                  </div>
                </div>

                {/* Empty State Message */}
                {!hasRealResults && (
                  <div className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100/50 text-center animate-in fade-in slide-in-from-bottom-2">
                    <p className="text-sm font-bold text-blue-900">
                      “Upload an image in the studio to see real results for your listing.”
                    </p>
                  </div>
                )}
              </div>

              {/* Tagline */}
              <p className="text-center lg:text-right text-xs font-black text-slate-300 uppercase tracking-[0.4em] pt-4">
                Fidelity Preservation Logic v7.2
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-slate-50 py-12 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all">
            <span className="text-2xl font-black tracking-tighter text-slate-900">BROKERAGE.</span>
            <span className="text-2xl font-black tracking-tighter text-slate-900">REALTY CO.</span>
            <span className="text-2xl font-black tracking-tighter text-slate-900">LUXESTATE</span>
            <span className="text-2xl font-black tracking-tighter text-slate-900">PRIMEHOUSE</span>
            <span className="text-2xl font-black tracking-tighter text-slate-900">MODERNPROP</span>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-blue-900 mb-6 tracking-tight">Professional-Grade Assets</h2>
            <p className="text-slate-500 max-w-xl mx-auto font-medium">Built to transform phone snapshots into high-converting marketing materials.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "4K AI Staging",
                desc: "Sophisticated designer furniture placement that matches lighting and perspective perfectly.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
                color: "bg-amber-100 text-amber-700"
              },
              {
                title: "Angle Correction",
                desc: "Correct barrel distortion and widen field-of-view in tight bathrooms and small kitchens.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
                  </svg>
                ),
                color: "bg-blue-100 text-blue-700"
              },
              {
                title: "Golden Hour HDR",
                desc: "Advanced exposure balancing to illuminate rooms while preserving scenic window views.",
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707-.707" />
                  </svg>
                ),
                color: "bg-green-100 text-green-700"
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
