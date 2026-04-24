import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { 
  FolderKanban, 
  Wrench, 
  MessageSquare, 
  User,
  TrendingUp,
  Clock
} from 'lucide-react'
import { supabase, TABLES } from '../../lib/supabase'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    services: 0,
    messages: 0
  })
  const [recentMessages, setRecentMessages] = useState([])

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [projectsRes, servicesRes, messagesRes] = await Promise.all([
        supabase.from(TABLES.PROJECTS).select('id', { count: 'exact' }),
        supabase.from(TABLES.SERVICES).select('id', { count: 'exact' }),
        supabase.from(TABLES.MESSAGES).select('*').order('created_at', { ascending: false }).limit(5)
      ])

      setStats({
        projects: projectsRes.count || 0,
        services: servicesRes.count || 0,
        messages: messagesRes.count || 0
      })

      if (messagesRes.data) {
        setRecentMessages(messagesRes.data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const statCards = [
    { label: 'Projects', value: stats.projects, icon: FolderKanban, color: 'orange' },
    { label: 'Services', value: stats.services, icon: Wrench, color: 'blue' },
    { label: 'Messages', value: stats.messages, icon: MessageSquare, color: 'green' },
  ]

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid md:grid-cols-3 gap-6"
      >
        {statCards.map((stat, idx) => (
          <div 
            key={stat.label}
            className="glass p-6 rounded-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold mt-1">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${stat.color}-500/10`}>
                <stat.icon className="text-orange-500" size={24} />
              </div>
            </div>
          </div>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass p-6 rounded-xl"
      >
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <MessageSquare className="text-orange-500" size={20} />
          Recent Messages
        </h3>
        
        {recentMessages.length > 0 ? (
          <div className="space-y-4">
            {recentMessages.map((msg) => (
              <div 
                key={msg.id}
                className="p-4 bg-[#18181b] rounded-lg border border-[#27272a]"
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium">{msg.name}</h4>
                    <p className="text-sm text-gray-400">{msg.email}</p>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <Clock size={14} />
                    {new Date(msg.created_at).toLocaleDateString()}
                  </div>
                </div>
                <p className="text-gray-300 text-sm">{msg.message}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No messages yet</p>
        )}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass p-6 rounded-xl"
      >
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="text-orange-500" size={20} />
          Quick Actions
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a href="/admin/dashboard/projects" className="p-4 bg-[#18181b] rounded-lg hover:bg-[#27272a] transition-colors text-center">
            <FolderKanban className="mx-auto text-orange-500 mb-2" size={24} />
            <p className="text-sm">Add Project</p>
          </a>
          <a href="/admin/dashboard/services" className="p-4 bg-[#18181b] rounded-lg hover:bg-[#27272a] transition-colors text-center">
            <Wrench className="mx-auto text-orange-500 mb-2" size={24} />
            <p className="text-sm">Add Service</p>
          </a>
          <a href="/admin/dashboard/about" className="p-4 bg-[#18181b] rounded-lg hover:bg-[#27272a] transition-colors text-center">
            <User className="mx-auto text-orange-500 mb-2" size={24} />
            <p className="text-sm">Update About</p>
          </a>
          <a href="/admin/dashboard/messages" className="p-4 bg-[#18181b] rounded-lg hover:bg-[#27272a] transition-colors text-center">
            <MessageSquare className="mx-auto text-orange-500 mb-2" size={24} />
            <p className="text-sm">View Messages</p>
          </a>
        </div>
      </motion.div>
    </div>
  )
}