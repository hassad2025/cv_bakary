'use client'

import { motion } from 'framer-motion'
import { Target, TrendingUp, Shield, Users } from 'lucide-react'

export default function About() {
  const qualities = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Analyse budgétaire",
      description: "Identification et pilotage des risques budgétaires"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Optimisation",
      description: "Mise en place de tableaux de bord et KPI"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Contrôle interne",
      description: "Conformité financière et gestion des risques"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Accompagnement",
      description: "Formation et médiation numérique"
    }
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Profil</h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-secondary-700 leading-relaxed mb-6">
                Étudiant en <span className="font-semibold text-primary-600">Master 1 Contrôle de gestion et Audit organisationnel</span> à l'URCA, 
                je recherche un stage d'analyste des risques budgétaires à partir du 23 mars 2026.
              </p>
              <p className="text-lg text-secondary-700 leading-relaxed">
                Fort d'expériences en comptabilité, relation usagers et optimisation de processus, 
                je souhaite contribuer à l'identification, l'analyse et le pilotage des risques budgétaires, 
                notamment par la mise en place de tableaux de bord et d'outils de suivi.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {qualities.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-primary-50 p-4 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="text-primary-600 mb-2">{item.icon}</div>
                  <h3 className="font-semibold text-secondary-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-secondary-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}