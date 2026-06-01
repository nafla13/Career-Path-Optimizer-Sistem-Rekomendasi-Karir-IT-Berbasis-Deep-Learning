import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

const SECTIONS = [
  {
    num: '01',
    title: 'Resume Data Usage',
    body: 'Your resume is used only to analyze and predict suitable IT career paths. Our NLP engine processes your text solely to extract competencies and match them against 36 real-world IT career classifications. Your data is never used for any other purpose.'
  },
  {
    num: '02',
    title: 'No Permanent Storage',
    body: 'We do not permanently store your resume. It is automatically deleted after your session ends. Resume text submitted for analysis is processed in-memory only — once you close the session, the data is permanently discarded and not written to any persistent storage.'
  },
  {
    num: '03',
    title: 'No Data Selling',
    body: 'Your personal data is never sold, shared, or used for advertising purposes. We do not share your information with third-party recruiters, advertisers, or data brokers under any circumstances.'
  },
  {
    num: '04',
    title: 'Secure Processing',
    body: 'All data is transmitted securely using encrypted connections (HTTPS/TLS). We implement industry-standard security measures to protect any information you submit to our platform during your active session.'
  },
  {
    num: '05',
    title: 'Your Consent',
    body: 'By using Career Path AI, you agree to this Privacy Policy and how your data is processed. If you do not agree with any part of this policy, please discontinue use of the platform.'
  },
]

export default function PrivacyPolicy() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-50/60 dark:bg-blue-900/20 mb-5 mx-auto">
            <ShieldCheck size={26} className="text-[#2563eb] dark:text-blue-400" />
          </div>
          <p className="section-label mb-3">Legal</p>
          <h1 className="font-display text-[28px] sm:text-[36px] md:text-[48px] font-bold text-gray-900 dark:text-white mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-gray-400">
            Effective Date: 1 January 2026 · Last Updated: 25 May 2026
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card p-6 mb-8"
        >
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            Career Path AI is committed to protecting your privacy. This policy explains clearly and simply how we handle the data you provide when using our AI-powered career analysis platform.
          </p>
        </motion.div>

        <div className="space-y-4">
          {SECTIONS.map((section, i) => (
            <motion.div
              key={section.num}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
              className="glass-card p-6"
            >
              <div className="flex items-start gap-4">
                <span className="font-display font-bold text-[#2563eb]/25 dark:text-blue-400/20 text-3xl leading-none shrink-0 select-none">
                  {section.num}
                </span>
                <div>
                  <h2 className="text-[14px] font-semibold text-gray-900 dark:text-white mb-2">
                    {section.title}
                  </h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                    {section.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  )
}
