'use client';

import { motion } from 'framer-motion';
import { Target, TrendingUp, Shield, Users } from 'lucide-react';

export default function About() {
  const qualities = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Analyse budgétaire",
      description: "Identification et pilotage des risques budgétaires",
      color: "from-blue-200 to-blue-300" // plus pastel
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Optimisation",
      description: "Mise en place de tableaux de bord et KPI",
      color: "from-green-200 to-green-300" // plus doux
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Contrôle interne",
      description: "Conformité financière et gestion des risques",
      color: "from-purple-200 to-purple-300" // pastel doux
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Accompagnement",
      description: "Formation et médiation numérique",
      color: "from-pink-200 to-pink-300" // rose pastel
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title mb-12">Profil</h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Texte */}
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Étudiant en <span className="font-semibold text-blue-600">Master 1 Contrôle de gestion et Audit organisationnel</span> à l'URCA, 
                je recherche une alternance d'analyste des risques budgétaires à partir de septembre 2026.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Fort d'expériences en comptabilité, relation usagers et optimisation de processus, 
                je souhaite contribuer à l'identification, l'analyse et le pilotage des risques budgétaires, 
                notamment par la mise en place de tableaux de bord et d'outils de suivi.
              </p>
            </div>

            {/* Cartes */}
            <div className="grid grid-cols-2 gap-6">
              {qualities.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  whileHover={{ scale: 1.05, y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.08)" }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className={`bg-gradient-to-br ${item.color} text-gray-900 p-6 rounded-xl cursor-pointer`}
                >
                  <div className="mb-3">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
