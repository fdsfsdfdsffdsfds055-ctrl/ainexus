function PageTransition({ children }) {
  try {
    const [isExiting, setIsExiting] = React.useState(false);

    React.useEffect(() => {
      // Setup global navigate function
      window.navigateTo = (url) => {
        setIsExiting(true);
        setTimeout(() => {
          window.location.href = url;
        }, 800); // Wait for exit animation
      };
      
      // Override a tags if needed, but we use window.navigateTo in our buttons
    }, []);

    return (
      <div className="relative w-full h-full" data-name="page-transition" data-file="components/PageTransition.js">
        {/* The Overlay */}
        <div 
          className={`fixed inset-0 z-[100] bg-[#F8F6F0] pointer-events-none transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            isExiting 
              ? 'translate-y-0' 
              : '-translate-y-full'
          }`}
          style={{ transformOrigin: isExiting ? 'bottom' : 'top' }}
        ></div>
        
        {/* Content wrapper with fade/scale */}
        <div className={`w-full h-full transition-all duration-[800ms] ease-out ${isExiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
          {children}
        </div>
      </div>
    );
  } catch (error) {
    console.error('PageTransition error:', error);
    return children;
  }
}