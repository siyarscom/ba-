import { Suspense } from 'react'
import { Metadata } from 'next'
import DonationForm from '@/components/donation/DonationForm'
import { Heart, Shield, Clock, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Bağış Yap | Ecir Vakti',
  description: 'Güvenli online bağış yapın. Stripe ile güvenli ödeme. Kurban, su kuyusu, iftar ve daha fazlası için bağış yapabilirsiniz.',
}

function DonationFormWrapper({ searchParams }: { searchParams: { project?: string; amount?: string } }) {
  const initialProject = searchParams.project
  const initialAmount = searchParams.amount ? parseInt(searchParams.amount) : undefined

  return <DonationForm initialProject={initialProject} initialAmount={initialAmount} />
}

export default function BagisPage({
  searchParams,
}: {
  searchParams: { project?: string; amount?: string }
}) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 mb-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Heart className="w-4 h-4 text-accent-400" />
              Güvenli Bağış
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Hayra Vesile Olun
            </h1>
            <p className="text-lg text-white/80">
              Bağışlarınız güvenle ihtiyaç sahiplerine ulaştırılmaktadır.
              Stripe altyapısı ile güvenli ödeme yapabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl p-6 md:p-10">
              <Suspense fallback={<div className="animate-pulse h-96 bg-slate-100 dark:bg-slate-700 rounded-2xl" />}>
                <DonationFormWrapper searchParams={searchParams} />
              </Suspense>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Security Info */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Güvenli Bağış
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">SSL Korumalı</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      256-bit SSL şifreleme ile korunur
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">7/24 Destek</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      WhatsApp ile bize ulaşabilirsiniz
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">E-posta Onayı</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Her bağış için onay maili alırsınız
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bank Transfer */}
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
                Banka Havalesi
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                Banka havalesi ile de bağış yapabilirsiniz.
              </p>
              <a
                href="/kurumsal/hesap-numaralari"
                className="btn-secondary w-full justify-center"
              >
                Hesap Numaraları
              </a>
            </div>

            {/* Tax Deduction */}
            <div className="bg-primary-50 dark:bg-primary-900/30 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-primary-900 dark:text-primary-100 mb-2">
                Vergi İndirimi
              </h3>
              <p className="text-sm text-primary-700 dark:text-primary-300">
                Bağışlarınız vergi matrahından düşülebilir. Bağış makbuzunuz e-posta adresinize gönderilir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
