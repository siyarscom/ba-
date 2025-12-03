import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ArrowRight, Filter } from 'lucide-react'
import { projects } from '@/lib/data'
import { formatCurrency } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Projelerimiz | Ecir Vakti',
  description: 'Kurban, su kuyusu, iftar, zekat ve daha fazlası. Tüm projelerimizi inceleyin ve hayra vesile olun.',
}

export default function ProjelerPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 mb-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Projelerimiz
            </h1>
            <p className="text-lg text-white/80">
              Dünya üzerinde ihtiyaç sahiplerine ulaşmak için yürüttüğümüz projelerimize destek olun.
              Her bağış bir hayatı değiştirir.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-medium">
                  {project.category === 'kurban' && 'Kurban'}
                  {project.category === 'su-kuyusu' && 'Su Kuyusu'}
                  {project.category === 'iftar' && 'İftar'}
                  {project.category === 'kuran' && 'Kur\'an'}
                  {project.category === 'ekmek' && 'Ekmek'}
                  {project.category === 'kis-paketi' && 'Kış Paketi'}
                  {project.category === 'kumanya' && 'Kumanya'}
                  {project.category === 'zekat' && 'Zekat'}
                </div>

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-accent-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {project.price === 0 ? 'Serbest' : formatCurrency(project.price)}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Progress Bar */}
                {project.progress && (
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 dark:text-slate-400">
                        {project.raised?.toLocaleString('tr-TR')} / {project.goal?.toLocaleString('tr-TR')}
                      </span>
                      <span className="font-semibold text-primary-600 dark:text-primary-400">
                        %{project.progress}
                      </span>
                    </div>
                    <div className="progress-bar">
                      <div
                        className="progress-bar-fill"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Features */}
                {project.features && (
                  <ul className="space-y-2 mb-6">
                    {project.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                        <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Buttons */}
                <div className="flex gap-3">
                  <Link
                    href={`/bagis?project=${project.slug}`}
                    className="flex-1 btn-primary py-3"
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Bağış Yap
                  </Link>
                  <Link
                    href={`/projeler/${project.slug}`}
                    className="flex items-center justify-center w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    aria-label="Detayları gör"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
