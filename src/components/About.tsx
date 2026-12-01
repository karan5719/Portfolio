import React from 'react'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
      {/* Background gradient */}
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
          <h2 className="section-heading">About Me</h2>
          <div className="w-20 h-1 bg-purple-400/50 mx-auto"></div>
        </motion.div>
        
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative mb-12 w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64"
          >
            <div className="absolute inset-0 bg-purple-400/20 rounded-full -rotate-6"></div>
            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-gray-800 shadow-lg">
              <img 
                src="/images/himanshu-profile.png"
                alt="Himanshu Kumar"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-3xl text-center px-4"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-100 mb-8">Who I Am</h3>
            <div className="space-y-6 text-gray-400">
              <p className="text-lg leading-relaxed">
                Hello! I'm <span className="font-bold text-purple-400">Himanshu Kumar</span>, a passionate 
                <span className="font-bold text-purple-400"> Computer Science graduate</span> from
                <span className="font-bold text-purple-400"> IIIT Kalyani, West Bengal</span>.
              </p>
              
              <p className="text-lg leading-relaxed">
                I build practical <span className="font-bold text-purple-400">AI and software solutions</span>,
                with hands-on experience in <span className="font-bold text-purple-400">machine learning</span>,
                <span className="font-bold text-purple-400"> natural language processing</span>, and
                <span className="font-bold text-purple-400"> retrieval-augmented generation</span>.
              </p>

              <p className="text-lg leading-relaxed">
                I use <span className="font-bold text-purple-400">Python</span> for data-driven systems and
                <span className="font-bold text-purple-400"> React and TypeScript</span> to turn them into
                accessible, reliable applications. I enjoy solving ambiguous problems, evaluating model outputs,
                and turning research ideas into measurable real-world products.
              </p>
              
              <p className="text-lg leading-relaxed italic">
                Currently, I'm focused on AI systems, applied NLP, and building thoughtful end-to-end software experiences.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}