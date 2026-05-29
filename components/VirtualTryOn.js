function VirtualTryOn({ isOpen, onClose }) {
  try {
    const [step, setStep] = React.useState('upload'); // upload, scanning, result
    const [files, setFiles] = React.useState([]);
    const [progress, setProgress] = React.useState(0);
    const fileInputRef = React.useRef(null);

    React.useEffect(() => {
      if (!isOpen) {
        setTimeout(() => {
          setStep('upload');
          setFiles([]);
          setProgress(0);
        }, 500); // reset after transition
      }
    }, [isOpen]);

    const handleFileChange = (e) => {
      if (e.target.files && e.target.files.length > 0) {
        const newFiles = Array.from(e.target.files).slice(0, 5); // Max 5 files
        
        const fileUrls = newFiles.map(file => URL.createObjectURL(file));
        setFiles(fileUrls);
        startProcessing();
      }
    };

    const startProcessing = () => {
      setStep('scanning');
      window.audioEngine?.playClick();
      
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.random() * 15;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          setTimeout(() => setStep('result'), 500);
        }
        setProgress(Math.floor(currentProgress));
      }, 300);
    };

    if (!isOpen && step === 'upload') return null;

    return (
      <div 
        data-name="virtual-try-on"
        data-file="components/VirtualTryOn.js"
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'opacity-100 visible backdrop-blur-2xl bg-black/80' : 'opacity-0 invisible backdrop-blur-none bg-black/0'}`}
      >
        <div className={`relative w-full max-w-5xl rounded-3xl border border-white/10 bg-black/40 shadow-2xl overflow-hidden transition-transform duration-700 delay-100 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-10'}`}>
          
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-white/10 relative z-10 bg-black/60">
            <div>
              <h2 className="text-xl font-display uppercase tracking-widest text-white">Neural Fashion</h2>
              <p className="text-xs text-white/50 tracking-[0.2em] uppercase mt-1">Virtual Try-On Core</p>
            </div>
            <button 
              onClick={onClose}
              onMouseEnter={() => window.audioEngine?.playHover()}
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
            >
              <div className="icon-x text-xl"></div>
            </button>
          </div>

          {/* Content Area */}
          <div className="p-8 min-h-[500px] flex flex-col relative z-10">
            {step === 'upload' && (
              <div 
                className="flex-1 border-2 border-dashed border-white/20 rounded-2xl flex flex-col items-center justify-center p-8 text-center hover:border-white/40 transition-colors cursor-pointer group relative overflow-hidden"
                onClick={() => fileInputRef.current?.click()}
                onMouseEnter={() => window.audioEngine?.playHover()}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="icon-cloud-upload text-5xl text-white/50 group-hover:text-white mb-6 transition-colors group-hover:scale-110 duration-500"></div>
                <h3 className="text-2xl font-display text-white mb-2">Initialize Transfer Sequence</h3>
                <p className="text-white/50 text-sm max-w-md mx-auto">Upload 4-5 high-resolution photos (model + garments) to initiate the neural style synthesis.</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  multiple 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>
            )}

            {step === 'scanning' && (
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="relative w-64 h-64 mb-8">
                  <div className="absolute inset-0 border border-white/20 rounded-full animate-[spin_4s_linear_infinite]"></div>
                  <div className="absolute inset-4 border border-indigo-500/30 rounded-full animate-[spin_3s_linear_infinite_reverse]"></div>
                  <div className="absolute inset-8 border border-white/10 rounded-full animate-[spin_5s_linear_infinite]"></div>
                  
                  {files[0] && (
                    <div className="absolute inset-12 rounded-full overflow-hidden">
                      <img src={files[0]} className="w-full h-full object-cover opacity-50 filter grayscale" alt="processing" />
                      <div className="absolute inset-0 bg-indigo-500/20 mix-blend-overlay"></div>
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent h-8 animate-[scan_2s_ease-in-out_infinite]"></div>
                    </div>
                  )}
                </div>
                
                <div className="text-4xl font-display font-bold text-white mb-2 tracking-tighter">
                  {progress}%
                </div>
                <p className="text-xs tracking-[0.3em] uppercase text-white/50 animate-pulse">
                  Processing Neural Mapping...
                </p>
              </div>
            )}

            {step === 'result' && (
              <div className="flex-1 flex flex-col animate-reveal-up">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-xs tracking-[0.2em] uppercase text-white/50 mb-4">Input Data</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {files.map((file, i) => (
                        <div key={i} className="aspect-square rounded-xl overflow-hidden border border-white/10">
                          <img src={file} className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500" alt={`input-${i}`} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-xs tracking-[0.2em] uppercase text-white/50 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      Synthesis Complete
                    </h4>
                    <div className="flex-1 rounded-2xl overflow-hidden border border-white/20 relative group">
                      <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" alt="result" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <button className="w-full py-3 bg-white text-black text-sm font-display uppercase tracking-widest rounded-xl hover:bg-gray-200 transition-colors">
                          Download Output
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <style dangerouslySetInnerHTML={{__html: `
            @keyframes scan {
              0% { transform: translateY(-100%); }
              100% { transform: translateY(800%); }
            }
          `}} />
        </div>
      </div>
    );
  } catch (error) {
    console.error('VirtualTryOn error:', error);
    return null;
  }
}