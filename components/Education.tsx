'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'

export default function Education() {
  const education = [
    {
      title: "Master Contrôle de gestion et Audit organisationnel",
      institution: "URCA Reims",
      period: "2025 - 2027",
      location: "Reims"
    },
    {
      title: "Licence Finance, Comptabilité, Contrôle",
      institution: "URCA Troyes",
      period: "2022 - 2025",
      location: "Troyes"
    }
  ]

  const languages = [
    { name: "Français", level: "Langue maternelle" },
    { name: "Anglais", level: "Professionnel" }
  ]

  return (
    <section id="education" className="py-20 bg-secondary-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Formation</h2>
          
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="space-y-6">
                {education.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="card"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-primary-100 p-3 rounded-lg">
                        <GraduationCap className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-secondary-900 mb-2">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-secondary-600 mb-2">
                          <span className="flex items-center gap-1">
                            <Calendar size={16} />
                            {item.period}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={16} />
                            {item.location}
                          </span>
                        </div>
                        <p className="text-primary-600 font-medium">{item.institution}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-xl font-semibold text-secondary-900 mb-4">Langues</h3>
                <div className="space-y-4">
                  {languages.map((lang, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium text-secondary-800">{lang.name}</span>
                        <span className="text-secondary-600">{lang.level}</span>
                      </div>
                      <div className="w-full bg-secondary-200 rounded-full h-2">
                        <div 
                          className="bg-primary-600 h-2 rounded-full"
                          style={{ width: lang.name === 'Français' ? '100%' : '80%' }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                <h3 className="text-xl font-semibold text-secondary-900 mt-6 mb-4">Centres d'intérêt</h3>
                <div className="space-y-2">
                  <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm mr-2 mb-2">⚽ Football</span>
                  <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm mr-2 mb-2">💪 Renforcement musculaire</span>
                  <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm mr-2 mb-2">✈️ Actualité aéronautique</span>
                  <span className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm mr-2 mb-2">🎮 Jeux de stratégie</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}