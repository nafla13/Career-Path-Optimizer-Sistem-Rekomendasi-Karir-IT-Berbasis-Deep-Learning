import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Lock, ArrowRight, ShieldCheck, LogIn, UserPlus, Loader2, AlertCircle } from 'lucide-react'
import { login, register } from '../utils/api'

export default function LoginRegister() {
  const navigate = useNavigate()
  const [isLogin, setIsLogin] = useState(true)
  
  // Form states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  
  // Status states
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Clear statuses on tab switch
  useEffect(() => {
    setError('')
    setSuccess('')
    setPassword('')
    setConfirmPassword('')
  }, [isLogin])

  // Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (!email.trim() || !password) {
      setError('Harap isi semua kolom.')
      return
    }

    if (!isLogin && password !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.')
      return
    }

    if (!isLogin && password.length < 4) {
      setError('Kata sandi harus minimal 4 karakter.')
      return
    }

    setLoading(true)
    try {
      if (isLogin) {
        // Run login API call
        await login(email.trim(), password)
        setSuccess('Masuk berhasil! Mengarahkan Anda...')
        
        // Dispatch custom event to let Navbar sync immediately
        window.dispatchEvent(new Event('authChange'))
        
        setTimeout(() => {
          navigate('/')
        }, 1500)
      } else {
        // Run register API call
        await register(email.trim(), password)
        setSuccess('Registrasi berhasil! Silakan masuk dengan akun baru Anda.')
        setTimeout(() => {
          setIsLogin(true)
        }, 2000)
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Silakan coba lagi.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* Background Neon Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-blue-500/10 dark:bg-blue-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-500/10 dark:bg-purple-500/5 blur-[100px] pointer-events-none" />

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card overflow-hidden bg-white/40 dark:bg-[#0d1527]/40 backdrop-blur-xl border border-white/50 dark:border-white/10 rounded-3xl p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
          
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex w-12 h-12 bg-blue-600 rounded-2xl items-center justify-center text-white shadow-lg shadow-blue-500/30 mb-4"
            >
              {isLogin ? <LogIn size={22} /> : <UserPlus size={22} />}
            </motion.div>
            
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-gray-900 dark:text-white tracking-tight">
              {isLogin ? 'Selamat Datang' : 'Buat Akun Baru'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">
              {isLogin ? 'Masuk untuk menyimpan riwayat analisis Anda' : 'Daftar untuk menikmati fitur pelacakan riwayat'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Alerts */}
            <AnimatePresence mode="wait">
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-red-500/10 dark:bg-red-500/5 border border-red-500/30 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm font-medium"
                >
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
              {success && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-500/5 border border-emerald-500/30 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-medium"
                >
                  <ShieldCheck size={16} className="shrink-0" />
                  <span>{success}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 dark:text-gray-500">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 pointer-events-none">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  required
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-[#070c19]/50 border border-gray-200 dark:border-white/10 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-sm"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 dark:text-gray-500">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 pointer-events-none">
                  <Lock size={16} />
                </span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-[#070c19]/50 border border-gray-200 dark:border-white/10 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-sm"
                />
              </div>
            </div>

            {/* Confirm Password Field (Register Only) */}
            <AnimatePresence>
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  <label className="block text-xs font-bold tracking-wider uppercase text-gray-400 dark:text-gray-500">Confirm Password</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-gray-400 pointer-events-none">
                      <Lock size={16} />
                    </span>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      required={!isLogin}
                      disabled={loading}
                      className="w-full pl-11 pr-4 py-3 bg-white/50 dark:bg-[#070c19]/50 border border-gray-200 dark:border-white/10 rounded-2xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-sm"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-2xl font-semibold text-sm tracking-wide shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-75 disabled:pointer-events-none"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Memproses...</span>
                </>
              ) : (
                <>
                  <span>{isLogin ? 'Masuk Sekarang' : 'Daftar Akun'}</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-7 text-center">
            <hr className="border-gray-200 dark:border-white/10" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 bg-gradient-to-br from-[#dbeafe] via-[#ede9fe] to-[#fce7f3] dark:from-[#0a0f1e] dark:via-[#0f1b33] dark:to-[#120820] text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest transition-colors duration-300">
              ATAU
            </span>
          </div>

          {/* Tab Switcher */}
          <div className="text-center">
            <button
              onClick={() => setIsLogin(prev => !prev)}
              disabled={loading}
              className="text-sm font-semibold text-[#2563eb] dark:text-blue-400 hover:underline transition"
            >
              {isLogin ? 'Belum punya akun? Registrasi di sini' : 'Sudah memiliki akun? Masuk di sini'}
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  )
}
