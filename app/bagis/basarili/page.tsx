import { Metadata } from 'next'
import Link from 'next/link'
import { Check, Heart, Mail, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Bağış Başarılı | Ecir Vakti',
  description: 'Bağışınız başarıyla alındı. Desteğiniz için teşekkür ederiz.',
}

export default function BagisBasariliPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <Check className="w-12 h-12 text-green-600 dark:text-green-400" />
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Teşekkür Ederiz!
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8">
            Bağışınız başarıyla alındı. Desteğiniz için minnettarız.
          </p>

          {/* Info Card */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-8 mb-8">
            <div className="flex items-start gap-4 text-left mb-6">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                  E-posta Onayı
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Bağış onayınız ve makbuzunuz e-posta adresinize gönderilecektir.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 text-left">
              <div className="w-12 h-12 bg-accent-100 dark:bg-accent-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-accent-600 dark:text-accent-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
                  Bağışınızın Etkisi
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Bağışınız ihtiyaç sahiplerine ulaştırılacak ve hayatlarına dokunacaktır.
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-primary">
              Ana Sayfaya Dön
            </Link>
            <Link href="/projeler" className="btn-secondary">
              Diğer Projeleri Gör
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
