import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Calendar, FileText, ArrowRight, Brain, AlertCircle, Loader2, History as HistoryIcon, LogIn, Trash2 } from 'lucide-react'
import { getHistory } from '../utils/api'

export default function History() {
  const navigate = useNavigate()
  const [historyItems, setHistoryItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(true)

  // Fetch History on mount
  useEffect(() => {
    async function fetchHistoryData() {
      const token = localStorage.getItem('token')
      if (!token) {
        setIsLoggedIn(false)
        setLoading(false)
        return
      }

      try {
        const data = await getHistory()
        setHistoryItems(data)
      } catch (err) {
        setError(err.message || 'Gagal memuat riwayat analisis.')
      } finally {
        setLoading(false)
      }
    }

    fetchHistoryData()
  }, [])

  // Handle viewing a specific history item
  const handleViewDetails = (item) => {
    try {
      const parsedData = JSON.parse(item.prediction_result)
      // Pass the analysis data in react-router state and redirect to Home
      navigate('/', { state: { analysisData: parsedData } })
    } catch (e) {
      alert('Gagal memuat detail riwayat: Format data rusak.')
    }
  }

  // Format timestamp nicely
  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString)
      return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch (e) {
      return isoString
    }
  }

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-500/10 dark:bg-purple-700/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-gray-100 dark:border-white/10">
          <div className="w-12 h-12 rounded-2xl bg-blue-100/60 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-md">
            <HistoryIcon size={24} />
          </div>
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
              Riwayat Analisis
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Daftar hasil unggahan resume dan prediksi kecocokan karier Anda sebelumnya
            </p>
          </div>
        </div>

        {/* 1. If not logged in */}
        {!isLoggedIn && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card text-center p-12 bg-white/40 dark:bg-[#0d1527]/40 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-3xl"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500">
              <LogIn size={32} />
            </div>
            <h3 className="font-display font-bold text-gray-900 dark:text-white text-xl">
              Autentikasi Diperlukan
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto leading-relaxed">
              Silakan masuk ke akun Anda terlebih dahulu untuk mulai menyimpan dan melihat riwayat analisis resume Anda di cloud lokal.
            </p>
            <button
              onClick={() => navigate('/login')}
              className="btn-primary mt-6 inline-flex items-center gap-2 px-6"
            >
              <span>Login / Register</span>
              <ArrowRight size={16} />
            </button>
          </motion.div>
        )}

        {/* 2. Loading state */}
        {isLoggedIn && loading && (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Loader2 size={40} className="animate-spin text-blue-600 dark:text-blue-400" />
            <p className="text-sm font-semibold mt-4">Memuat riwayat Anda...</p>
          </div>
        )}

        {/* 3. Error state */}
        {isLoggedIn && !loading && error && (
          <div className="flex items-center gap-3 p-5 rounded-2xl bg-red-500/10 dark:bg-red-500/5 border border-red-500/25 dark:border-red-500/15 text-red-600 dark:text-red-400 mb-6">
            <AlertCircle size={20} className="shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* 4. Empty state */}
        {isLoggedIn && !loading && !error && historyItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card text-center p-12 bg-white/40 dark:bg-[#0d1527]/40 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-3xl"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Brain size={32} />
            </div>
            <h3 className="font-display font-bold text-gray-900 dark:text-white text-xl">
              Belum Ada Riwayat
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-md mx-auto leading-relaxed">
              Anda belum melakukan analisis resume apa pun saat masuk. Unggah dokumen resume pertama Anda hari ini!
            </p>
            <button
              onClick={() => navigate('/')}
              className="btn-primary mt-6 inline-flex items-center gap-2 px-6"
            >
              <span>Scan Resume Sekarang</span>
              <ArrowRight size={16} />
            </button>
          </motion.div>
        )}

        {/* 5. Render History Items */}
        {isLoggedIn && !loading && !error && historyItems.length > 0 && (
          <div className="space-y-4">
            {historyItems.map((item, idx) => {
              let parsedResult = {}
              try {
                parsedResult = JSON.parse(item.prediction_result)
              } catch (e) {}

              // Get #1 career prediction
              const bestCareer = parsedResult.careers?.[0] || {}
              const score = bestCareer.score || 0
              const label = bestCareer.title || 'Unknown Career'
              const medal = bestCareer.medal || '🏆'
              
              // Get word snippet
              const textSnippet = item.resume_text.length > 150
                ? item.resume_text.substring(0, 150) + '...'
                : item.resume_text

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="glass-card flex flex-col md:flex-row md:items-center justify-between p-6 bg-white/40 dark:bg-[#0d1527]/40 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-2xl hover:bg-white/60 dark:hover:bg-[#0f1a32]/60 hover:scale-[1.005] hover:shadow-lg transition-all duration-200 cursor-pointer group"
                  onClick={() => handleViewDetails(item)}
                >
                  <div className="flex-1 min-w-0 pr-4">
                    {/* Date */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 dark:text-gray-500 mb-2.5">
                      <Calendar size={13} />
                      <span>{formatDate(item.created_at)}</span>
                    </div>

                    {/* Result Career Title */}
                    <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg flex items-center gap-2 truncate">
                      <span className="text-xl leading-none">{medal}</span>
                      <span>{label}</span>
                      <span className="text-xs py-0.5 px-2 bg-blue-50/70 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-md border border-blue-100/40 dark:border-blue-900/20 font-bold ml-1 shrink-0">
                        {score}% Match
                      </span>
                    </h3>

                    {/* Resume text snippet */}
                    <p className="text-xs text-gray-400 mt-2 italic line-clamp-2 max-w-2xl font-medium">
                      "{textSnippet}"
                    </p>
                  </div>

                  {/* Action Right Button */}
                  <div className="flex items-center justify-end mt-4 md:mt-0 pt-4 md:pt-0 border-t border-gray-100 dark:border-white/5 md:border-none">
                    <button
                      className="text-xs font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5 py-2 px-3.5 bg-blue-50/60 dark:bg-blue-900/20 rounded-xl hover:bg-blue-100/80 dark:hover:bg-blue-900/40 transition group-hover:translate-x-1 duration-200"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleViewDetails(item)
                      }}
                    >
                      <span>Detail</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        )}

      </div>
    </div>
  )
}
