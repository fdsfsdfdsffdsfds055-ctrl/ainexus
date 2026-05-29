function AdminDashboard({ onLogout }) {
  try {
    const [projects, setProjects] = React.useState([]);
    const [editingProject, setEditingProject] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
      loadProjects();
    }, []);

    const loadProjects = async () => {
      setIsLoading(true);
      const data = await window.api.getProjects();
      // Map image_url to imageUrl for UI consistency if needed
      const mapped = data.map(p => ({...p, imageUrl: p.image_url || p.imageUrl}));
      setProjects(mapped);
      setIsLoading(false);
    };

    const uniqueCategories = React.useMemo(() => {
      return [...new Set(projects.map(p => p.category).filter(Boolean))];
    }, [projects]);

    const handleEdit = (project) => {
      setEditingProject({ ...project });
    };

    const handleSave = async (e) => {
      e.preventDefault();
      const saved = await window.api.saveProject(editingProject);
      if (saved) {
        await loadProjects();
        setEditingProject(null);
      } else {
        alert('Ошибка при сохранении. Проверьте консоль.');
      }
    };

    const handleDelete = async (id) => {
      if (window.confirm('Вы уверены, что хотите удалить этот проект?')) {
        const success = await window.api.deleteProject(id);
        if (success) {
          setProjects(projects.filter(p => p.id !== id));
        } else {
          alert('Ошибка при удалении.');
        }
      }
    };

    const openNewProjectForm = () => {
      setEditingProject({
        title: '',
        category: '',
        status: 'draft',
        imageUrl: '',
        isFeatured: false
      });
    };

    return (
      <div className="min-h-screen flex flex-col md:flex-row" data-name="admin-dashboard">
        {/* Sidebar */}
        <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-black/10 p-6 flex flex-col relative z-10 bg-white">
          <div className="mb-12">
            <h2 className="text-xl font-bold uppercase tracking-widest text-black">NEXUS ADMIN</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-black/50 uppercase tracking-widest">Supabase Active</span>
            </div>
          </div>

          <nav className="flex-1 space-y-4">
            <button className="w-full flex items-center gap-3 text-black/70 hover:text-black transition-colors text-sm uppercase tracking-wider text-left">
              <div className="icon-folder"></div>
              Проекты
            </button>
            <button className="w-full flex items-center gap-3 text-black/40 hover:text-black transition-colors text-sm uppercase tracking-wider text-left">
              <div className="icon-image"></div>
              Медиатека
            </button>
            <button className="w-full flex items-center gap-3 text-black/40 hover:text-black transition-colors text-sm uppercase tracking-wider text-left">
              <div className="icon-settings"></div>
              Настройки
            </button>
          </nav>

          <button onClick={onLogout} className="mt-auto flex items-center gap-3 text-red-500/70 hover:text-red-500 transition-colors text-sm uppercase tracking-wider">
            <div className="icon-circle-x"></div>
            Выход
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-12 overflow-y-auto relative z-10 bg-[#F8F6F0]">
          <div className="flex justify-between items-center mb-12">
            <h1 className="text-3xl font-light uppercase tracking-widest text-black">Управление работами</h1>
            <button 
              onClick={openNewProjectForm}
              className="bg-[#1A1A1A] text-white px-6 py-3 text-xs uppercase tracking-widest font-bold hover:bg-black transition-colors flex items-center gap-2"
            >
              <div className="icon-square-plus text-base"></div>
              Добавить проект
            </button>
          </div>

          <div className="bg-white border border-black/10 shadow-sm rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-black/10 text-xs uppercase tracking-widest text-black/50 bg-gray-50">
                  <th className="p-4 font-normal">ID</th>
                  <th className="p-4 font-normal">Название</th>
                  <th className="p-4 font-normal">Категория</th>
                  <th className="p-4 font-normal">На главной</th>
                  <th className="p-4 font-normal">Статус</th>
                  <th className="p-4 font-normal text-right">Действия</th>
                </tr>
              </thead>
              <tbody>
                {projects.map(proj => (
                  <tr key={proj.id} className="border-b border-black/5 hover:bg-gray-50 transition-colors group">
                    <td className="p-4 text-sm text-black/40">#{proj.id}</td>
                    <td className="p-4 font-medium flex items-center gap-3 text-black">
                      {proj.imageUrl && (
                        <img src={proj.imageUrl} alt={proj.title} className="w-8 h-8 object-cover rounded" />
                      )}
                      {proj.title}
                    </td>
                    <td className="p-4 text-sm text-black/70">{proj.category}</td>
                    <td className="p-4">
                      {(proj.isFeatured || proj.is_featured) ? (
                        <span className="icon-star text-yellow-500"></span>
                      ) : (
                        <span className="text-black/20">-</span>
                      )}
                    </td>
                    <td className="p-4">
                      <span className={`text-xs uppercase tracking-widest px-2 py-1 rounded-full border ${proj.status === 'published' ? 'border-green-500/30 text-green-700 bg-green-50' : 'border-yellow-500/30 text-yellow-700 bg-yellow-50'}`}>
                        {proj.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button onClick={() => handleEdit(proj)} className="text-black/40 hover:text-black transition-colors p-2">
                        <div className="icon-pencil"></div>
                      </button>
                      <button onClick={() => handleDelete(proj.id)} className="text-black/40 hover:text-red-500 transition-colors p-2">
                        <div className="icon-trash"></div>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {projects.length === 0 && (
              <div className="p-12 text-center text-black/40 text-sm uppercase tracking-widest">
                Нет проектов. Нажмите "Добавить проект".
              </div>
            )}
          </div>
        </main>

        {/* Edit Modal */}
        {editingProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white border border-black/10 shadow-2xl rounded-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
              <div className="p-6 border-b border-black/10 flex justify-between items-center bg-gray-50">
                <h3 className="text-xl font-bold uppercase tracking-widest text-black">
                  {editingProject.id ? 'Редактировать проект' : 'Новый проект'}
                </h3>
                <button onClick={() => setEditingProject(null)} className="text-black/50 hover:text-black transition-colors">
                  <div className="icon-x text-xl"></div>
                </button>
              </div>
              
              <div className="p-6 overflow-y-auto flex-1 bg-white">
                <form id="project-form" onSubmit={handleSave} className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-black/50 mb-2">Название</label>
                    <input 
                      type="text" 
                      required
                      value={editingProject.title}
                      onChange={e => setEditingProject({...editingProject, title: e.target.value})}
                      className="w-full bg-gray-50 border border-black/10 rounded-lg px-4 py-3 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors"
                      placeholder="Например: Neural Fashion"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-black/50 mb-2">Категория</label>
                    <input 
                      type="text" 
                      required
                      list="category-options"
                      value={editingProject.category}
                      onChange={e => setEditingProject({...editingProject, category: e.target.value})}
                      className="w-full bg-gray-50 border border-black/10 rounded-lg px-4 py-3 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors"
                      placeholder="Выберите или введите: 3D Art"
                    />
                    <datalist id="category-options">
                      {uniqueCategories.map(cat => (
                        <option key={cat} value={cat} />
                      ))}
                    </datalist>
                  </div>
                  
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-black/50 mb-2">Статус</label>
                    <select 
                      value={editingProject.status}
                      onChange={e => setEditingProject({...editingProject, status: e.target.value})}
                      className="w-full bg-gray-50 border border-black/10 rounded-lg px-4 py-3 text-black focus:outline-none focus:border-black transition-colors appearance-none"
                    >
                      <option value="draft">Черновик (Draft)</option>
                      <option value="published">Опубликовано (Published)</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-3 bg-gray-50 border border-black/10 rounded-lg px-4 py-3">
                    <input 
                      type="checkbox" 
                      id="isFeatured"
                      checked={editingProject.isFeatured || editingProject.is_featured || false}
                      onChange={e => setEditingProject({...editingProject, isFeatured: e.target.checked})}
                      className="w-5 h-5 accent-[#1A1A1A] cursor-pointer"
                    />
                    <label htmlFor="isFeatured" className="text-sm tracking-widest text-black cursor-pointer">
                      Показывать на главном слайдере
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-black/50 mb-2">Ссылка на обложку (URL)</label>
                    <input 
                      type="url" 
                      value={editingProject.imageUrl || ''}
                      onChange={e => setEditingProject({...editingProject, imageUrl: e.target.value})}
                      className="w-full bg-gray-50 border border-black/10 rounded-lg px-4 py-3 text-black placeholder-black/30 focus:outline-none focus:border-black transition-colors"
                      placeholder="https://..."
                    />
                    {editingProject.imageUrl && (
                      <div className="mt-4 aspect-video bg-gray-100 rounded-lg border border-black/10 overflow-hidden relative group">
                        <img src={editingProject.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-white/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                          <span className="text-xs uppercase tracking-widest text-black font-bold">Превью</span>
                        </div>
                      </div>
                    )}
                  </div>
                </form>
              </div>
              
              <div className="p-6 border-t border-black/10 flex justify-end gap-4 bg-gray-50">
                <button 
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-6 py-3 border border-black/20 rounded-lg text-sm uppercase tracking-widest text-black hover:bg-gray-100 transition-colors"
                >
                  Отмена
                </button>
                <button 
                  type="submit"
                  form="project-form"
                  className="px-6 py-3 bg-[#1A1A1A] text-white rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-black transition-colors"
                >
                  Сохранить
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  } catch (err) {
    console.error('AdminDashboard error:', err);
    return null;
  }
}