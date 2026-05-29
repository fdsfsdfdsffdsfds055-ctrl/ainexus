class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-black text-white">
          <div className="text-center p-8 border border-white/20 rounded-xl bg-[#111]">
            <div className="icon-circle-alert text-4xl text-red-500 mb-4 mx-auto"></div>
            <h1 className="text-2xl font-bold mb-4">Системный сбой</h1>
            <p className="text-gray-400 mb-6">Произошла ошибка при загрузке нейро-пространства.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
            >
              Перезагрузить систему
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    return (
      <div className="h-screen w-screen overflow-hidden bg-[#F8F6F0] flex flex-col" data-name="app" data-file="app.js">
        <CustomCursor />
        <FilmGrain />
        <Preloader />
        <Navbar />
        <AudioToggle />
        
        <PageTransition>
          <main className="flex-grow h-full w-full">
            <Slider />
          </main>
        </PageTransition>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);