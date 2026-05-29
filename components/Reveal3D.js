function Reveal3D({ children, className = '', delay = 0, threshold = 0.15 }) {
  try {
    const domRef = React.useRef();
    const [isVisible, setVisible] = React.useState(false);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisible(true);
              // Unobserve after revealing to keep it visible
              if (domRef.current) observer.unobserve(domRef.current);
            }
          });
        },
        { threshold, rootMargin: '0px 0px -50px 0px' }
      );

      const currentRef = domRef.current;
      if (currentRef) observer.observe(currentRef);

      return () => {
        if (currentRef) observer.unobserve(currentRef);
      };
    }, [threshold]);

    const delayClass = delay > 0 ? `delay-${delay}` : '';

    return (
      <div
        ref={domRef}
        data-name="reveal-3d"
        data-file="components/Reveal3D.js"
        className={`reveal-3d ${isVisible ? 'is-visible' : ''} ${delayClass} ${className}`}
      >
        {children}
      </div>
    );
  } catch (error) {
    console.error('Reveal3D error:', error);
    return <div className={className}>{children}</div>;
  }
}