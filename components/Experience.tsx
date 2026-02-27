'use client';

import { motion } from 'framer-motion';
import { Building, Calendar, CheckCircle, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      period: "Janvier 2025 - Février 2025",
      title: "Assistant comptable stagiaire",
      company: "Société Conseils Formalités",
      location: "75010 Paris, France",
      responsibilities: [
        "Saisie et contrôle des pièces comptables (factures d'achats et de ventes, relevés bancaires).",
        "Contribution à la préparation des déclarations fiscales et à la fiabilisation de l'information comptable.",
        "Classement, rangement et archivage des documents."
      ]
    },
    {
      period: "Août 2023 - Août 2025",
      title: "Leader",
      company: "Burger King",
      location: "Sainte-Savine, Troyes",
      responsibilities: [
        "Formation et accompagnement des nouveaux employés pour garantir l'application homogène des procédures.",
        "Gestion des commandes et de la caisse avec un souci de réduction des erreurs et de contrôle des écarts.",
        "Participation à l'optimisation des processus de service (fluidité des flux, temps d'attente, qualité perçue)."
      ]
    },
    {
      period: "Mai 2023 - Décembre 2023",
      title: "Médiateur numérique (Service Civique)",
      company: "Préfecture de l'Aube",
      location: "Troyes, France",
      responsibilities: [
        "Accompagnement des personnes en difficulté avec l'informatique pour les démarches administratives en ligne.",
        "Information, orientation et explication des procédures administratives auprès des usagers.",
        "Vérification des pièces justificatives et sécurisation des dossiers pour limiter les erreurs et les risques de rejet."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Expériences Professionnelles
          </h2>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="md:flex">
                  
                  {/* Colonne gauche */}
                  <div className="md:w-1/4 bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                    <div className="flex items-center mb-4">
                      <Calendar className="w-5 h-5 mr-2" />
                      <span className="font-semibold">{exp.period}</span>
                    </div>
                    <div className="flex items-center mb-4">
                      <Building className="w-5 h-5 mr-2" />
                      <span className="font-semibold">{exp.company}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-5 h-5 mr-2" />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                  </div>

                  {/* Colonne droite */}
                  <div className="md:w-3/4 p-6">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {exp.title}
                    </h3>
                    <div className="space-y-3">
                      {exp.responsibilities.map((resp, idx) => (
                        <div key={idx} className="flex items-start">
                          <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-1 flex-shrink-0" />
                          <span className="text-gray-700">{resp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;