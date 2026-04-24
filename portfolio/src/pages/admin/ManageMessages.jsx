import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageSquare, 
  Trash2, 
  Loader2, 
  Eye,
  X,
  Clock,
  User,
  Mail
} from 'lucide-react'
import { supabase, TABLES } from '../../lib/supabase'
import toast from 'react-hot-toast'

export default function ManageMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState(null)

  useEffect(() => {
    fetchMessages()
  }, [])

  const fetchMessages = async () => {
    try {
      const { data, error } = await supabase
        .from(TABLES.MESSAGES)
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setMessages(data || [])
    } catch (error) {
      console.error('Error fetching messages:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this message?')) return
    
    try {
      const { error } = await supabase
        .from(TABLES.MESSAGES)
        .delete()
        .eq('id', id)
      
      if (error) throw error
      toast.success('Message deleted!')
      setSelectedMessage(null)
      fetchMessages()
    } catch (error) {
      toast.error('Failed to delete message')
    }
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
        <h2 className="text-2xl font-bold">Messages ({messages.length})</h2>
      </div>

      {messages.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <MessageSquare size={48} className="mx-auto mb-4" />
          <p>No messages yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-xl p-4 flex items-start justify-between hover:bg-[#18181b]/50 transition-colors cursor-pointer"
              onClick={() => setSelectedMessage(message)}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="text-orange-500" size={20} />
                </div>
                <div>
                  <h4 className="font-medium">{message.name}</h4>
                  <p className="text-gray-400 text-sm">{message.email}</p>
                  <p className="text-gray-500 text-sm mt-1 line-clamp-2">{message.message}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-gray-500 text-sm">
                  <Clock size={14} />
                  {new Date(message.created_at).toLocaleDateString()}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(message.id)
                  }}
                  className="p-2 hover:bg-red-500/10 text-red-500 rounded-lg transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMessage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg glass p-6 rounded-xl"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center">
                    <User className="text-orange-500" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{selectedMessage.name}</h3>
                    <p className="text-gray-400 flex items-center gap-1">
                      <Mail size={14} />
                      {selectedMessage.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="p-2 hover:bg-[#27272a] rounded-lg"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-gray-400 text-sm mb-1">Message</p>
                <div className="p-4 bg-[#18181b] rounded-lg">
                  <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <Clock size={14} />
                  {new Date(selectedMessage.created_at).toLocaleString()}
                </span>
              </div>

              <div className="flex gap-3">
                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="flex-1 py-3 bg-orange-500 text-black font-medium rounded-lg hover:bg-orange-600 transition-colors text-center"
                >
                  Reply
                </a>
                <button
                  onClick={() => handleDelete(selectedMessage.id)}
                  className="px-4 py-3 border border-red-500 text-red-500 rounded-lg hover:bg-red-500/10 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}