import { Link } from 'react-router-dom'
import { BarChart2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="glass-footer mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 bg-[#2563eb] rounded-lg flex items-center justify-center">
            <BarChart2 size={12} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display font-bold text-[#2563eb] dark:text-blue-400 text-sm">Career Path AI</span>
          <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:block">
            © {new Date().getFullYear()} All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6">
          <Link to="/privacy" className="text-xs text-gray-500 dark:text-gray-400 hover:text-[#2563eb] dark:hover:text-blue-400 transition-colors">Privacy Policy</Link>
          <Link to="/terms"   className="text-xs text-gray-500 dark:text-gray-400 hover:text-[#2563eb] dark:hover:text-blue-400 transition-colors">Terms of Service</Link>
          <Link to="/api-docs" className="text-xs text-gray-500 dark:text-gray-400 hover:text-[#2563eb] dark:hover:text-blue-400 transition-colors">API Docs</Link>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-600 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Engine v2.0.7
        </div>
      </div>
    </footer>
  )
}
