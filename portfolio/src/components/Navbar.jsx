import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

export default function Navbar({ scrolled }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-lg border-b border-[#27272a]' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold gradient-text">AH</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-300 hover:text-orange-500 transition-colors">Home</Link>
            <Link to="/#about" className="text-gray-300 hover:text-orange-500 transition-colors">About</Link>
            <Link to="/#services" className="text-gray-300 hover:text-orange-500 transition-colors">Services</Link>
            <Link to="/#projects" className="text-gray-300 hover:text-orange-500 transition-colors">Projects</Link>
            <Link to="/#contact" className="text-gray-300 hover:text-orange-500 transition-colors">Contact</Link>
            <Link 
              to="/admin" 
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-black font-medium rounded-lg transition-colors"
            >
              Admin
            </Link>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#27272a]">
            <div className="flex flex-col gap-4">
              <Link to="/" className="text-gray-300 hover:text-orange-500">Home</Link>
              <Link to="/#about" className="text-gray-300 hover:text-orange-500">About</Link>
              <Link to="/#services" className="text-gray-300 hover:text-orange-500">Services</Link>
              <Link to="/#projects" className="text-gray-300 hover:text-orange-500">Projects</Link>
              <Link to="/#contact" className="text-gray-300 hover:text-orange-500">Contact</Link>
              <Link to="/admin" className="px-4 py-2 bg-orange-500 text-black font-medium rounded-lg text-center">
                Admin
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}