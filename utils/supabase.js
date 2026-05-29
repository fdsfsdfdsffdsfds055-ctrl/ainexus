// Инициализация Supabase
// Для реальной работы необходимо заменить URL и KEY на ваши данные из панели Supabase

const supabaseUrl = 'https://ezhmehdeepzpvrisopmi.supabase.co';
const supabaseKey = 'sb_publishable_NTbqDYgNDFvLoj-fyJkpAA_RS0bkm5f';

// Инициализируем клиента, только если ключи были заменены на реальные.
// Также отключаем persistSession, чтобы избежать ошибки LockManager в изолированных средах предпросмотра.
const isRealConfig = true;

window.supabaseClient = (window.supabase && isRealConfig) 
  ? window.supabase.createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    }) 
  : null;

// API функции для работы с таблицей 'projects'
window.api = {
  async getProjects(status = null, isFeatured = null) {
    if (!window.supabaseClient) return [];
    try {
      let query = window.supabaseClient.from('projects').select('*').order('id', { ascending: false });
      if (status) query = query.eq('status', status);
      if (isFeatured) query = query.eq('is_featured', true);
      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    } catch (err) {
      console.error('Error fetching projects:', err.message || JSON.stringify(err));
      return [];
    }
  },
  
  async saveProject(project) {
    if (!window.supabaseClient) return null;
    try {
      const payload = {
        title: project.title,
        category: project.category,
        status: project.status,
        image_url: project.imageUrl || project.image_url || '',
        is_featured: project.isFeatured || project.is_featured || false
      };
      
      let result;
      if (project.id) {
        result = await window.supabaseClient.from('projects').update(payload).eq('id', project.id).select();
      } else {
        result = await window.supabaseClient.from('projects').insert([payload]).select();
      }
      
      if (result.error) throw result.error;
      return result.data?.[0];
    } catch (err) {
      console.error('Error saving project:', err.message || JSON.stringify(err));
      return null;
    }
  },

  async deleteProject(id) {
    if (!window.supabaseClient) return false;
    try {
      const { error } = await window.supabaseClient.from('projects').delete().eq('id', id);
      if (error) throw error;
      return true;
    } catch (err) {
      console.error('Error deleting project:', err.message || JSON.stringify(err));
      return false;
    }
  }
};
