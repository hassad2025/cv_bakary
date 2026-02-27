'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  const education = [
    {
      date: "2025 – 2026",
      title: "Master 1 – Contrôle de gestion et Audit organisationnel (CGAO)",
      institution: "Université de Reims Champagne-Ardenne",
      description: [
        "Contrôle de gestion et pilotage de la performance : contrôle budgétaire, analyse des écarts, tableaux de bord, indicateurs de performance",
        "Coûts et décision : méthodes de calcul des coûts, aide à la décision managériale",
        "Modélisation et prévisions budgétaires : élaboration de budgets, scénarios prévisionnels",
        "Gestion financière : gestion de trésorerie, financement des investissements, analyse financière",
        "Systèmes d’information et outils de gestion : ERP, Excel avancé et analyse de données",
        "Initiation à la recherche : méthodologie de recherche, problématisation, revue de littérature académique"
      ]
    },
    {
      date: "2024 – 2025",
      title: "Licence 3 – Finance Comptabilité Contrôle",
      institution: "Université de Reims Champagne-Ardenne",
      description: [
        "Comptabilité de gestion approfondie : calcul des coûts, analyse des marges, prise de décision",
        "Contrôle de gestion : bases du contrôle budgétaire et du pilotage de la performance",
        "Outils quantitatifs de gestion : indicateurs de gestion, analyses chiffrées",
        "Systèmes d’information de gestion : comptabilité informatisée",
        "Analyse financière et financement des entreprises : diagnostics financiers, structure financière",
        "Méthodologie académique : recherche documentaire, TER, structuration d’un travail analytique"
      ]
    }
  ];

  const languages = [
    { name: "Français", level: "Langue maternelle", percent: 100 },
    { name: "Anglais", level: "Professionnel", percent: 80 }
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Formation & Langues</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Parcours académique en contrôle de gestion, audit organisationnel et finance
          </p>
        </motion.div>

        {/* Timeline Education */}
        <div className="relative">
          {/* Ligne centrale */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block"></div>

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative flex flex-col md:flex-row items-center mb-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Point timeline */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 z-10 hidden md:block"></div>

              {/* Carte */}
              <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl shadow-lg p-6 card-hover"
                >
                  <div className="flex items-start mb-4">
                    <div className="bg-gradient-to-r from-blue-100 to-purple-100 p-3 rounded-lg mr-4">
                      <GraduationCap className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-semibold px-3 py-1 rounded-full mb-2">
                        {item.date}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-blue-600 font-semibold mb-2">{item.institution}</p>
                      <ul className="text-gray-600 list-disc list-inside space-y-1">
                        {item.description.map((desc, i) => (
                          <li key={i}>{desc}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Langues */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Langues</h3>
          <div className="space-y-4">
            {languages.map((lang, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700 font-medium">{lang.name}</span>
                  <span className="text-gray-500">{lang.level}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percent}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;