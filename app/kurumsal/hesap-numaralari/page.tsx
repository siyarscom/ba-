'use client'

import { useState } from 'react'
import { Copy, Check, Building, CreditCard, AlertCircle } from 'lucide-react'
import { bankAccounts } from '@/lib/data'

export default function HesapNumaralariPage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\s/g, ''))
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (err) {
      console.error('Kopyalama hatası:', err)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 py-16 mb-12">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Building className="w-4 h-4" />
              Banka Hesapları
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              Hesap Numaraları
            </h1>
            <p className="text-lg text-white/80">
              Banka havalesi ile bağış yapmak için aşağıdaki hesap numaralarını kullanabilirsiniz.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="container">
        {/* Warning */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-6 h-6 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-800 dark:text-amber-200 mb-2">
                Önemli Bilgilendirme
              </h3>
              <p className="text-amber-700 dark:text-amber-300 text-sm">
                Havale yaparken açıklama kısmına <strong>adınızı, soyadınızı ve telefon numaranızı</strong> yazmayı
                unutmayınız. Bu bilgiler olmadan video gönderimi yapılamamaktadır.
              </p>
            </div>
          </div>
        </div>

        {/* Bank Accounts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {bankAccounts.map((account, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              {/* Bank Logo */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{account.bank}</h3>
                  <span className="inline-flex items-center px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded text-xs font-medium text-slate-600 dark:text-slate-300">
                    {account.currency}
                  </span>
                </div>
              </div>

              {/* Account Name */}
              <div className="mb-4">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Hesap Adı</p>
                <p className="font-medium text-slate-900 dark:text-white">{account.accountName}</p>
              </div>

              {/* IBAN */}
              <div className="mb-6">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">IBAN</p>
                <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 rounded-xl p-3">
                  <code className="flex-1 text-sm font-mono text-slate-700 dark:text-slate-300 break-all">
                    {account.iban}
                  </code>
                  <button
                    onClick={() => copyToClipboard(account.iban, index)}
                    className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-800/50 transition-colors"
                    aria-label="IBAN'ı kopyala"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Copy className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Copy Button */}
              <button
                onClick={() => copyToClipboard(account.iban, index)}
                className="w-full py-3 bg-slate-100 dark:bg-slate-700 hover:bg-primary-100 dark:hover:bg-primary-900/30 text-slate-700 dark:text-slate-300 hover:text-primary-700 dark:hover:text-primary-300 rounded-xl font-medium transition-colors"
              >
                {copiedIndex === index ? 'Kopyalandı!' : 'Kopyalamak için tıklayın'}
              </button>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="bg-slate-50 dark:bg-slate-900 rounded-3xl p-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Havale/EFT Bilgileri
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                Açıklama Kısmına Yazılması Gerekenler
              </h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2" />
                  Ad ve Soyad
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2" />
                  Telefon Numarası
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2" />
                  Bağış Türü (ör: Kurban, Su Kuyusu)
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-3">
                İletişim
              </h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Havale yaptıktan sonra bize WhatsApp üzerinden ulaşarak dekontunuzu paylaşabilirsiniz.
              </p>
              <a
                href="https://wa.me/905529275030"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                WhatsApp ile İletişime Geç
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
