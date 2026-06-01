import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, BookOpen } from 'lucide-react'
import { teamMembers } from '../utils/mockData'

const avatarColors = [
  { glow: 'rgba(37,99,235,0.5)',  ring: 'from-blue-400 to-blue-600',    fallback: 'from-blue-500 to-blue-700'   },
  { glow: 'rgba(124,58,237,0.5)', ring: 'from-violet-400 to-purple-600', fallback: 'from-violet-500 to-purple-700' },
  { glow: 'rgba(13,148,136,0.5)', ring: 'from-teal-400 to-teal-600',    fallback: 'from-teal-500 to-teal-700'   },
  { glow: 'rgba(244,63,94,0.5)',  ring: 'from-rose-400 to-pink-600',    fallback: 'from-rose-500 to-pink-700'   },
  { glow: 'rgba(99,102,241,0.5)', ring: 'from-indigo-400 to-indigo-600', fallback: 'from-indigo-500 to-indigo-700' },
]

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  })
}

function TeamCard({ member, colors, index }) {
  const initials = member.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className="glass-card p-6 flex flex-col items-center text-center h-full"
    >
      <div className="relative mb-5 shrink-0">
        <div
          className="absolute inset-0 rounded-full scale-110"
          style={{
            background: colors.glow,
            filter: 'blur(14px)',
            opacity: 0.7,
          }}
        />

        <div className={`relative w-24 h-24 rounded-full p-[3px] bg-gradient-to-br ${colors.ring} shadow-lg`}>
          <div className="w-full h-full rounded-full overflow-hidden bg-gray-100 dark:bg-gray-800">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover"
              onError={e => {
                e.currentTarget.style.display = 'none'
                const fb = e.currentTarget.nextSibling
                if (fb) fb.style.display = 'flex'
              }}
            />
            <div
              className={`w-full h-full bg-gradient-to-br ${colors.fallback} items-center justify-center hidden`}
              style={{ display: 'none' }}
            >
              <span className="text-white font-display font-bold text-xl select-none">
                {initials}
              </span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="font-display font-bold text-gray-900 dark:text-white text-[15px] mb-0.5">
        {member.name}
      </h3>
      <p className="text-[11px] font-semibold tracking-widest uppercase text-[#2563eb] dark:text-blue-400 mb-3">
        {member.role}
      </p>
      <p className="text-[12px] text-gray-500 dark:text-gray-400 leading-relaxed mb-5 flex-grow">
        {member.desc}
      </p>

      <div className="flex items-center gap-2.5 mt-auto">
        <a
          href={member.socials.github}
          target="_blank" rel="noopener noreferrer"
          className="w-8 h-8 rounded-lg glass-panel flex items-center justify-center
                     text-gray-500 hover:text-[#2563eb] dark:hover:text-blue-400
                     transition-colors duration-200"
          title="GitHub"
        >
          <Github size={14} />
        </a>
        <a
          href={member.socials.linkedin}
          target="_blank" rel="noopener noreferrer"
          className="w-8 h-8 rounded-lg glass-panel flex items-center justify-center
                     text-gray-500 hover:text-[#2563eb] dark:hover:text-blue-400
                     transition-colors duration-200"
          title="LinkedIn"
        >
          <Linkedin size={14} />
        </a>
        <a
          href={member.socials.dicoding}
          target="_blank" rel="noopener noreferrer"
          className="w-8 h-8 rounded-lg glass-panel flex items-center justify-center
                     text-gray-500 hover:text-[#2563eb] dark:hover:text-blue-400
                     transition-colors duration-200"
          title="Dicoding"
        >
          <BookOpen size={14} />
        </a>
      </div>
    </motion.div>
  )
}

export default function AboutUs() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-28 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-300/15 dark:bg-blue-700/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-200/15 dark:bg-purple-900/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">

        <motion.div
          initial="hidden" animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="text-center mb-20"
        >
          <motion.p variants={fadeUp} className="section-label mb-3">Who We Are</motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-display text-[30px] sm:text-[40px] md:text-[52px] font-bold text-gray-900 dark:text-white mb-4 leading-[1.08]"
          >
            About Career Path AI
          </motion.h1>
          <motion.p variants={fadeUp} className="text-[16px] text-gray-500 dark:text-gray-400 max-w-xl mx-auto mb-3 leading-relaxed font-medium">
            Helping You Discover the Right Career Path with AI
          </motion.p>
          <motion.p variants={fadeUp} className="text-[14px] text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Career Path AI is an intelligent career recommendation platform designed to help individuals identify the most suitable career paths in the Information Technology field. By combining artificial intelligence, resume analysis, and labor market insights, we transform resume data into personalized career recommendations — helping users make smarter and more confident career decisions.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="glass-card-strong p-6 sm:p-10 text-center mb-14 sm:mb-20 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 opacity-10 dark:opacity-5 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 50%, #2563eb 0%, transparent 70%)' }}
          />
          <p className="section-label mb-3">Our Mission</p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            Empowering better career decisions through AI-driven insights.
          </h2>
        </motion.div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <p className="section-label mb-2">Developer Team</p>
            <h2 className="section-title">Meet The Team</h2>
          </div>

          <motion.div
            initial="hidden" whileInView="visible"
            viewport={{ once: true }}
            variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
            className="flex flex-wrap justify-center gap-5"
          >
            {teamMembers.map((member, idx) => (
              <div
                key={member.id}
                className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
              >
                <TeamCard
                  member={member}
                  colors={avatarColors[idx % avatarColors.length]}
                  index={idx}
                />
              </div>
            ))}
          </motion.div>
        </div>

      </div>
    </div>
  )
}
