function Navbar() {
  try {
    return (
      <nav 
        data-name="navbar" 
        data-file="components/Navbar.js"
        className="fixed top-0 w-full z-40 py-8 px-8 flex justify-between items-center pointer-events-none"
      >
        <div className="text-xl font-display font-bold tracking-tighter text-[#1A1A1A] uppercase pointer-events-auto cursor-pointer hover:tracking-widest transition-all duration-500">
          AI<span className="opacity-50">NEXUS</span>
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navbar error:', error);
    return null;
  }
}