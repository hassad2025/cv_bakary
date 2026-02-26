'use client'

import { motion } from 'framer-motion'
import { Briefcase, Building2, Calendar, MapPin } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: "Assistant comptable stagiaire",
      company: "Société Conseils Formalités",
      location: "75010 Paris, France",
      period: "janvier 2025 - février 2025",
      achievements: [
        "Saisie et contrôle des pièces comptables (factures d'achats et de ventes, relevés bancaires)",
        "Contribution à la préparation des déclarations fiscales et à la fiabilisation de l'information comptable",
        "Classement, rangement et archivage des documents"
      ]
    },
    {
      title: "Leader",
      company: "Burger King",
      location: "Sainte-Savine, Troyes",
      period: "août 2023 - août 2025",
      achievements: [
        "Formation et accompagnement des nouveaux employés pour garantir l'application homogène des procédures",
        "Gestion des commandes et de la caisse avec un souci de réduction des erreurs et de contrôle des écarts",
        "Participation à l'optimisation des processus de service (fluidité des flux, temps d'attente, qualité perçue)"
      ]
    },
    {
      title: "Médiateur numérique",
      company: "Préfecture de l'Aube",
      location: "Troyes, France",
      period: "mai 2023 - décembre 2023",
      type: "Service Civique",
      achievements: [
        "Accompagnement des personnes en difficulté avec l'informatique pour les démarches administratives en ligne",
        "Information, orientation et explication des procédures administratives auprès des usagers",
        "Vérification des pièces justificatives et sécurisation des dossiers pour limiter les erreurs et les risques de rejet"
      ]
    }
  ]

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Expériences professionnelles</h2>
          
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200"></div>
            
            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative pl-16"
                >
                  <div className="absolute left-0 w-16 flex justify-center">
                    <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white">
                      <Briefcase size={16} />
                    </div>
                  </div>
                  
                  <div className="card">
                    <div className="flex flex-wrap justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-secondary-900">{exp.title}</h3>
                        <div className="flex items-center gap-2 text-primary-600 mt-1">
                          <Building2 size={16} />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-secondary-600">
                        <Calendar size={16} />
                        <span className="text-sm">{exp.period}</span>
                      </div>
                    </div>
                    
                    <p className="text-secondary-600 mb-3 flex items-center gap-1">
                      <MapPin size={14} />
                      {exp.location}
                    </p>
                    
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2 text-secondary-700">
                          <span className="text-primary-600 mt-1">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}