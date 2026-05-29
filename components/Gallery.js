function Gallery() {
  try {
    const [lightboxData, setLightboxData] = React.useState(null);
    const [categories, setCategories] = React.useState({});
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
      const fetchProjects = async () => {
        const data = await window.api.getProjects('published');
        
        // Group by category
        const grouped = {};
        data.forEach(p => {
          const cat = p.category || 'Uncategorized';
          if (!grouped[cat]) grouped[cat] = [];
          grouped[cat].push({ src: p.image_url, label: p.title });
        });
        
        setCategories(grouped);
        setIsLoading(false);
      };
      
      fetchProjects();
    }, []);

    return (
      <div className="min-h-screen w-full bg-[#F8F6F0] text-[#1A1A1A] py-24 px-8 md:px-16" data-name="gallery">
        <header className="mb-24 relative z-10">
          <button 
            onClick={() => window.navigateTo ? window.navigateTo('index.html') : (window.location.href = 'index.html')}
            aria-label="Back to Exhibition"
            className="text-[#1A1A1A] text-sm uppercase tracking-widest hover:opacity-50 transition-opacity mb-16 block font-medium focus:outline-none focus:ring-2 focus:ring-black"
          >
            [ Back to Exhibition ]
          </button>
          <div className="text-[12vw] md:text-[9vw] font-serif leading-[0.9] tracking-tighter mb-8">
            <TextReveal text="Selected" delay={100} />
            <TextReveal text="Exhibits" delay={200} className="italic text-black/60" />
          </div>
        </header>

        <section className="space-y-40">
          {isLoading && <div className="text-black/50 text-sm uppercase tracking-widest">Loading database...</div>}
          {!isLoading && Object.keys(categories).length === 0 && (
             <div className="text-black/50 text-sm uppercase tracking-widest">Галерея пуста. Добавьте проекты в админ-панели (со статусом Published).</div>
          )}
          
          {Object.entries(categories).map(([category, images], index) => (
            <article key={category} className="border-t border-black/10 pt-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                <div>
                  <h2 className="text-5xl md:text-7xl font-serif mb-4">
                    <TextReveal text={category} />
                  </h2>
                  <div className="overflow-hidden">
                    <p className="text-black/50 text-sm tracking-[0.2em] uppercase">Gallery Collection {index + 1}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-row w-full h-[60vh] gap-4 group/container overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide pb-4 md:pb-0">
                {images.map((img, i) => (
                  <div 
                    key={i} 
                    onClick={() => setLightboxData({ images: images, initialIndex: i })}
                    className="relative flex-none w-[85vw] md:w-auto md:flex-1 md:hover:flex-[3] snap-center transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] rounded-2xl overflow-hidden cursor-pointer group/item shadow-sm hover:shadow-xl"
                  >
                    <div className="w-full h-full overflow-hidden relative bg-black/5">
                      <img src={img.src} className="absolute inset-0 w-full h-full object-cover scale-[1.3] group-hover/item:scale-100 transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,1,0.5,1)]" alt={img.label} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity duration-700 flex items-end p-8 overflow-hidden">
                      <div className="overflow-hidden w-full">
                        <span className="text-white text-sm tracking-widest uppercase font-medium block translate-y-full opacity-0 group-hover/item:translate-y-0 group-hover/item:opacity-100 transition-all duration-700 delay-[50ms] ease-[cubic-bezier(0.25,1,0.5,1)]">{img.label}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </section>
        
        <Footer />
        
        <Lightbox 
          isOpen={!!lightboxData} 
          data={lightboxData} 
          onClose={() => setLightboxData(null)} 
        />
      </div>
    );
  } catch (error) {
    console.error('Gallery error:', error);
    return null;
  }
}