function Lightbox({ isOpen, data, onClose }) {
  try {
    const [currentIndex, setCurrentIndex] = React.useState(0);
    const [isAnimating, setIsAnimating] = React.useState(false);

    React.useEffect(() => {
      if (isOpen && data) {
        setCurrentIndex(data.initialIndex);
      }
    }, [isOpen, data]);

    const changeSlide = React.useCallback((newIndex) => {
      if (isAnimating || newIndex === currentIndex || !data) return;
      setIsAnimating(true);
      setCurrentIndex(newIndex);
      setTimeout(() => setIsAnimating(false), 500);
    }, [isAnimating, currentIndex, data]);

    const nextSlide = React.useCallback(() => {
      if (!data) return;
      const nextIndex = currentIndex === data.images.length - 1 ? 0 : currentIndex + 1;
      changeSlide(nextIndex);
    }, [currentIndex, data, changeSlide]);

    const prevSlide = React.useCallback(() => {
      if (!data) return;
      const prevIndex = currentIndex === 0 ? data.images.length - 1 : currentIndex - 1;
      changeSlide(prevIndex);
    }, [currentIndex, data, changeSlide]);

    React.useEffect(() => {
      const handleKeyDown = (e) => {
        if (!isOpen) return;
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowRight') nextSlide();
        if (e.key === 'ArrowLeft') prevSlide();
      };

      const handleWheel = (e) => {
        if (!isOpen || isAnimating) return;
        if (Math.abs(e.deltaY) < 30) return;
        if (e.deltaY > 0) nextSlide();
        else prevSlide();
      };
      
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('wheel', handleWheel, { passive: true });
      
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('wheel', handleWheel);
      };
    }, [isOpen, nextSlide, prevSlide, onClose, isAnimating]);

    if (!isOpen || !data) return null;

    return (
      <div 
        data-name="lightbox"
        data-file="components/Lightbox.js"
        className={`fixed inset-0 z-[100] flex flex-col bg-black transition-opacity duration-500 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        {/* Header */}
        <div className="absolute top-0 left-0 w-full p-8 flex justify-between items-center z-[60] pointer-events-none">
          <div className="text-white/50 text-sm tracking-widest uppercase">
            {currentIndex + 1} / {data.images.length}
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="pointer-events-auto relative z-[60] w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
          >
            <div className="icon-x text-xl"></div>
          </button>
        </div>

        {/* Main Image */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden cursor-none">
          {/* Invisible click areas for navigation */}
          <div className="absolute left-0 top-0 bottom-0 w-1/3 z-[40]" onClick={(e) => { e.stopPropagation(); prevSlide(); }}></div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 z-[40]" onClick={(e) => { e.stopPropagation(); nextSlide(); }}></div>

          {data.images.map((img, idx) => {
            const offset = (idx - currentIndex) * 100;

            return (
              <div 
                key={idx}
                className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] pointer-events-none"
                style={{ transform: `translateX(${offset}%)` }}
              >
                <img 
                  src={img.src} 
                  alt={img.label} 
                  className="max-w-[90vw] max-h-[75vh] object-contain transition-transform duration-700 hover:scale-105 pointer-events-auto" 
                />
                <div className="absolute bottom-8 text-white text-sm tracking-[0.2em] uppercase font-medium mix-blend-difference z-[50]">
                  {img.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Thumbnails */}
        <div className="h-24 bg-black/50 border-t border-white/10 flex items-center justify-center gap-4 p-4 z-[50] relative">
          {data.images.map((img, idx) => (
            <button
              key={idx}
              onClick={(e) => { e.stopPropagation(); changeSlide(idx); }}
              className={`relative h-full aspect-[4/3] rounded-md overflow-hidden transition-all duration-300 ${idx === currentIndex ? 'ring-2 ring-white opacity-100 scale-105' : 'opacity-40 hover:opacity-100'}`}
            >
              <img src={img.src} alt="thumbnail" className="w-full h-full object-cover pointer-events-none" />
            </button>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('Lightbox error:', error);
    return null;
  }
}