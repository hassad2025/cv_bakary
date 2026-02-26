'use client'

import { motion } from 'framer-motion'
import { ArrowDown, Calendar, MapPin, Phone, Mail, Linkedin } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container mx-auto px-4 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-2 text-primary-600 font-semibold">
              Stage Analyste des risques budgétaires - Mars 2026
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-secondary-900 mb-4">
              Bakary{' '}
              <span className="text-primary-600">SACKO</span>
            </h1>
            <p className="text-xl text-secondary-600 mb-6">
              Master 1 Contrôle de gestion et Audit organisationnel
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-secondary-600">
                <MapPin size={18} />
                <span>Reims, France</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-600">
                <Phone size={18} />
                <span>07-69-42-46-48</span>
              </div>
              <div className="flex items-center gap-2 text-secondary-600">
                <Mail size={18} />
                <span>sackobaka604@gmail.com</span>
              </div>
              <a 
                href="https://www.linkedin.com/in/bakary-sacko" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-primary-600 hover:text-primary-700 transition-colors"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                Me contacter
              </a>
              <a
                href="#experience"
                className="px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-medium"
              >
                Voir mes expériences
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary-600 rounded-full blur-3xl opacity-20"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-2xl">
                <h3 className="text-2xl font-bold text-secondary-900 mb-4">Disponible dès le</h3>
                <div className="flex items-center gap-3 text-primary-600 text-3xl font-bold mb-6">
                  <Calendar size={32} />
                  <span>23 mars 2026</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span className="text-secondary-700">6 mois de stage</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                    <span className="text-secondary-700">Analyste des risques budgétaires</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <a href="#about" className="flex flex-col items-center text-secondary-400 hover:text-primary-600 transition-colors">
            <span className="text-sm mb-2">Découvrir</span>
            <ArrowDown size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}