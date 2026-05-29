function MouseParallax({ children, className = '', depth = 20 }) {
  try {
    const wrapperRef = React.useRef(null);
    const contentRef = React.useRef(null);

    const handleMouseMove = (e) => {
      if (!wrapperRef.current || !contentRef.current) return;
      const { left, top, width, height } = wrapperRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width - 0.5;
      const y = (e.clientY - top) / height - 0.5;

      contentRef.current.style.transform = `rotateY(${x * depth}deg) rotateX(${-y * depth}deg)`;
    };

    const handleMouseLeave = () => {
      if (!contentRef.current) return;
      contentRef.current.style.transform = `rotateY(0deg) rotateX(0deg)`;
    };

    return (
      <div 
        ref={wrapperRef}
        className={`parallax-wrapper ${className}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div 
          ref={contentRef}
          className="transition-transform duration-300 ease-out w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {children}
        </div>
      </div>
    );
  } catch (error) {
    console.error('MouseParallax error:', error);
    return <div className={className}>{children}</div>;
  }
}