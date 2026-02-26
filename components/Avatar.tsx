'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { User } from 'lucide-react'

interface AvatarProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export default function Avatar({ size = 'md', className = '' }: AvatarProps) {
  const dimensions = {
    sm: { container: 'w-16 h-16', icon: 32 },
    md: { container: 'w-24 h-24', icon: 48 },
    lg: { container: 'w-32 h-32 md:w-40 md:h-40', icon: 64 }
  }

  // Utilisez une image placeholder ou téléchargez votre photo
  // Remplacez '/images/profile.jpg' par le chemin de votre photo
  const hasProfileImage = false // Mettre à true quand vous avez ajouté votre photo

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`relative ${dimensions[size].container} ${className}`}
    >
      <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-primary-500 to-primary-700 shadow-xl ring-4 ring-white">
        {hasProfileImage ? (
          <Image
            src="/images/profile.jpg"
            alt="Bakary SACKO"
            fill
            className="object-cover"
            priority
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-400 to-primary-600">
            <User size={dimensions[size].icon} className="text-white opacity-90" />
          </div>
        )}
      </div>
      
      {/* Cercle décoratif */}
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -inset-1 rounded-full bg-primary-400/20 -z-10"
      />
    </motion.div>
  )
}