import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  User, 
  Image as ImageIcon, 
  Loader2,
  Plus,
  X,
  Code2,
  Palette,
  Zap,
  Globe,
  Server,
  Database,
  Cpu,
  Mail,
  Smartphone,
  MapPin
} from 'lucide-react'
import { supabase, TABLES, STORAGE_BUCKETS } from '../../lib/supabase'
import toast from 'react-hot-toast'

const presetSkills = [
  'React', 'JavaScript', 'TypeScript', 'Node.js', 
  'Python', 'AI/ML', 'Tailwind CSS', 'PostgreSQL',
  'MongoDB', 'Express', 'Next.js', 'Vue.js',
  'GraphQL', 'Docker', 'AWS', 'GCP'
]

const icons = [Code2, Palette, Zap, Globe, Server, Database, Cpu]

export default function ManageAbout() {
  const [about, setAbout] = useState({ bio: '', skills: [], image_url: '' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [imageFile, setImageFile] = useState(null)
  const [newSkill, setNewSkill] = useState('')

  useEffect(() => {
    fetchAbout()
  }, [])

  const fetchAbout = async () => {
    try {
      const { data, error } = await supabase
        .from(TABLES.ABOUT)
        .select('*')
        .limit(1)
        .single()
      
      if (data) {
        setAbout(data)
      }
    } catch (error) {
      console.error('Error fetching about:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      let imageUrl = about.image_url

      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop()
        const fileName = `profile.${fileExt}`
        
        const { error: uploadError } = await supabase.storage
          .from(STORAGE_BUCKETS.IMAGES)
          .upload(fileName, imageFile)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from(STORAGE_BUCKETS.IMAGES)
          .getPublicUrl(fileName)

        imageUrl = publicUrl
      }

      const { error } = await supabase
        .from(TABLES.ABOUT)
        .upsert([{ 
          id: about.id || 1,
          bio: about.bio,
          skills: about.skills,
          image_url: imageUrl || about.image_url
        }], { onConflict: 'id' })
      
      if (error) throw error
      toast.success('About section updated!')
      fetchAbout()
    } catch (error) {
      toast.error('Failed to save changes')
    } finally {
      setSaving(false)
    }
  }

  const addSkill = () => {
    if (newSkill && !about.skills.includes(newSkill)) {
      setAbout({ ...about, skills: [...about.skills, newSkill] })
      setNewSkill('')
    }
  }

  const removeSkill = (skill) => {
    setAbout({ ...about, skills: about.skills.filter(s => s !== skill) })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="animate-spin text-orange-500" size={32} />
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Manage About</h2>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-black font-medium rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
        >
          {saving && <Loader2 className="animate-spin" size={20} />}
          Save Changes
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="glass p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <User className="text-orange-500" size={20} />
            Profile Image
          </h3>
          
          <div className="flex items-start gap-6">
            <div className="w-40 h-40 rounded-xl bg-[#18181b] overflow-hidden flex-shrink-0">
              {about.image_url ? (
                <img 
                  src={about.image_url} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <ImageIcon size={32} className="text-gray-700" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])}
                className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none"
              />
              <p className="text-gray-500 text-sm mt-2">
                Recommended: Square image, at least 400x400px
              </p>
            </div>
          </div>
        </div>

        <div className="glass p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Mail className="text-orange-500" size={20} />
            Bio
          </h3>
          
          <textarea
            rows={5}
            value={about.bio}
            onChange={(e) => setAbout({ ...about, bio: e.target.value })}
            className="w-full px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none resize-none"
            placeholder="Write your bio here..."
          />
        </div>

        <div className="glass p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Zap className="text-orange-500" size={20} />
            Skills
          </h3>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {about.skills.map((skill, idx) => (
              <motion.span
                key={idx}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-flex items-center gap-1 px-3 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full text-sm"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="ml-1 hover:text-red-500"
                >
                  <X size={14} />
                </button>
              </motion.span>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              className="flex-1 px-4 py-3 bg-[#18181b] border border-[#27272a] rounded-lg focus:border-orange-500 focus:outline-none"
              placeholder="Add a custom skill"
            />
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 bg-[#27272a] rounded-lg hover:bg-[#3f3f46] transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="mt-4">
            <p className="text-gray-500 text-sm mb-2">Quick add:</p>
            <div className="flex flex-wrap gap-2">
              {presetSkills.filter(s => !about.skills.includes(s)).map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => setAbout({ ...about, skills: [...about.skills, skill] })}
                  className="px-3 py-1 bg-[#18181b] border border-[#27272a] rounded-full text-sm hover:border-orange-500/50 hover:text-orange-500 transition-colors"
                >
                  + {skill}
                </button>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}