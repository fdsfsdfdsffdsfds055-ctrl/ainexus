function Preloader() {
  try {
    const [progress, setProgress] = React.useState(0);
    const [isComplete, setIsComplete] = React.useState(false);

    React.useEffect(() => {
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.floor(Math.random() * 10) + 1;
        if (currentProgress > 100) currentProgress = 100;
        
        setProgress(currentProgress);
        
        if (currentProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsComplete(true);
          }, 600); // luxurious pause at 100% before sliding up
        }
      }, 50);

      return () => clearInterval(interval);
    }, []);

    const [shouldUnmount, setShouldUnmount] = React.useState(false);
    
    React.useEffect(() => {
      if (isComplete) {
        setTimeout(() => setShouldUnmount(true), 1500);
      }
    }, [isComplete]);

    if (shouldUnmount) return null;

    return (
      <div 
        data-name="preloader"
        data-file="components/Preloader.js"
        className={`fixed inset-0 z-[100] bg-[#1A1A1A] text-[#F8F6F0] flex flex-col justify-end items-end p-8 md:p-16 transition-transform duration-[1.5s] ease-[cubic-bezier(0.76,0,0.24,1)] ${isComplete ? '-translate-y-full pointer-events-none' : 'translate-y-0'}`}
      >
        <div className="flex justify-between w-full items-end mb-4 overflow-hidden">
          <div className="text-sm font-serif italic text-[#F8F6F0]/50 pb-2">
            Initializing neural space
          </div>
          <div className="text-[12vw] md:text-[8vw] leading-none font-serif font-medium tracking-tighter">
            {progress.toString().padStart(3, '0')}<span className="text-[#F8F6F0]/30 font-display text-2xl md:text-4xl ml-2">%</span>
          </div>
        </div>
        <div className="w-full h-[1px] bg-[#F8F6F0]/10 overflow-hidden relative">
          <div 
            className="absolute top-0 left-0 h-full bg-[#F8F6F0] transition-all duration-75 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    );
  } catch (error) {
    console.error('Preloader error:', error);
    return null;
  }
}