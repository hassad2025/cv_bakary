'use client'

import { motion } from 'framer-motion'
import { BarChart3, Shield, Code, Users, TrendingUp, FileCheck } from 'lucide-react'

export default function Skills() {
  const skills = {
    analyse: {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analyse & pilotage",
      items: [
        "Analyse budgétaire",
        "Suivi des coûts",
        "Tableaux de bord",
        "Reporting",
        "KPI",
        "Tableaux croisés dynamiques"
      ]
    },
    risques: {
      icon: <Shield className="w-6 h-6" />,
      title: "Risques & contrôle interne",
      items: [
        "Pilotage des risques",
        "Conformité financière",
        "Gestion de projets réglementaires",
        "Modélisation de processus"
      ]
    },
    outils: {
      icon: <Code className="w-6 h-6" />,
      title: "Outils informatiques",
      items: [
        "Excel avancé",
        "Word",
        "PowerPoint",
        "SAP GRC",
        "Ciel"
      ]
    },
    soft: {
      icon: <Users className="w-6 h-6" />,
      title: "Soft skills",
      items: [
        "Esprit d'équipe",
        "Adaptation rapide",
        "Rigueur",
        "Sens du service"
      ]
    }
  }

  return (
    <section id="skills" className="py-20 bg-secondary-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Compétences</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {Object.values(skills).map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-primary-600">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-secondary-900">
                    {category.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, i) => (
                    <span
                      key={i}
                      className="bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm hover:bg-primary-100 hover:text-primary-700 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}