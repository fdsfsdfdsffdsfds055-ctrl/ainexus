function TextReveal({ text, className = '', delay = 0 }) {
  try {
    const domRef = React.useRef();
    const [isVisible, setVisible] = React.useState(false);

    React.useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
      
      if (domRef.current) observer.observe(domRef.current);
      return () => observer.disconnect();
    }, []);

    return (
      <span ref={domRef} className={`block overflow-hidden ${className}`}>
        <span 
          className={`block transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'translate-y-0' : 'translate-y-[120%]'}`}
          style={{ transitionDelay: `${delay}ms` }}
        >
          {text}
        </span>
      </span>
    );
  } catch (error) {
    console.error('TextReveal error:', error);
    return <span className={className}>{text}</span>;
  }
}