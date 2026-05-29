class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) { return { hasError: true }; }
  render() {
    if (this.state.hasError) return <div className="text-white p-8">Error loading gallery.</div>;
    return this.props.children;
  }
}

function GalleryApp() {
  React.useEffect(() => {
    // Initialize Lenis smooth scroll
    if (window.Lenis) {
      const lenis = new window.Lenis({
        duration: 1.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Luxurious heavy scroll
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      return () => lenis.destroy();
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F0]" data-name="gallery-app">
      <CustomCursor />
      <FilmGrain />
      <PageTransition>
        <Gallery />
      </PageTransition>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <GalleryApp />
  </ErrorBoundary>
);