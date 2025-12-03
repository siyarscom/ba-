import { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Heart, ArrowLeft, Check, ChevronDown, Share2, Phone } from 'lucide-react'
import { projects, contactInfo } from '@/lib/data'
import { formatCurrency } from '@/lib/utils'

interface ProjectPageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = projects.find((p) => p.slug === params.slug)

  if (!project) {
    return {
      title: 'Proje Bulunamadı | Ecir Vakti',
    }
  }

  return {
    title: `${project.title} | Ecir Vakti`,
    description: project.description,
  }
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = projects.find((p) => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-900/50 to-transparent" />

        <div className="absolute inset-0 flex items-end">
          <div className="container pb-12">
            <Link
              href="/projeler"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Tüm Projeler
            </Link>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              {project.title}
            </h1>
            <p className="text-lg text-white/80 max-w-2xl">
              {project.description}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Proje Hakkında
              </h2>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {project.longDescription || project.description}
              </p>
            </div>

            {/* Features */}
            {project.features && (
              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Proje Özellikleri
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {project.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-xl"
                    >
                      <div className="w-6 h-6 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* FAQ */}
            {project.faq && project.faq.length > 0 && (
              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Sık Sorulan Sorular
                </h2>
                <div className="space-y-4">
                  {project.faq.map((item, index) => (
                    <details
                      key={index}
                      className="group border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden"
                    >
                      <summary className="flex items-center justify-between p-4 cursor-pointer bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        <span className="font-medium text-slate-900 dark:text-white">
                          {item.question}
                        </span>
                        <ChevronDown className="w-5 h-5 text-slate-500 group-open:rotate-180 transition-transform" />
                      </summary>
                      <div className="p-4 text-slate-600 dark:text-slate-400">
                        {item.answer}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Donation Card */}
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-6 sticky top-28">
              <div className="text-center mb-6">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Bağış Miktarı</p>
                <p className="text-4xl font-bold text-primary-600 dark:text-primary-400">
                  {project.price === 0 ? 'Serbest' : formatCurrency(project.price)}
                </p>
                {project.minPrice && project.maxPrice && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {formatCurrency(project.minPrice)} - {formatCurrency(project.maxPrice)}
                  </p>
                )}
              </div>

              {/* Progress */}
              {project.progress && (
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600 dark:text-slate-400">İlerleme</span>
                    <span className="font-semibold text-primary-600 dark:text-primary-400">
                      %{project.progress}
                    </span>
                  </div>
                  <div className="progress-bar h-4">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-2">
                    <span>{project.raised?.toLocaleString('tr-TR')} tamamlandı</span>
                    <span>Hedef: {project.goal?.toLocaleString('tr-TR')}</span>
                  </div>
                </div>
              )}

              <Link
                href={`/bagis?project=${project.slug}`}
                className="btn-accent w-full py-4 text-lg mb-4"
              >
                <Heart className="w-5 h-5 mr-2" />
                Bağış Yap
              </Link>

              <a
                href={`https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(`Merhaba, ${project.title} hakkında bilgi almak istiyorum.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full justify-center mb-4"
              >
                <Phone className="w-4 h-4 mr-2" />
                Detaylı Bilgi Al
              </a>

              <button className="w-full flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors py-2">
                <Share2 className="w-4 h-4" />
                Paylaş
              </button>
            </div>

            {/* Other Projects */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">
                Diğer Projeler
              </h3>
              <div className="space-y-3">
                {projects
                  .filter((p) => p.id !== project.id)
                  .slice(0, 3)
                  .map((p) => (
                    <Link
                      key={p.id}
                      href={`/projeler/${p.slug}`}
                      className="flex items-center gap-3 p-3 bg-white dark:bg-slate-800 rounded-xl hover:shadow-md transition-all"
                    >
                      <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-900 dark:text-white text-sm truncate">
                          {p.title}
                        </p>
                        <p className="text-xs text-primary-600 dark:text-primary-400">
                          {p.price === 0 ? 'Serbest' : formatCurrency(p.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
