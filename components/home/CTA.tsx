'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Phone, ArrowRight } from 'lucide-react'
import { contactInfo } from '@/lib/data'

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full blur-3xl" />
      </div>

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <Heart className="w-4 h-4 text-accent-400" />
            Hayır Vakti
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Bir Yardım Eli Uzatın
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-white/80 mb-10 leading-relaxed"
          >
            Her bağış, bir hayatı değiştirebilir. Sizin desteğiniz, ihtiyaç sahiplerine umut olur.
            Birlikte daha güzel bir dünya için el ele verelim.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/bagis" className="btn-accent text-lg px-8 py-4">
              <Heart className="w-5 h-5 mr-2" />
              Hemen Bağış Yap
            </Link>
            <a
              href={`tel:${contactInfo.phones[0].replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 text-white hover:text-accent-300 transition-colors text-lg"
            >
              <Phone className="w-5 h-5" />
              {contactInfo.phones[0]}
            </a>
          </motion.div>

          {/* Quick Amount Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <p className="text-white/60 text-sm mb-4">Hızlı Bağış Seçenekleri</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[50, 100, 250, 500, 1000, 2500].map((amount) => (
                <Link
                  key={amount}
                  href={`/bagis?amount=${amount}`}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white font-medium transition-all hover:scale-105"
                >
                  {amount} ₺
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
