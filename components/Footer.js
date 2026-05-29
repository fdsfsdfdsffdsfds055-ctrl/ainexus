function Footer() {
  try {
    return (
      <footer className="w-full bg-[#1A1A1A] text-[#F8F6F0] py-32 rounded-t-[3rem] relative overflow-hidden flex flex-col items-center justify-center mt-32 z-10" data-name="footer" data-file="components/Footer.js">
        <div className="absolute top-20 w-full flex whitespace-nowrap overflow-hidden opacity-5 pointer-events-none">
          <div className="animate-[marquee_25s_linear_infinite] font-display text-[8vw] uppercase tracking-widest flex items-center">
            <span className="mx-8">[ AVAILABLE FOR FREELANCE ]</span>
            <span className="mx-8">[ AI NEXUS ]</span>
            <span className="mx-8">[ AVAILABLE FOR FREELANCE ]</span>
            <span className="mx-8">[ AI NEXUS ]</span>
          </div>
        </div>
        
        <div className="text-center mt-24 mb-16 relative z-10 px-4">
          <p className="text-xs uppercase tracking-[0.4em] opacity-50 mb-12 font-display">Ready to create something unique?</p>
          <h2 className="text-[12vw] md:text-[9vw] leading-[0.9] font-serif font-medium tracking-tight mb-16">
            <span className="block">Let's Work</span>
            <span className="block italic opacity-70">Together</span>
          </h2>
          
          <div className="flex justify-center">
            <Magnetic strength={0.4}>
              <a 
                href="https://www.instagram.com/ai4var/"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => window.audioEngine?.playHover()}
                className="inline-flex items-center justify-center w-40 h-40 md:w-48 md:h-48 rounded-full bg-[#F8F6F0] text-[#1A1A1A] text-sm md:text-base font-display uppercase tracking-widest hover:scale-105 transition-transform duration-500 shadow-2xl focus:outline-none"
              >
                Start Project
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="w-full px-8 md:px-16 mt-24 flex flex-col md:flex-row justify-between items-center text-xs tracking-[0.2em] uppercase opacity-40 font-display border-t border-white/10 pt-8">
          <p>© 2026 AI NEXUS</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:opacity-100 transition-opacity">Twitter</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}} />
      </footer>
    );
  } catch (error) {
    console.error('Footer error:', error);
    return null;
  }
}