import { useEffect } from 'react'
import { motion } from 'framer-motion'

const ENDPOINTS = [
  {
    method:'POST', path:'/api/v1/analyze',
    desc:'Submit resume text for IT career classification.',
    request:`{
  "resume_text": "string (required) — plain text, max 7,000 chars",
  "locale":      "string (optional) — ISO 639-1, default 'en'",
  "top_k":       "integer (optional) — careers to return, default 5"
}`,
    response:`{
  "request_id":       "uuid",
  "confidence_score": 0.92,
  "careers": [
    {
      "rank":        1,
      "title":       "Full Stack Developer",
      "match_score": 0.94,
      "skills_matched": ["React", "Node.js", "PostgreSQL"],
      "skills_gap":     ["Kubernetes", "Terraform"]
    }
  ],
  "metadata": {
    "model_version": "v2.0.7",
    "latency_ms":    24,
    "timestamp":     "2026-05-25T10:30:00Z"
  }
}`
  },
  {
    method:'GET', path:'/api/v1/results/{request_id}',
    desc:'Retrieve a previously stored analysis result by request ID.',
    request: null,
    response:`{
  "request_id": "uuid",
  "status":     "complete | processing | expired",
  "created_at": "ISO 8601",
  "result":     { "..." }
}`
  },
  {
    method:'GET', path:'/api/v1/health',
    desc:'Returns current engine status.',
    request: null,
    response:`{
  "status":      "ok",
  "nlp_engine":  "online",
  "latency_ms":  24,
  "model_build": "v2.0.7",
  "uptime_pct":  99.97
}`
  },
]

const methodColor = { POST:'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300', GET:'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' }

export default function ApiDocumentation() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          transition={{ duration:0.6 }}
          className="text-center mb-12"
        >
          <p className="section-label mb-3">Developer Reference</p>
          <h1 className="font-display text-[28px] sm:text-[36px] md:text-[48px] font-bold text-gray-900 dark:text-white mb-3">API Documentation</h1>
          <p className="text-sm text-gray-400 max-w-lg mx-auto">REST API reference for integrating Career Path AI analysis. All endpoints require a valid API key.</p>
        </motion.div>

        <motion.div
          initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
          transition={{ delay:0.1 }}
          className="glass-card p-6 mb-8 grid md:grid-cols-2 gap-6"
        >
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Base URL</p>
            <pre className="bg-gray-900 text-emerald-400 font-mono text-xs rounded-xl p-3">https://api.careerpath.ai</pre>
          </div>
          <div>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-2">Authentication</p>
            <pre className="bg-gray-900 text-emerald-400 font-mono text-xs rounded-xl p-3">{'Authorization: Bearer YOUR_API_KEY\nContent-Type: application/json'}</pre>
          </div>
        </motion.div>

        <div className="space-y-5">
          {ENDPOINTS.map((ep, i) => (
            <motion.div
              key={i}
              initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
              transition={{ delay:0.15 + i * 0.08 }}
              className="glass-card p-6"
            >
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className={`text-[11px] font-bold px-2.5 py-1 rounded-lg ${methodColor[ep.method]}`}>{ep.method}</span>
                <code className="font-mono text-sm text-gray-800 dark:text-gray-200">{ep.path}</code>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{ep.desc}</p>
              <div className="space-y-3">
                {ep.request && (
                  <div>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1.5">Request Payload</p>
                    <pre className="bg-gray-900 text-emerald-300 font-mono text-xs rounded-xl p-4 overflow-x-auto whitespace-pre-wrap">{ep.request}</pre>
                  </div>
                )}
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1.5">Response</p>
                  <pre className="bg-gray-900 text-emerald-300 font-mono text-xs rounded-xl p-4 overflow-x-auto whitespace-pre-wrap">{ep.response}</pre>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
