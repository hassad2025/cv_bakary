'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Download, ChevronDown } from 'lucide-react';
import Image from 'next/image';

const Hero = () => {
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/CV_Bakary SACKO_Stage analyste des risques budgétaires_.pdf';
    link.download = 'CV_Bakary_Sacko.pdf';
    link.click();
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100"
    >
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Texte & boutons */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-2 text-blue-600 font-semibold">
              Recherche d’alternance – Analyste des risques budgétaires | Septembre 2026
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Bakary <span className="text-blue-600">SACKO</span>
            </h1>

            <p className="text-xl text-gray-700 mb-4">
              Master 1 Contrôle de gestion et Audit organisationnel
            </p>

            <p className="text-gray-600 mb-6">
              Rythme : <strong>2 jours en entreprise / 3 jours à l’école</strong>
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-3 text-gray-700">
                <MapPin size={20} />
                <span>Reims,  Île-de-France </span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Phone size={20} />
                <span>07-69-42-46-48</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-700">
                <Mail size={20} />
                <span>sackobaka604@gmail.com</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleDownloadCV}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
              >
                <Download size={20} />
                <span>Télécharger mon CV</span>
              </motion.button>

              <a href="#contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold"
                >
                  Me contacter
                </motion.button>
              </a>
            </div>
          </motion.div>

          {/* Photo & glow */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center"
          >
            {/* Glow derrière la photo */}
            <div className="absolute w-72 h-72 bg-gradient-to-tr from-blue-400 to-purple-500 rounded-full blur-3xl opacity-40 z-0"></div>

            {/* Photo */}
            <div className="relative w-64 h-64 rounded-full overflow-hidden z-10 shadow-2xl border-4 border-white">
              <Image
                src="/image0.jpeg"
                alt="Bakary Sacko"
                fill
                className="object-cover object-center"
                priority
              />
            </div>
          </motion.div>
        </div>

        {/* Flèche scroll */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <a href="#about" className="flex flex-col items-center text-gray-400 hover:text-blue-600 transition-colors">
            <span className="text-sm mb-2">Découvrir</span>
            <ChevronDown size={24} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;