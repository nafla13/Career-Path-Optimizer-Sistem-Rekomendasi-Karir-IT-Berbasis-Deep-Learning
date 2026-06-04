import { useState, useRef, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ScanLine, Upload, Download, Activity,
  FileText, X, CheckCircle2, Sparkles, BrainCircuit, BarChart3, FileUp, ChevronRight
} from 'lucide-react'
import {
  ALL_CAREERS, CAREER_DETAILS, careerMatchScores, classificationBreakdown,
  getRecommendationsForCareer,
  systemStatus, allResultsForExport, scoreColor
} from '../utils/mockData'
import { extractTextFromPDF } from '../utils/pdfParser'
import { downloadResultsAsPDF } from '../utils/exportResults'
import { analyzeResume } from '../utils/api'

function useScrollReveal(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

const fadeUp = {
  hidden:  { opacity: 0, y: 26 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] } })
}

function TosModal({ onCancel, onConfirm }) {
  const [agreed, setAgreed] = useState(false)
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onCancel}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="glass-modal relative w-full max-w-md p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-2xl bg-blue-100/60 dark:bg-blue-900/30 flex items-center justify-center">
            <FileText size={18} className="text-[#2563eb] dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg">Before we analyse</h3>
            <p className="text-xs text-gray-400">Please review our terms</p>
          </div>
        </div>

        <ul className="space-y-2.5 mb-6">
          {[
            'Resume used only for career analysis',
            'No job placement guarantee is made',
            'AI results may vary — use as guidance',
            'Your data is handled securely & privately',
          ].map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-gray-600 dark:text-gray-300">
              <CheckCircle2 size={15} className="text-[#2563eb] dark:text-blue-400 shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>

        <label className="flex items-center gap-2.5 mb-6 cursor-pointer group">
          <div
            onClick={() => setAgreed(a => !a)}
            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
              agreed ? 'bg-[#2563eb] border-[#2563eb]' : 'border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-white/10'
            }`}
          >
            {agreed && <CheckCircle2 size={12} className="text-white" />}
          </div>
          <span className="text-sm text-gray-600 dark:text-gray-300 select-none">
            I agree to the{' '}
            <a href="/terms" target="_blank" rel="noopener" className="text-[#2563eb] dark:text-blue-400 underline underline-offset-2">
              Terms & Conditions
            </a>
          </span>
        </label>

        <div className="flex gap-3">
          <button onClick={onCancel} className="btn-ghost flex-1 border border-gray-200 dark:border-white/15">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={!agreed}
            className="btn-primary flex-1 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Continue Scan
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function HeroSection() {
  const scrollToScanner = () => document.querySelector('#scanner')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="relative pt-24 pb-20 px-4 sm:px-6 overflow-hidden">
      <div className="blob1 absolute -top-56 -left-40 w-[650px] h-[650px] bg-blue-400/20 dark:bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="blob2 absolute -top-20 right-[-10%] w-[500px] h-[500px] bg-pink-300/20 dark:bg-purple-700/10 rounded-full blur-[90px] pointer-events-none" />
      <div className="blob3 absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[280px] bg-violet-300/15 dark:bg-indigo-900/10 rounded-full blur-[70px] pointer-events-none" />

      <div className="float-icon1 absolute top-28 left-[8%] text-blue-300/50 dark:text-blue-600/30 hidden lg:block"><BrainCircuit size={34}/></div>
      <div className="float-icon2 absolute top-44 right-[10%] text-purple-300/50 dark:text-purple-600/30 hidden lg:block"><BarChart3 size={30}/></div>
      <div className="float-icon3 absolute bottom-20 left-[15%] text-pink-300/40 dark:text-pink-700/25 hidden lg:block"><FileUp size={26}/></div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity:0, y:14 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5 }}
          className="inline-flex items-center gap-2 glass-panel px-4 py-1.5 mb-5"
        >
          <Sparkles size={12} className="text-[#2563eb] dark:text-blue-400" />
          <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 tracking-[0.15em] uppercase">
            NLP Engine · 36 IT Careers Classified
          </span>
        </motion.div>

        <motion.h1
          custom={1} variants={fadeUp} initial="hidden" animate="visible"
          className="font-display text-[32px] sm:text-[42px] md:text-[56px] lg:text-[62px] font-bold text-gray-900 dark:text-white leading-[1.08] mb-5"
        >
          Find Your Best IT Career{' '}
          <em className="italic text-[#2563eb] dark:text-blue-400">Path in Seconds</em>
        </motion.h1>

        <motion.p
          custom={2} variants={fadeUp} initial="hidden" animate="visible"
          className="text-[16px] text-gray-500 dark:text-gray-400 max-w-[520px] mx-auto mb-3 leading-relaxed"
        >
          Upload your resume and let AI match your profile with the most suitable IT careers.
        </motion.p>

        <motion.p
          custom={3} variants={fadeUp} initial="hidden" animate="visible"
          className="text-[13px] text-gray-400 dark:text-gray-500 max-w-[460px] mx-auto mb-10 leading-relaxed"
        >
          Stop guessing your career path. Start with data. AI analyzes your resume and matches it with 36 real-world IT careers.
        </motion.p>

        <motion.div
          custom={4} variants={fadeUp} initial="hidden" animate="visible"
          className="flex items-center justify-center gap-3 flex-wrap"
        >
          <button onClick={scrollToScanner} className="btn-primary flex items-center gap-2 px-7 py-3 text-[15px]">
            <ScanLine size={16} />Get Started — It's Free
          </button>
          <button onClick={scrollToScanner} className="btn-glass flex items-center gap-2">
            <Upload size={14} />Upload Resume
          </button>
        </motion.div>
      </div>
    </section>
  )
}

function CareerGridSection() {
  const [ref, visible] = useScrollReveal()
  const [active, setActive] = useState(null)
  const detail = active !== null ? CAREER_DETAILS[ALL_CAREERS[active].name] : null

  return (
    <motion.section
      ref={ref}
      initial="hidden" animate={visible ? 'visible' : 'hidden'}
      variants={{ hidden:{}, visible:{ transition:{ staggerChildren:0.04 } } }}
      className="py-16 sm:py-24 px-4 sm:px-6 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <motion.p variants={fadeUp} className="section-label mb-2">AI Career Matching</motion.p>
          <motion.h2 variants={fadeUp} className="section-title">Explore 36 Career Paths Tailored by AI</motion.h2>
          <motion.p variants={fadeUp} className="text-[14px] text-gray-500 dark:text-gray-400 mt-2 max-w-[440px] mx-auto leading-relaxed">
            Explore each role to see how our AI identifies it from your resume.
          </motion.p>
        </div>

        <div className="relative glass-card-strong p-4 sm:p-8 overflow-hidden">
          <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full pointer-events-none" style={{ background:'rgba(37,99,235,0.15)', filter:'blur(120px)' }} />
          <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full pointer-events-none" style={{ background:'rgba(168,85,247,0.15)', filter:'blur(120px)' }} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
            <div className="lg:col-span-2 flex flex-wrap gap-2 content-start min-h-0">
              {ALL_CAREERS.map((career, idx) => {
                const Icon = career.icon
                const isActive = active === idx
                return (
                  <motion.button
                    key={idx}
                    variants={fadeUp}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActive(isActive ? null : idx)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-medium transition-all duration-200 ${
                      isActive
                        ? 'text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-400/40'
                        : 'bg-white/30 dark:bg-white/5 backdrop-blur-sm border border-white/40 dark:border-white/10 text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-white/10'
                    }`}
                    style={isActive ? { background:'linear-gradient(135deg,#2563eb,#7c3aed)' } : {}}
                  >
                    <Icon size={11} />
                    {career.name}
                  </motion.button>
                )
              })}
            </div>

            <div className="lg:col-span-1 w-full">
              <AnimatePresence mode="wait">
                {active !== null && detail ? (
                  <motion.div
                    key={active}
                    initial={{ opacity:0, x:16 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-12 }}
                    transition={{ duration:0.3 }}
                    className="glass-panel p-5 h-full flex flex-col gap-4"
                  >
                    <div>
                      <p className="section-label text-[10px] mb-1">Role Preview</p>
                      <h3 className="font-display font-bold text-gray-900 dark:text-white text-[15px] leading-tight">
                        {ALL_CAREERS[active].name}
                      </h3>
                      <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">{detail.desc}</p>
                    </div>

                    <div>
                      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Matched Skills</p>
                      <div className="flex flex-wrap gap-1.5">
                        {detail.skills.map(s => (
                          <span key={s} className="text-[10px] bg-blue-50/60 dark:bg-blue-900/20 text-[#2563eb] dark:text-blue-300 border border-blue-100/60 dark:border-blue-800/30 px-2 py-0.5 rounded-lg">{s}</span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto">
                      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-2">Avg. Salary</p>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between glass-panel px-3 py-2">
                          <span className="text-[11px] text-gray-400">🇮🇩 Indonesia</span>
                          <span className="text-[11px] font-semibold text-gray-700 dark:text-gray-300">{detail.salaryID}</span>
                        </div>
                        <div className="flex items-center justify-between glass-panel px-3 py-2">
                          <span className="text-[11px] text-gray-400">🌐 International</span>
                          <span className="text-[11px] font-semibold text-gray-700 dark:text-gray-300">{detail.avgSalary}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
                    className="glass-panel p-5 h-full flex flex-col items-center justify-center text-center gap-3 min-h-[200px]"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/60 dark:bg-blue-900/20 flex items-center justify-center">
                      <Sparkles size={20} className="text-[#2563eb]/60 dark:text-blue-400/60" />
                    </div>
                    <p className="text-[13px] text-gray-400 dark:text-gray-500">Click any career chip to preview role details</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

function ScannerSection({ onAnalyzeComplete, onReset }) {
  const [resumeText, setResumeText] = useState('')
  const [isAnalyzing, setIsAnalyzing]   = useState(false)
  const [isDragging, setIsDragging]     = useState(false)
  const [fileName, setFileName]         = useState(null)
  const [validationError, setValidationError] = useState(null)
  const [showTos, setShowTos]           = useState(false)
  const fileInputRef = useRef(null)
  const [ref, visible] = useScrollReveal()

  const processFile = async (file) => {
    setValidationError(null); setFileName(file.name)
    try {
      if (file.type === 'application/pdf') { setResumeText(await extractTextFromPDF(file)) }
      else { const r = new FileReader(); r.onload = ev => setResumeText(ev.target.result); r.readAsText(file) }
    } catch { setValidationError('Could not read file. Try copy-pasting the text instead.') }
  }

  const handleFileInput = (e) => { if (e.target.files[0]) processFile(e.target.files[0]) }
  const handleDrop = (e) => { e.preventDefault(); setIsDragging(false); if (e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]) }

  const handleStartAnalysis = () => {
    const text = resumeText.trim(); setValidationError(null)
    if (!text)              { setValidationError('Please paste or upload your resume text.'); return }
    if (text.length > 7000) { setValidationError(`Exceeds 7,000 character limit (${text.length.toLocaleString()} chars).`); return }
    setShowTos(true)
  }

  const runAnalysis = async () => {
    setShowTos(false); setIsAnalyzing(true)
    try {
      const data = await analyzeResume(resumeText, 5, 'en')
      onAnalyzeComplete(data)
      setTimeout(() => document.querySelector('#results')?.scrollIntoView({ behavior:'smooth' }), 100)
    } catch (err) {
      setValidationError('Analisis gagal: ' + err.message)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleClear = () => { setFileName(null); setResumeText(''); setValidationError(null); if (fileInputRef.current) fileInputRef.current.value=''; onReset() }

  return (
    <>
      <AnimatePresence>{showTos && <TosModal onCancel={() => setShowTos(false)} onConfirm={runAnalysis} />}</AnimatePresence>

      <motion.section
        ref={ref} id="scanner"
        initial={{ opacity:0, y:28 }} animate={visible ? { opacity:1, y:0 } : {}}
        transition={{ duration:0.6, ease:[0.16,1,0.3,1] }}
        className="py-24 px-4 sm:px-6 relative z-10"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="section-label mb-2">Resume Analysis</p>
            <h2 className="section-title">Upload Your Resume</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-[440px] mx-auto leading-relaxed">
              Paste your resume or upload a file to discover your best IT career match.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div
              className={`lg:col-span-2 glass-card overflow-hidden flex flex-col scanner-drop ${isDragging ? 'dragging' : ''}`}
              onDragOver={e => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/30 dark:border-white/10">
                <div className="flex items-center gap-1.5 text-[9px] font-mono font-semibold text-gray-400 tracking-widest">
                  <span className={`w-1.5 h-1.5 rounded-full ${isAnalyzing ? 'bg-blue-400 animate-pulse' : 'bg-emerald-400'}`} />
                  {isAnalyzing ? 'PROCESSING...' : 'INPUT STREAM READY'}
                </div>
                <label className="flex items-center gap-1.5 text-[13px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] cursor-pointer px-4 py-1.5 rounded-lg transition-all shadow-[0_2px_8px_rgba(37,99,235,0.3)]">
                  <Upload size={14} />Import File
                  <input ref={fileInputRef} type="file" accept=".pdf,.txt,.doc,.docx" className="hidden" onChange={handleFileInput} />
                </label>
              </div>

              {fileName && (
                <div className="flex items-center gap-2 px-5 py-2 bg-blue-50/40 dark:bg-blue-900/20 border-b border-blue-100/40 dark:border-blue-800/30">
                  <FileText size={13} className="text-[#2563eb] dark:text-blue-400 shrink-0" />
                  <span className="text-xs text-[#2563eb] dark:text-blue-400 font-medium truncate">{fileName}</span>
                  <button onClick={handleClear} className="ml-auto shrink-0 text-gray-400 hover:text-red-400 transition-colors"><X size={13}/></button>
                </div>
              )}

              {validationError && (
                <div className="px-5 py-2.5 bg-red-50/60 dark:bg-red-900/20 border-b border-red-100/50 dark:border-red-800/30 text-xs text-red-600 dark:text-red-400 flex gap-2">
                  <span className="font-bold shrink-0">⚠</span> {validationError}
                </div>
              )}

              <div className="relative flex-grow">
                {!resumeText && !isAnalyzing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none gap-3 p-8">
                    <div className="w-14 h-14 rounded-2xl bg-blue-50/60 dark:bg-blue-900/20 flex items-center justify-center float-icon1">
                      <FileUp size={22} className="text-[#2563eb]/50 dark:text-blue-400/40" />
                    </div>
                    <p className="text-[13px] text-gray-300 dark:text-gray-600 font-mono text-center leading-relaxed">
                      Drag & drop your resume here<br/>or paste your resume text below.
                    </p>
                    <p className="text-[11px] text-gray-300 dark:text-gray-600">Supported: PDF, DOC, DOCX, TXT</p>
                  </div>
                )}
                {isAnalyzing && (
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="scan-line absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#2563eb]/70 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-50/10 to-transparent dark:from-blue-900/10" />
                  </div>
                )}
                <textarea
                  value={resumeText}
                  onChange={e => { setResumeText(e.target.value); setValidationError(null); if (!e.target.value) onReset() }}
                  className="relative z-10 w-full h-64 bg-transparent font-mono text-[13px] text-gray-700 dark:text-gray-300 resize-none outline-none leading-relaxed px-5 pt-4 pb-2"
                />
              </div>

              <div className="flex items-center justify-between px-5 py-3 border-t border-white/30 dark:border-white/10">
                <span className={`text-[11px] font-mono ${resumeText.length > 7000 ? 'text-red-500 font-bold' : 'text-gray-400'}`}>
                  {resumeText.length.toLocaleString()} / 7,000
                </span>
                <button
                  onClick={handleStartAnalysis}
                  disabled={isAnalyzing || !resumeText.trim()}
                  className="btn-primary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {isAnalyzing
                    ? <><span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full" style={{animation:'spin 0.8s linear infinite'}} />Processing...</>
                    : <><Activity size={13}/>Start Analysis</>}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="glass-card p-4">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-400 mb-3">What You'll Get</p>
                {['Top 3 Career Matches','Skill Match Score','Confidence Score','Downloadable Report'].map(item => (
                  <div key={item} className="flex items-center gap-2 py-1.5 border-b border-white/20 dark:border-white/10 last:border-0">
                    <CheckCircle2 size={11} className="text-[#2563eb] dark:text-blue-400 shrink-0" />
                    <span className="text-[11px] text-gray-600 dark:text-gray-400">{item}</span>
                  </div>
                ))}
              </div>
              <div className="glass-card p-4">
                <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-400 mb-3">Quick Scan</p>
                {[
                  { icon:'⏱', text:'< 10 seconds' },
                  { icon:'🔒', text:'Secure & private' },
                  { icon:'📄', text:'PDF report included' },
                ].map(item => (
                  <div key={item.text} className="flex items-center gap-2 py-1.5 border-b border-white/20 dark:border-white/10 last:border-0">
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-[11px] text-gray-600 dark:text-gray-400">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  )
}

function ResultsSection({ onReset, data }) {
  const [ref, visible] = useScrollReveal(0.08)

  // Use API data if available, fallback to mock data for development
  const careers   = data?.careers               || careerMatchScores
  const breakdown = data?.classificationBreakdown || classificationBreakdown
  const topConfidence = data?.confidence_score != null
    ? Math.round(data.confidence_score * 100)
    : 92

  const handleExport = () => downloadResultsAsPDF({
    careers: careers,
    skillDistribution: breakdown,
    metrics: { avgQualityScore: topConfidence, estPlacementDays: 14, marketAlignment: topConfidence },
  })

  return (
    <motion.section
      ref={ref} id="results"
      initial={{ opacity:0, y:30 }} animate={visible ? { opacity:1, y:0 } : {}}
      transition={{ duration:0.65, ease:[0.16,1,0.3,1] }}
      className="py-24 px-4 sm:px-6 relative z-10"
    >
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[700px] h-[220px] bg-blue-100/20 dark:bg-blue-900/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-8">
          <p className="section-label mb-2">Analysis Complete</p>
          <h2 className="section-title">Your Personalized Career Path</h2>
          <p className="text-[13px] text-gray-500 dark:text-gray-400 mt-1.5 max-w-xl leading-relaxed">
            Based on your resume analysis, here are the most suitable IT careers for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <span className="text-base">🎯</span>
                <span className="text-[13px] font-semibold text-gray-700 dark:text-gray-300">Top Career Matches</span>
              </div>
              <span className="text-[11px] text-gray-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />Confidence: {topConfidence}%
              </span>
            </div>

            <div className="space-y-3">
              {careers.slice(0, 3).map((career, i) => {
                const { text: textCls, bar: barCls } = scoreColor(career.score)
                return (
                  <motion.div
                    key={career.id}
                    initial={{ opacity:0, x:-16 }} animate={{ opacity:1, x:0 }}
                    transition={{ delay:i*0.12, duration:0.5 }}
                    className={`glass-panel p-4 relative overflow-hidden ${
                      career.isBest
                        ? 'ring-1 ring-[#2563eb]/25 shadow-[0_0_30px_rgba(37,99,235,0.18)]'
                        : ''
                    }`}
                  >
                    {career.isBest && (
                      <span className="absolute top-2.5 right-3 text-[9px] font-bold tracking-widest bg-gradient-to-r from-[#2563eb] to-[#7c3aed] text-white px-2 py-0.5 rounded-full">
                        🏆 BEST MATCH
                      </span>
                    )}
                    <div className="flex items-start justify-between mb-2 pr-20">
                      <div>
                        <p className="text-[13px] font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-1.5">
                          {career.medal && <span className="text-base">{career.medal}</span>}
                          {career.title}
                        </p>
                      </div>
                      <span className={`text-[28px] font-display font-bold leading-none ${textCls}`}>
                        {career.score}<span className="text-[13px]">%</span>
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100/80 dark:bg-gray-800 rounded-full mb-2.5 overflow-hidden">
                      <motion.div
                        initial={{ width:0 }} animate={{ width:`${career.score}%` }}
                        transition={{ delay:0.3+i*0.1, duration:1, ease:'easeOut' }}
                        className={`h-2 rounded-full ${barCls}`}
                      />
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-1">
                      {career.skills.map(s => <span key={s} className="text-[11px] text-gray-500 dark:text-gray-400">✓ {s}</span>)}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          <div className="space-y-4">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <BarChart3 size={14} className="text-[#2563eb] dark:text-blue-400" />
                  <span className="text-[13px] font-semibold text-gray-700 dark:text-gray-300">Career Match Breakdown</span>
                </div>
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">36 classes</span>
              </div>
              <div className="space-y-3.5">
                {breakdown.map((skill, i) => {
                  const { text: textCls, bar: barCls } = scoreColor(skill.score)
                  return (
                    <div key={skill.label}>
                      <div className="flex justify-between mb-1.5">
                        <span className="text-[12px] text-gray-600 dark:text-gray-400">{skill.label}</span>
                        <span className={`text-[12px] font-semibold ${textCls}`}>{skill.score}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-100/80 dark:bg-gray-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width:0 }} animate={{ width:`${skill.score}%` }}
                          transition={{ delay:0.4+i*0.08, duration:0.9, ease:'easeOut' }}
                          className={`h-1.5 rounded-full ${barCls}`}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="glass-card p-5">
              <div className="flex items-center gap-2 mb-4">
                <span>⭐</span>
                <span className="text-[13px] font-semibold text-gray-700 dark:text-gray-300">Recommended Next Steps</span>
              </div>
              {getRecommendationsForCareer(careers[0]?.title).map((opt, i) => (
                <a
                  key={i}
                  href={opt.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-3 glass-panel p-3.5 mb-2 last:mb-0 hover:bg-blue-50/40 dark:hover:bg-blue-900/10 transition-colors duration-200 cursor-pointer block"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50/60 dark:bg-blue-900/20 flex items-center justify-center text-base shrink-0">{opt.icon}</div>
                    <div>
                      <p className="text-[12px] font-semibold text-gray-800 dark:text-gray-200">{opt.title}</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">{opt.desc}</p>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-gray-300 shrink-0 mt-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={handleExport}
          className="btn-primary flex items-center gap-2.5 px-6 py-3 text-sm sm:text-[15px] w-full sm:w-auto justify-center shadow-[0_6px_24px_rgba(37,99,235,0.45)] hover:shadow-[0_8px_32px_rgba(37,99,235,0.6)]"
        >
          <Download size={18} />Download Full Report PDF
        </button>
        <button
          onClick={onReset}
          className="btn-glass flex items-center gap-2 px-6 py-3.5 text-[15px] w-full sm:w-auto justify-center"
        >
          <ScanLine size={16} />Scan Another Resume
        </button>
      </div>
    </motion.section>
  )
}



export default function Home() {
  const [hasAnalyzed, setHasAnalyzed] = useState(false)
  const [analysisData, setAnalysisData] = useState(null)
  const location = useLocation()

  // Load past history search results if passed in router state
  useEffect(() => {
    if (location.state && location.state.analysisData) {
      setAnalysisData(location.state.analysisData)
      setHasAnalyzed(true)
      
      // Clear location state after loading so refreshing doesn't get locked in results view
      window.history.replaceState({}, document.title)
      
      // Scroll to the results element smoothly
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' })
      }, 250)
    }
  }, [location])

  return (
    <>
      <HeroSection />
      <CareerGridSection />
      <ScannerSection
        onAnalyzeComplete={(data) => {
          setAnalysisData(data)
          setHasAnalyzed(true)
        }}
        onReset={() => {
          setHasAnalyzed(false)
          setAnalysisData(null)
        }}
      />
      <AnimatePresence>
        {hasAnalyzed && (
          <motion.div
            key="results-block"
            initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-20 }}
            transition={{ duration:0.7, ease:[0.16,1,0.3,1] }}
          >
            <ResultsSection
              data={analysisData}
              onReset={() => {
                setHasAnalyzed(false)
                setAnalysisData(null)
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
