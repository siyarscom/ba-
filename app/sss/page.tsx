'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle, Search } from 'lucide-react'
import { generalFAQs, projects } from '@/lib/data'

const allFaqs = [
  {
    category: 'Genel',
    faqs: generalFAQs,
  },
  {
    category: 'Kurban Bağışı',
    faqs: projects.find(p => p.slug === 'kurban-bagisi')?.faq || [],
  },
  {
    category: 'Su Kuyusu',
    faqs: projects.find(p => p.slug === 'su-kuyusu')?.faq || [],
  },
]

export default function SSSPage() {
  const [openIndex, setOpenIndex] = useState<string | null>('0-0')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredFaqs = allFaqs.map(category => ({
    ...category,
    faqs: category.faqs.filter(
      faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    ),
  })).filter(category =>
    activeCategory === 'all' || category.category === activeCategory
  )

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 mb-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <HelpCircle className="w-4 h-4" />
              Yardım Merkezi
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Sık Sorulan Sorular
            </h1>
            <p className="text-lg text-white/80 mb-8">
              Merak ettiğiniz soruların cevaplarını burada bulabilirsiniz.
            </p>

            {/* Search */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Soru ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container">
        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2 rounded-full font-medium transition-colors ${
              activeCategory === 'all'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            Tümü
          </button>
          {allFaqs.map((category) => (
            <button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              className={`px-5 py-2 rounded-full font-medium transition-colors ${
                activeCategory === category.category
                  ? 'bg-primary-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {category.category}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto space-y-8">
          {filteredFaqs.map((category, catIndex) => (
            category.faqs.length > 0 && (
              <div key={category.category}>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                  {category.category}
                </h2>
                <div className="space-y-3">
                  {category.faqs.map((faq, faqIndex) => {
                    const key = `${catIndex}-${faqIndex}`
                    return (
                      <div
                        key={key}
                        className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm"
                      >
                        <button
                          onClick={() => setOpenIndex(openIndex === key ? null : key)}
                          className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                        >
                          <span className="font-medium text-slate-900 dark:text-white pr-4">
                            {faq.question}
                          </span>
                          <motion.div
                            animate={{ rotate: openIndex === key ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex-shrink-0"
                          >
                            <ChevronDown className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                          </motion.div>
                        </button>
                        <AnimatePresence>
                          {openIndex === key && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="px-5 pb-5 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-700 pt-4">
                                {faq.answer}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          ))}
        </div>

        {/* No Results */}
        {filteredFaqs.every(cat => cat.faqs.length === 0) && (
          <div className="text-center py-12">
            <HelpCircle className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <p className="text-slate-600 dark:text-slate-400">
              Aramanızla eşleşen soru bulunamadı.
            </p>
          </div>
        )}

        {/* Contact CTA */}
        <div className="max-w-3xl mx-auto mt-12 bg-slate-100 dark:bg-slate-800 rounded-3xl p-8 text-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
            Aradığınızı bulamadınız mı?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Bizimle iletişime geçin, size yardımcı olalım.
          </p>
          <a href="/iletisim" className="btn-primary">
            İletişime Geç
          </a>
        </div>
      </div>
    </div>
  )
}
