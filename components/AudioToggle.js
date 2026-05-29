function AudioToggle() {
  try {
    const [isPlaying, setIsPlaying] = React.useState(false);

    const toggleAudio = () => {
      const isNowPlaying = window.audioEngine.toggleMute();
      setIsPlaying(isNowPlaying);
      window.audioEngine.playClick();
    };

    return (
      <button 
        onClick={toggleAudio}
        onMouseEnter={() => window.audioEngine.playHover()}
        className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-50 w-12 h-12 rounded-full border border-[#1A1A1A]/20 backdrop-blur-md flex items-center justify-center text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F8F6F0] transition-all duration-300 group shadow-lg"
      >
        <div className={`text-lg transition-transform duration-300 ${isPlaying ? 'icon-volume-2' : 'icon-volume-x'}`}></div>
      </button>
    );
  } catch (error) {
    console.error('AudioToggle error:', error);
    return null;
  }
}