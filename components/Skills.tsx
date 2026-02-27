'use client';

import { motion } from 'framer-motion';
import { BarChart3, Shield, Code, Users } from 'lucide-react';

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
      ],
      color: "bg-blue-100 text-blue-800"  // pastel bleu doux
    },
    risques: {
      icon: <Shield className="w-6 h-6" />,
      title: "Risques & contrôle interne",
      items: [
        "Pilotage des risques",
        "Conformité financière",
        "Gestion de projets réglementaires",
        "Modélisation de processus"
      ],
      color: "bg-green-100 text-green-800" // pastel vert doux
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
      ],
      color: "bg-purple-100 text-purple-800" // pastel violet doux
    },
    soft: {
      icon: <Users className="w-6 h-6" />,
      title: "Soft skills",
      items: [
        "Esprit d'équipe",
        "Adaptation rapide",
        "Rigueur",
        "Sens du service"
      ],
      color: "bg-pink-100 text-pink-800" // pastel rose doux
    }
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-12">Compétences</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {Object.values(skills).map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ scale: 1.03, y: -3, boxShadow: "0 8px 16px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`rounded-xl p-6 cursor-pointer ${category.color}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-white/30 rounded-lg">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/40 text-gray-800 px-3 py-1 rounded-full text-sm cursor-default transition-all"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}