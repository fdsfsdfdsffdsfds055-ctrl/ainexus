function Slider() {
  try {
    const [artworks, setArtworks] = React.useState([]);
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
      const fetchSlides = async () => {
        const data = await window.api.getProjects('published', true);
        if (data && data.length > 0) {
          setArtworks(data.map(p => ({ id: p.id, image: p.image_url, title: p.title })));
        } else {
          // Fallback placeholders
          setArtworks([
            { id: 'fallback-1', image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop" },
            { id: 'fallback-2', image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" }
          ]);
        }
        setIsLoading(false);
      };
      fetchSlides();
    }, []);
    const [isAnimating, setIsAnimating] = React.useState(false);
    const [isMouseMoving, setIsMouseMoving] = React.useState(false);
    const sliderRef = React.useRef(null);
    const timeoutRef = React.useRef(null);

    const changeSlide = React.useCallback((direction) => {
      if (isAnimating || artworks.length === 0) return;
      
      let nextIndex = currentIndex + direction;
      if (nextIndex < 0) nextIndex = artworks.length - 1;
      if (nextIndex >= artworks.length) nextIndex = 0;

      setIsAnimating(true);
      setCurrentIndex(nextIndex);

      setTimeout(() => setIsAnimating(false), 1200); 
    }, [currentIndex, isAnimating, artworks.length]);

    const [mousePos, setMousePos] = React.useState({ x: 0.5, y: 0.5 });

    React.useEffect(() => {
      const handleWheel = (e) => {
        if (Math.abs(e.deltaY) < 30) return;
        changeSlide(e.deltaY > 0 ? 1 : -1);
        window.audioEngine?.playSwipe();
      };

      const container = sliderRef.current;
      if (container) {
        container.addEventListener('wheel', handleWheel, { passive: true });
      }
      return () => {
        if (container) container.removeEventListener('wheel', handleWheel);
      };
    }, [changeSlide]);

    const handleMouseMove = (e) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      });
    };

    if (isLoading) return <div className="w-full h-full bg-[#F8F6F0] flex items-center justify-center">Loading neural link...</div>;
    if (artworks.length === 0) return <div className="w-full h-full bg-[#F8F6F0]"></div>;

    return (
      <div 
        ref={sliderRef}
        data-name="fullscreen-slider"
        data-file="components/Slider.js"
        className="relative w-full h-full overflow-hidden bg-[#F8F6F0]"
        onMouseMove={handleMouseMove}
      >
        {artworks.map((art, idx) => {
          const isActive = idx === currentIndex;
          const isPrev = idx === (currentIndex - 1 + artworks.length) % artworks.length;
          
          let yOffset = '100%';
          let zIndex = 0;
          let scale = 1.1;
          
          if (isActive) {
            yOffset = '0%';
            zIndex = 10;
            scale = 1;
          } else if (isPrev) {
            yOffset = '-50%';
            zIndex = 5;
            scale = 0.95;
          }

          return (
            <div 
              key={art.id}
              className="absolute inset-0 w-full h-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.8,0,0.1,1)] will-change-transform flex items-center justify-center"
              style={{ zIndex, transform: `translateY(${yOffset}) scale(${scale})` }}
            >
              <div className="absolute inset-0 px-4 md:px-24 py-24 flex items-center justify-center">
                <div 
                  className="relative w-full h-full max-w-6xl mx-auto rounded-xl overflow-hidden shadow-[0_20px_60px_-15px_rgba(0,0,0,0.2)] transition-transform duration-700 ease-out"
                  style={isActive ? {
                    transform: `perspective(1000px) rotateY(${(mousePos.x - 0.5) * 6}deg) rotateX(${-(mousePos.y - 0.5) * 6}deg)`
                  } : {}}
                >
                  <img 
                    src={art.image} 
                    alt="AI Art" 
                    className={`w-full h-full object-cover transition-all duration-1000 ${isAnimating ? 'liquid-filter scale-110' : 'scale-[1.03]'}`}
                    style={isActive ? {
                      transform: `translate3d(${(mousePos.x - 0.5) * -20}px, ${(mousePos.y - 0.5) * -20}px, 0) scale(1.05)`
                    } : {}}
                  />
                  <div className="absolute inset-0 bg-black/10"></div>
                </div>
              </div>
              
              {/* Giant Number Typography */}
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                <h1 className="font-serif italic text-[60vw] md:text-[45vw] leading-none font-medium tracking-tighter text-[#1A1A1A] opacity-[0.04] transform translate-y-8 md:translate-y-12 transition-transform duration-1000">
                  0{idx + 1}
                </h1>
              </div>
            </div>
          );
        })}

        {/* Enter Gallery Button */}
        <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-40">
          <Magnetic strength={0.4}>
            <button 
              onMouseEnter={() => window.audioEngine?.playHover()}
              onClick={() => {
                window.audioEngine?.playClick();
                if(window.navigateTo) window.navigateTo('gallery.html');
                else window.location.href = 'gallery.html';
              }}
              aria-label="Enter Gallery"
              className="group px-10 py-5 border border-[#1A1A1A]/20 bg-[#F8F6F0] text-[#1A1A1A] text-xs md:text-sm font-display uppercase tracking-[0.3em] hover:bg-[#1A1A1A] hover:text-[#F8F6F0] hover:scale-[1.02] shadow-xl hover:shadow-2xl transition-colors duration-500 focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]"
            >
              Enter Gallery
            </button>
          </Magnetic>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Slider error:', error);
    return null;
  }
}