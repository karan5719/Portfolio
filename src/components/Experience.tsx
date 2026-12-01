import React from 'react'
import { motion } from 'framer-motion'
import { BriefcaseBusiness, MapPin } from 'lucide-react'
import { experiences, Experience as ExperienceItem } from '@/data/experience'

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-blue-500/5" />
      </div>

      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Work Experience</h2>
          <div className="w-20 h-1 bg-purple-400/50 mx-auto"></div>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-[19px] top-4 bottom-4 w-px bg-gradient-to-b from-purple-400/80 via-purple-400/30 to-transparent md:left-1/2" />

          {experiences.map((experience: ExperienceItem, index: number) => (
            <motion.article
              key={`${experience.company}-${experience.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              viewport={{ once: true }}
              className="relative grid grid-cols-[40px_1fr] md:grid-cols-2 gap-x-0 md:gap-x-12 mb-10 last:mb-0"
            >
              <div className="relative z-10 w-10 h-10 rounded-full bg-[#111] border border-purple-400/50 flex items-center justify-center md:col-start-2 md:absolute md:left-1/2 md:-translate-x-1/2">
                <BriefcaseBusiness className="w-4 h-4 text-purple-400" />
              </div>

              <div className={`${index % 2 === 0 ? 'md:col-start-1 md:text-right' : 'md:col-start-2'} col-start-2 bg-[#111] rounded-xl p-6 border border-gray-800/80 hover:border-purple-400/30 transition-colors duration-300`}>
                <p className="text-sm font-medium text-purple-400 mb-2">{experience.period}</p>
                <h3 className="text-xl font-semibold text-gray-100">{experience.role}</h3>
                <p className="mt-1 text-gray-300">{experience.company}</p>
                <div className={`mt-2 flex items-center gap-1.5 text-sm text-gray-500 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                  <MapPin className="w-4 h-4" />
                  <span>{experience.location}</span>
                </div>
                <ul className={`mt-5 space-y-3 text-gray-400 ${index % 2 === 0 ? 'md:text-left' : 'text-left'}`}>
                  {experience.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2 leading-relaxed">
                      <span className="mt-[0.65rem] h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
