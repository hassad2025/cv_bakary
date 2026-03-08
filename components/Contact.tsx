'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="container mx-auto px-4">
        
        {/* Titre */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-white mb-4">
            Contactez-moi
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Je recherche une <strong>alternance en contrôle de gestion</strong> à partir de <strong>septembre 2026</strong> avec un rythme de <strong>2 jours en entreprise / 3 jours à l’école</strong>.  
            Je reste disponible pour toute opportunité ou échange professionnel.
          </p>
        </motion.div>

        {/* Carte unique centrée */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto bg-white/5 backdrop-blur-md rounded-2xl p-10 border border-white/10"
        >
          <div className="space-y-8">

            {/* Téléphone */}
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Téléphone</p>
                <p className="text-white font-semibold text-lg">07-69-42-46-48</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-white font-semibold text-lg">sackobaka604@gmail.com</p>
              </div>
            </div>

            {/* Localisation */}
            <div className="flex items-center space-x-5">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">Localisation</p>
                <p className="text-white font-semibold text-lg">Mobile géographiquement </p>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="pt-8 border-t border-white/10">
              <p className="text-gray-400 mb-4">Réseaux professionnels</p>
              <div className="flex space-x-6">

                <motion.a
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://www.linkedin.com/in/bakary-sacko-/"
                  target="_blank"
                  className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition"
                >
                  <Linkedin className="w-6 h-6 text-white" />
                </motion.a>

              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;