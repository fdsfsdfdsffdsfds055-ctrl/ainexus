function TextScramble({ text, className = '' }) {
  try {
    const chars = '!<>-_\\[]{}—=+*^?#________';
    const [displayText, setDisplayText] = React.useState(text);
    const [isVisible, setIsVisible] = React.useState(false);
    const containerRef = React.useRef(null);

    React.useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.5 }
      );
      if (containerRef.current) observer.observe(containerRef.current);
      return () => observer.disconnect();
    }, []);

    React.useEffect(() => {
      if (!isVisible) return;

      let iteration = 0;
      let animationFrame;
      
      const animate = () => {
        setDisplayText(currentText => 
          text
            .split('')
            .map((letter, index) => {
              if (index < iteration) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('')
        );

        if (iteration < text.length) {
          iteration += 1 / 3;
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animate();
      return () => cancelAnimationFrame(animationFrame);
    }, [isVisible, text]);

    return (
      <span ref={containerRef} className={className}>
        {displayText}
      </span>
    );
  } catch (error) {
    console.error('TextScramble error:', error);
    return <span className={className}>{text}</span>;
  }
}