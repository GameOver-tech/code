import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Plus, 
  Edit2, 
  Trash2, 
  X, 
  Loader2,
  Code2,
  Palette,
  Zap,
  Globe,
  Server,
  Database,
  Cpu
} from 'lucide-react'
import { supabase, TABLES } from '../../lib/supabase'
import toast from 'react-hot-toast'

const icons = [
  { name: 'Code2', icon: Code2 },
  { name: 'Palette', icon: Palette },
  { name: 'Zap', icon: Zap },
  { name: 'Globe', icon: Globe },
  { name: 'Server', icon: Server },
  { name: 'Database', icon: Database },
  { name: 'Cpu', icon: Cpu },
]

const initialForm = {
  title: '',
  description: '',
  icon: 'Code2'
}

export default function ManageServices() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editId, setEditId] = useState(null)
  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const { data, error } = await supabase
        .from(TABLES.SERVICES)
        .select('*')
        .order('id', { ascending: true })
      
      if (error) throw error
      setServices(data || [])
    } catch (error) {
      console.error('Error fetching services:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      if (editId) {
        const { error } = await supabase
          .from(TABLES.SERVICES)
          .update(form)
          .eq('id', editId)
        
        if (error) throw error
        toast.success('Service updated!')
      } else {
        const { error } = await supabase
          .from(TABLES.SERVICES)
          .insert([form])
        
        if (error) throw error
        toast.success('Service created!')
      }

      setModalOpen(false)
      setForm(initialForm)
      setEditId(null)
      fetchServices()
    } catch (error) {
      toast.error('Failed to save service')
    }
  }

  const handleEdit = (service) => {
    setEditId(service.id)
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon || 'Code2'
    })
    setModalOpen(true)
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this service?')) return
    
    try {
      const { error } = await supabase
        .from(TABLES.SERVICES)
        .delete()
        .eq('id', id)
      
      if (error) throw error
      toast.success('Service deleted!')
      fetchServices()
    } catch (error) {
      toast.error('Failed to delete service')
    }
  }

  const getIconComponent = (iconName) => {
    const found = icons.find(i => i.name === iconName)
    return found ? found.icon : Code2
  }

  const openModal = () => {
    setEditId(null)
    setForm(initialForm)
    setModalOpen(true)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage Services</h2>
        <button
          onClick={openModal}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-black font-medium rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Plus size={20} />
          Add Service
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-orange-500" size={32} />
        </div>
      ) : services.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Code2 size={48} className="mx-auto mb-4" />
          <p>No services yet. Add your first service!</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = getIconComponent(service.icon)
            return (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass rounded-xl p-6 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-14 h-14 bg-orange-500/10 rounded-xl flex items-center justify-center">
                    <IconComponent className="text-orange-500" size={28} />
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleEdit(service)}
                      className="p-2 hover:bg-[#27272a] rounded-lg transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm">{service.description}</p>
              </motion.div>
            )
          })}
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
              className="w-full max-w-lg glass p-6 rounded-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold">
                  {editId ? 'Edit Service' : 'Add New Service'}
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
                    placeholder="Service title"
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
                    placeholder="Service description"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Icon</label>
                  <div className="grid grid-cols-4 gap-3">
                    {icons.map((icon) => (
                      <button
                        key={icon.name}
                        type="button"
                        onClick={() => setForm({ ...form, icon: icon.name })}
                        className={`p-3 rounded-lg border transition-colors ${
                          form.icon === icon.name
                            ? 'border-orange-500 bg-orange-500/10'
                            : 'border-[#27272a] hover:border-[#3f3f46]'
                        }`}
                      >
                        <icon.icon className="mx-auto" size={24} />
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-orange-500 text-black font-medium rounded-lg hover:bg-orange-600 transition-colors"
                >
                  {editId ? 'Update Service' : 'Add Service'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}