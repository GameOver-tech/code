import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Edit2, 
  Trash2, 
  X, 
  Image as ImageIcon,
  ExternalLink,
  Loader2,
  Code2
} from 'lucide-react'
import { supabase, TABLES, STORAGE_BUCKETS } from '../../lib/supabase'
import toast from 'react-hot-toast'

const initialForm = {
  title: '',
  description: '',
  image_url: '',
  live_url: '',
  tech_stack: ''
}

export default function ManageProjects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(initialForm)
  const [imageFile, setImageFile] = useState(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from(TABLES.PROJECTS)
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setUploading(true)

    try {
      let imageUrl = form.image_url

      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop()
        const fileName = `${Date.now()}.${fileExt}`
        
        const { error: uploadError } = await supabase.storage
          .from(STORAGE_BUCKETS.IMAGES)
          .upload(fileName, imageFile)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from(STORAGE_BUCKETS.IMAGES)
          .getPublicUrl(fileName)

        imageUrl = publicUrl
      }

      if (editId) {
        const { error } = await supabase
          .from(TABLES.PROJECTS)
          .update({ 
            ...form, 
            image_url: imageUrl || form.image_url 
          })
          .eq('id', editId)
        
        if (error) throw error
        toast.success('Project updated!')
      } else {
        const { error } = await supabase
          .from(TABLES.PROJECTS)
          .insert([{ 
            ...form, 
            image_url: imageUrl 
          }])
        
        if (error) throw error
        toast.success('Project created!')
      }

      setModalOpen(false)
      setForm(initialForm)
      setEditId(null)
      setImageFile(null)
      fetchProjects()
    } catch (error) {
      toast.error(error.message)
    } finally {
      setUploading(false)
    }
  }

  const handleEdit = (project) => {
    setEditId(project.id)
    setForm({
      title: project.title,
      description: project.description,
      image_url: project.image_url,
      live_url: project.live_url || '',
      tech_stack: project.tech_stack || ''
    })
    setModalOpen(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this project?')) return
    
    try {
      const { error } = await supabase
        .from(TABLES.PROJECTS)
        .delete()
        .eq('id', id)
      
      if (error) throw error
      toast.success('Project deleted!')
      fetchProjects()
    } catch (error) {
      toast.error('Failed to delete project')
    }
  }

  const openModal = () => {
    setEditId(null)
    setForm(initialForm)
    setImageFile(null)
    setModalOpen(true)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Projects</h2>
        <button
          onClick={openModal}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-black font-medium rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Plus size={20} />
          Add Project
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-orange-500" size={32} />
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Code2 size={48} className="mx-auto mb-4" />
          <p>No projects yet. Add your first project!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="glass rounded-xl overflow-hidden group"
            >
              <div className="aspect-video bg-[#18181b]">
                {project.image_url ? (
                  <img 
                    src={project.image_url} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <ImageIcon size={32} className="text-gray-700" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {(project.tech_stack || '').split(',').filter(Boolean).map((tech, i) => (
                    <span key={i} className="px-2 py-1 bg-[#27272a] rounded text-xs">
                      {tech.trim()}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#27272a]">
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-orange-500 text-sm hover:underline flex items-center gap-1"
                  >
                    <ExternalLink size={14} />
                    Live
                  </a>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(project)}
                      className="p-2 hover:bg-[#27272a] rounded-lg transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg glass p-6 rounded-xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">
                  {editId ? 'Edit Project' : 'Add New Project'}
                </h3>
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 hover:bg-[#27272a] rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Title</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none"
                    placeholder="Project title"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Description</label>
                  <textarea
                    required
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none resize-none"
                    placeholder="Project description"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files[0])}
                    className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                  {form.image_url && !imageFile && (
                    <img 
                      src={form.image_url} 
                      alt="Preview" 
                      className="mt-2 w-24 h-24 object-cover rounded-lg"
                    />
                  )}
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Live URL</label>
                  <input
                    type="url"
                    value={form.live_url}
                    onChange={(e) => setForm({ ...form, live_url: e.target.value })}
                    className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none"
                    placeholder="https://..."
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Tech Stack (comma separated)</label>
                  <input
                    type="text"
                    value={form.tech_stack}
                    onChange={(e) => setForm({ ...form, tech_stack: e.target.value })}
                    className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none"
                    placeholder="React, Node.js, MongoDB"
                  />
                </div>

                <button
                  type="submit"
                  disabled={uploading}
                  className="w-full py-3 bg-orange-500 text-black font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {uploading && <Loader2 className="animate-spin" size={20} />}
                  {editId ? 'Update Project' : 'Add Project'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}