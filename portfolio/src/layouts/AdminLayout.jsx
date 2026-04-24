import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { 
  LayoutDashboard, 
  FolderKanban, 
  Wrench, 
  User, 
  MessageSquare, 
  LogOut,
  Menu,
  X
} from 'lucide-react'
import { supabase } from '../lib/supabase'

const navItems = [
  { path: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/admin/dashboard/projects', icon: FolderKanban, label: 'Projects' },
  { path: '/admin/dashboard/services', icon: Wrench, label: 'Services' },
  { path: '/admin/dashboard/about', icon: User, label: 'About' },
  { path: '/admin/dashboard/messages', icon: MessageSquare, label: 'Messages' },
]

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [user, setUser] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      navigate('/admin')
    } else {
      setUser(user)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate('/admin')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-[#0f0f0f] border-r border-[#27272a] transition-all duration-300 fixed h-full z-50`}>
        <div className="p-4 flex items-center justify-between border-b border-[#27272a]">
          {sidebarOpen && <h1 className="text-xl font-bold text-orange-500">Admin Panel</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-[#27272a] rounded-lg transition-colors">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        
        <nav className="p-2 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-orange-500/10 text-orange-500' 
                    : 'text-gray-400 hover:bg-[#27272a] hover:text-white'
                }`
              }
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </NavLink>
          ))}
          
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 w-full transition-all"
          >
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </nav>
      </aside>

      <div className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-20'} transition-all duration-300`}>
        <div className="bg-[#0f0f0f] border-b border-[#27272a] p-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Admin Dashboard</h2>
          {user && <span className="text-gray-400">{user.email}</span>}
        </div>
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}