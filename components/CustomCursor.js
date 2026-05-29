function CustomCursor() {
  try {
    const dotRef = React.useRef(null);
    const ringRef = React.useRef(null);
    const requestRef = React.useRef(null);
    
    // Mouse coordinates
    const mouse = React.useRef({ x: 0, y: 0 });
    // Ring coordinates (for trailing effect)
    const ring = React.useRef({ x: 0, y: 0 });
    
    const [isHovering, setIsHovering] = React.useState(false);

    const updateCursor = () => {
      if (dotRef.current && ringRef.current) {
        // Dot moves instantly
        dotRef.current.style.transform = `translate3d(${mouse.current.x}px, ${mouse.current.y}px, 0)`;
        
        // Ring interpolates smoothly
        ring.current.x += (mouse.current.x - ring.current.x) * 0.15;
        ring.current.y += (mouse.current.y - ring.current.y) * 0.15;
        ringRef.current.style.transform = `translate3d(${ring.current.x}px, ${ring.current.y}px, 0) scale(${isHovering ? 1.5 : 1})`;
      }
      requestRef.current = requestAnimationFrame(updateCursor);
    };

    React.useEffect(() => {
      const onMouseMove = (e) => {
        mouse.current = { x: e.clientX, y: e.clientY };
      };

      const handleMouseOver = (e) => {
        if (e.target.closest('a, button, .cursor-pointer, .menu-link')) {
          setIsHovering(true);
        } else {
          setIsHovering(false);
        }
      };

      window.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseover', handleMouseOver);
      requestRef.current = requestAnimationFrame(updateCursor);

      return () => {
        window.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseover', handleMouseOver);
        cancelAnimationFrame(requestRef.current);
      };
    }, [isHovering]);

    return (
      <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
        <div 
          ref={ringRef}
          className="absolute left-0 top-0 w-10 h-10 -ml-5 -mt-5 rounded-full border border-[#1A1A1A]/40 transition-all duration-300 ease-out will-change-transform"
          style={{ background: isHovering ? 'rgba(26,26,26,0.05)' : 'transparent' }}
        ></div>
        <div 
          ref={dotRef}
          className="absolute left-0 top-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#1A1A1A] will-change-transform"
          style={{ opacity: isHovering ? 0 : 1 }}
        ></div>
      </div>
    );
  } catch (error) {
    console.error('CustomCursor error:', error);
    return null;
  }
}