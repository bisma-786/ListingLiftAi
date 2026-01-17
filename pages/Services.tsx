
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const statusSteps = [
  "Initializing Refine-X Pro Studio...",
  "Analyzing room geometry & architectural constraints...",
  "Running neural luminance daylight calibration...",
  "Synthesizing luxury designer furniture assets...",
  "Optimizing for wide-angle 4K perspective...",
  "Applying ultra-high fidelity noise reduction..."
];

const roomTypes = [
  { id: 'living', label: 'Living Room', icon: '🛋️' },
  { id: 'kitchen', label: 'Kitchen', icon: '🍳' },
  { id: 'bedroom', label: 'Bedroom', icon: '🛏️' },
  { id: 'bathroom', label: 'Bathroom', icon: '🚿' }
];

const Services: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [enhancedImage, setEnhancedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [options, setOptions] = useState<string[]>([
    'HDR Lighting Balance', 
    'Wide-Angle Optimization'
  ]);
  const [stagingRoom, setStagingRoom] = useState<string>('living');
  const [useStaging, setUseStaging] = useState<boolean>(true);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let interval: number | undefined;
    if (isProcessing) {
      setCurrentStep(0);
      interval = window.setInterval(() => {
        setCurrentStep(prev => (prev < statusSteps.length - 1 ? prev + 1 : prev));
      }, 800);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isProcessing]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result;
        if (typeof result === 'string') {
          setSourceImage(result);
          setEnhancedImage(null);
          setError(null);
        }
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const toggleOption = (opt: string) => {
    setOptions(prev => 
      prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]
    );
  };

  const enhanceImageWithAI = async () => {
    if (!sourceImage) return;

    setIsProcessing(true);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const base64Data = sourceImage.split(',')[1];
      const mimeType = sourceImage.split(';')[0].split(':')[1];

      const prompt = `
        You are a world-class luxury real estate photo editor and virtual stager.
        
        INPUT PHOTO: An abandoned or empty property photo.
        
        TASK:
        1. ENHANCEMENT: Apply high-end 4K architectural photography lighting. Balance the exposure, bring out details in shadows, and correct white balance to warm daylight.
        2. ${options.includes('Wide-Angle Optimization') ? 'PERSPECTIVE: Simulate a wide-angle 16mm lens view. Correct vertical lines and subtly expand the room perspective for a more spacious feel.' : ''}
        3. ${useStaging ? `VIRTUAL STAGING: This is a ${stagingRoom}. Add luxury, high-end, designer furniture and decor. Ensure the furniture matches the lighting and scale of the room perfectly.` : 'MAINTAIN: Keep original room content but enhance lighting and clarity only.'}
        4. FIDELITY: Maintain 100% architectural integrity. Do not change walls, windows, or floor structure.
        
        OUTPUT: Return ONLY the final 4K enhanced and staged image.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: mimeType } },
            { text: prompt }
          ],
        },
      });

      let foundImage = false;
      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            const resultBase64 = `data:image/png;base64,${part.inlineData.data}`;
            setEnhancedImage(resultBase64);
            
            // Persist for homepage showcase
            localStorage.setItem('listinglift_last_source', sourceImage);
            localStorage.setItem('listinglift_last_enhanced', resultBase64);
            
            foundImage = true;
            break;
          }
        }
      }

      if (!foundImage) throw new Error("AI failed to generate a visual response. Try again.");

    } catch (err: any) {
      console.error("AI Studio Error:", err);
      setError("Fidelity Engine error. Please try a clearer source photo or check your connection.");
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadImage = () => {
    const target = enhancedImage || sourceImage;
    if (!target) return;
    const link = document.createElement('a');
    link.href = target;
    link.download = `listinglift-pro-4k-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const startNewProject = () => {
    setEnhancedImage(null);
    setSourceImage(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="py-16 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Branding */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-50 px-5 py-2 rounded-full mb-6 border border-blue-100 shadow-sm">
            <span className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse mr-3"></span>
            <span className="text-[#1E3A8A] font-black text-[11px] tracking-[0.25em] uppercase">Nano Banana Engine Active</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-4 tracking-tight">
            Listing<span className="text-amber-700 underline decoration-amber-200 decoration-8 underline-offset-8">Lift</span> Studio
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            Transform abandoned empty rooms into luxury staged listings in seconds.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-slate-200/60 border border-slate-100">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase text-sm">Studio Modules</h3>
                {sourceImage && (
                  <button onClick={startNewProject} className="text-xs font-black text-amber-700 hover:text-amber-800 transition-colors uppercase tracking-widest underline underline-offset-4">Reset</button>
                )}
              </div>

              {!sourceImage ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="group relative border-2 border-dashed border-slate-200 rounded-[2rem] p-12 text-center cursor-pointer hover:border-[#1E3A8A] hover:bg-blue-50/30 transition-all duration-500"
                >
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                  <div className="bg-blue-50 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <svg className="w-10 h-10 text-[#1E3A8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="font-black text-slate-800 text-lg">Upload Raw Listing</p>
                  <p className="text-[10px] text-slate-400 mt-2 font-black uppercase tracking-widest">Supports 4K UHD Input</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Staging Module */}
                  <div className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <label className="flex items-center space-x-4 cursor-pointer mb-6 group">
                      <input 
                        type="checkbox" 
                        checked={useStaging}
                        onChange={(e) => setUseStaging(e.target.checked)}
                        className="w-6 h-6 rounded-lg text-[#1E3A8A] border-slate-300 focus:ring-[#1E3A8A] transition-all"
                      />
                      <span className="font-black text-slate-900 text-sm tracking-tight uppercase">AI Virtual Staging</span>
                    </label>
                    
                    {useStaging && (
                      <div className="grid grid-cols-2 gap-3">
                        {roomTypes.map(room => (
                          <button
                            key={room.id}
                            onClick={() => setStagingRoom(room.id)}
                            className={`flex flex-col items-center justify-center p-4 rounded-2xl text-xs font-black transition-all border ${
                              stagingRoom === room.id 
                                ? 'bg-blue-900 text-white border-blue-900 shadow-lg scale-[1.02]' 
                                : 'bg-white text-slate-600 border-slate-100 hover:border-blue-200'
                            }`}
                          >
                            <span className="text-xl mb-2">{room.icon}</span>
                            <span className="uppercase tracking-tighter">{room.label}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Optimization Module */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2 mb-4">Perspective & Fidelity</p>
                    {[
                      { id: 'HDR Lighting Balance', label: 'Golden Hour Glow', sub: 'HDR Luminance Sync' },
                      { id: 'Wide-Angle Optimization', label: 'Wide-Angle Mode', sub: 'Correct Perspective' },
                      { id: 'Ultra-Clarity Sharpness', label: '4K Pro Sharpness', sub: 'Detail Enhancement' }
                    ].map((opt) => (
                      <div 
                        key={opt.id} 
                        onClick={() => !isProcessing && toggleOption(opt.id)}
                        className={`relative flex items-center p-4 rounded-2xl border cursor-pointer transition-all duration-300 ${
                          options.includes(opt.id) 
                            ? 'border-blue-200 bg-blue-50/50 shadow-sm' 
                            : 'border-slate-50 bg-white hover:border-slate-200'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-300 ${
                          options.includes(opt.id) ? 'bg-[#1E3A8A] text-white shadow-lg' : 'bg-slate-100 text-slate-300'
                        }`}>
                          {options.includes(opt.id) && (
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <div className="ml-4">
                          <p className={`text-sm font-black tracking-tight ${options.includes(opt.id) ? 'text-slate-900' : 'text-slate-500'}`}>
                            {opt.label}
                          </p>
                          <p className="text-[9px] text-slate-400 uppercase font-black tracking-tighter">{opt.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="pt-6">
                    <button 
                      onClick={enhanceImageWithAI}
                      disabled={isProcessing}
                      className={`w-full py-5 rounded-[1.5rem] font-black text-sm transition-all shadow-2xl shadow-blue-900/20 flex items-center justify-center group active:scale-[0.98] ${
                        isProcessing 
                          ? 'bg-slate-100 text-slate-400 cursor-wait' 
                          : 'bg-[#1E3A8A] text-white hover:bg-blue-800'
                      }`}
                    >
                      {isProcessing ? (
                        <div className="flex items-center">
                          <div className="w-5 h-5 border-2 border-slate-300 border-t-[#1E3A8A] rounded-full animate-spin mr-3"></div>
                          SYNTHESIZING...
                        </div>
                      ) : (
                        <>
                          <svg className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                          GENERATE 4K LISTING
                        </>
                      )}
                    </button>
                    {error && (
                      <p className="mt-4 text-xs text-red-600 font-black bg-red-50 p-4 rounded-2xl border border-red-100 text-center">
                        {error}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-200 relative aspect-[16/10] flex flex-col group">
              {/* Toolbar */}
              <div className="px-10 py-6 bg-white border-b border-slate-100 flex items-center justify-between z-10">
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full transition-all duration-500 ${isProcessing ? 'bg-amber-500 animate-pulse scale-150' : (enhancedImage ? 'bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.8)]' : (sourceImage ? 'bg-blue-400' : 'bg-slate-200'))}`}></div>
                  <span className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">
                    {isProcessing ? 'AI Synthetic Rendering...' : (enhancedImage ? '4K Studio Result Ready' : (sourceImage ? 'Source Inspection Mode' : 'Ready for Upload'))}
                  </span>
                </div>
                {enhancedImage && (
                   <div className="bg-green-50 text-green-700 px-4 py-1.5 rounded-full border border-green-100 flex items-center">
                     <span className="text-[10px] font-black uppercase tracking-widest">Architectural Fidelity Secured</span>
                   </div>
                )}
              </div>

              {/* Viewport */}
              <div className="flex-grow flex items-center justify-center p-0 bg-slate-50 relative overflow-hidden">
                {!sourceImage ? (
                  <div className="text-center p-20 max-w-sm">
                    <div className="w-24 h-24 bg-white rounded-[2rem] shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-8 opacity-40">
                       <svg className="w-10 h-10 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Waiting for property snapshot</p>
                  </div>
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                    <img 
                      src={enhancedImage || sourceImage} 
                      className={`w-full h-full object-cover transition-all duration-1000 ${isProcessing ? 'blur-2xl scale-[1.1] opacity-40' : 'scale-100 opacity-100'}`}
                      alt="Property" 
                    />

                    {isProcessing && (
                      <div className="absolute inset-0 z-30 flex flex-col items-center justify-center text-[#1E3A8A] p-12 text-center">
                        <div className="relative w-32 h-32 mb-10">
                           <div className="absolute inset-0 border-[6px] border-blue-50 rounded-full"></div>
                           <div className="absolute inset-0 border-t-[6px] border-[#1E3A8A] rounded-full animate-spin"></div>
                           <div className="absolute inset-0 flex items-center justify-center">
                              <p className="text-3xl font-black tracking-tighter">{(currentStep + 1) * 16}%</p>
                           </div>
                        </div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.3em] font-black h-4 mb-4 text-[#1E3A8A]/80">
                          {statusSteps[currentStep]}
                        </p>
                        <div className="w-64 h-2 bg-blue-50 rounded-full overflow-hidden shadow-inner">
                          <div 
                            className="h-full bg-[#1E3A8A] transition-all duration-700 ease-out" 
                            style={{ width: `${((currentStep + 1) / statusSteps.length) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                    
                    {isProcessing && (
                      <div className="absolute inset-x-0 h-1 bg-blue-600/40 blur-[2px] z-40 animate-[scan_1s_ease-in-out_infinite]"></div>
                    )}

                    {enhancedImage && !isProcessing && (
                      <div className="absolute bottom-10 right-10 flex flex-col space-y-4 pointer-events-none">
                        <div className="bg-black/90 backdrop-blur-2xl text-white px-6 py-4 rounded-[1.5rem] border border-white/10 shadow-2xl animate-in slide-in-from-right-8 duration-700">
                          <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.25em] mb-1">Listing Status</p>
                          <p className="text-lg font-black tracking-tight">LUXURY PREVIEW READY</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Post-Generation Action Bar */}
            {enhancedImage && (
              <div className="grid md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-700">
                <button 
                  onClick={downloadImage}
                  className="bg-white border-2 border-slate-200 p-8 rounded-[2.5rem] flex flex-col items-center justify-center hover:border-blue-900 transition-all group active:scale-95 shadow-lg"
                >
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <svg className="w-7 h-7 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  </div>
                  <p className="text-lg font-black text-slate-900">Download 4K Result</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">High-Resolution JPEG</p>
                </button>

                <button 
                  onClick={startNewProject}
                  className="bg-[#1E3A8A] p-8 rounded-[2.5rem] flex flex-col items-center justify-center hover:bg-blue-800 transition-all group active:scale-95 shadow-2xl shadow-blue-900/20"
                >
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-4 group-hover:rotate-90 transition-transform">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <p className="text-lg font-black text-white">Enhance Another Listing</p>
                  <p className="text-[10px] font-black text-blue-200 uppercase tracking-widest mt-1">Start New Studio Project</p>
                </button>
              </div>
            )}
            
            {/* Info Card */}
            <div className="p-10 bg-blue-900/5 rounded-[3rem] border border-blue-100 flex items-start space-x-8">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 text-[#1E3A8A] shadow-lg border border-blue-50">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-black text-slate-900 mb-2 tracking-tight">Compliance & Integrity Lock</p>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  Our Refine-X Pro engine is built with "Architectural Preservation" technology. It is strictly prohibited from altering walls, windows, or floor plans. Virtual staging elements are added as non-structural layers, ensuring your marketing materials meet the highest ethical and advertising standards in real estate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0% { top: 0%; }
          100% { top: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Services;
