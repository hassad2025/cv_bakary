'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Ici, vous pouvez ajouter la logique d'envoi du formulaire
    console.log('Formulaire soumis:', formData)
    // Réinitialiser le formulaire
    setFormData({ name: '', email: '', message: '' })
    alert('Message envoyé ! Je vous répondrai dans les plus brefs délais.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Contact</h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-lg text-secondary-700 mb-8">
                Disponible pour un stage d'analyste des risques budgétaires à partir du 23 mars 2026.
                N'hésitez pas à me contacter pour toute opportunité ou information complémentaire.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-secondary-700">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">Téléphone</p>
                    <p className="font-medium">07-69-42-46-48</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-secondary-700">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">Email</p>
                    <p className="font-medium">sackobaka604@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-secondary-700">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">Localisation</p>
                    <p className="font-medium">Reims, France</p>
                  </div>
                </div>
                
                <a
                  href="https://www.linkedin.com/in/bakary-sacko"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-secondary-700 hover:text-primary-600 transition-colors"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-500">LinkedIn</p>
                    <p className="font-medium">/in/bakary-sacko</p>
                  </div>
                </a>
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="card"
            >
              <h3 className="text-2xl font-semibold text-secondary-900 mb-6">Envoyer un message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-1">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Envoyer le message
                </button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}