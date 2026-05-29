function AdminLogin({ onLogin }) {
  try {
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (password === 'anderson') {
        onLogin();
      } else {
        setError('Доступ запрещен. Неверный пароль.');
        setPassword('');
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden" data-name="admin-login">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.03)_0%,transparent_100%)]"></div>
        
        <div className="w-full max-w-md relative z-10">
          <div className="mb-12 text-center">
            <h1 className="text-3xl font-bold uppercase tracking-widest mb-2 text-[#1A1A1A]">AI NEXUS</h1>
            <p className="text-black/40 text-sm tracking-[0.2em] uppercase">Security Terminal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="ВВЕДИТЕ ПАРОЛЬ"
                className="w-full bg-white border border-black/10 shadow-sm rounded-none px-6 py-4 text-center text-black placeholder-black/20 focus:outline-none focus:border-black transition-colors tracking-widest"
                autoFocus
              />
            </div>
            
            {error && (
              <div className="text-red-500 text-xs text-center tracking-widest uppercase animate-pulse">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#1A1A1A] text-[#F8F6F0] py-4 uppercase tracking-widest text-sm font-bold hover:bg-black transition-colors"
            >
              Авторизация
            </button>
          </form>
          
          <div className="mt-12 flex justify-center">
            <a href="index.html" className="text-black/40 hover:text-black text-xs uppercase tracking-widest transition-colors">
              Вернуться на сайт
            </a>
          </div>
        </div>
      </div>
    );
  } catch (err) {
    console.error('AdminLogin error:', err);
    return null;
  }
}